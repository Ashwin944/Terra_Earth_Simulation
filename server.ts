import express from 'express';
import path from 'path';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import { DEMO_SCENARIOS } from './src/data/demoScenarios';
import { SimulationResult, YearDataPoint } from './src/types';
import {
  detectDomain,
  extractLocation,
  generateMobilityScenario,
  generateTreeScenario,
  generateEnergyScenario,
  generateTechSocietyScenario,
  generateFallbackSimulation as generateModelFallback,
  validateSimulationResult,
  clamp
} from './src/utils/simulationModels';
import { checkSpellingLocal } from './src/utils/spellcheck';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Shared Gemini AI Client setup & cooldown tracker
let aiClient: GoogleGenAI | null = null;
let geminiCooldownUntil = 0; // Timestamp until which Gemini API calls are temporarily skipped due to 429/503 quota

// In-memory caching for simulation and spellcheck to conserve API quota
const simulationCache = new Map<string, SimulationResult>();
const spellcheckCache = new Map<string, any>();

function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    try {
      aiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });
    } catch (err) {
      console.error('Failed to initialize GoogleGenAI client:', err);
      aiClient = null;
    }
  }
  return aiClient;
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Helper: Check if query matches an explicit preset key or title
function matchDemoScenario(prompt: string): SimulationResult | null {
  const query = prompt.trim().toLowerCase();
  if (
    query === 'chennai_cars' ||
    (query.includes('chennai') && (query.includes('car') || query.includes('vehicle'))) ||
    query.includes('people in chennai buy a car')
  ) {
    return DEMO_SCENARIOS.chennai_cars;
  }
  if (query === 'chennai_trees' || query === 'plant 1 million trees in chennai' || query === 'what if chennai plants 1 million trees over 50 years?') {
    return DEMO_SCENARIOS.chennai_trees;
  }
  if (query === 'india_renewables' || query === 'india 60% renewable electricity by 2050' || query === 'what if india scales renewable electricity to 60% by 2050?') {
    return DEMO_SCENARIOS.india_renewables;
  }
  if (query === 'plastic_reduction' || query === 'global 50% reduction in plastic consumption' || query.includes('reduction in plastic consumption') || query.includes('decrease plastic') || (query.includes('plastic') && query.includes('50%'))) {
    return DEMO_SCENARIOS.plastic_reduction;
  }
  if (query === 'tokyo_transit' || (query.includes('tokyo') && (query.includes('transit') || query.includes('bus') || query.includes('train') || query.includes('electric')))) {
    return DEMO_SCENARIOS.tokyo_transit;
  }
  if (query === 'sundarbans_mangroves' || ((query.includes('sundarban') || query.includes('mangrove')) && (query.includes('500,000') || query.includes('500000') || query.includes('restore') || query.includes('hectare')))) {
    return DEMO_SCENARIOS.sundarbans_mangroves;
  }
  if (query === 'eu_carbon_tax' || ((query.includes('european union') || query.includes('eu')) && query.includes('carbon tax')) || (query.includes('carbon tax') && query.includes('100'))) {
    return DEMO_SCENARIOS.eu_carbon_tax;
  }
  if (query === 'bengaluru_water' || ((query.includes('bengaluru') || query.includes('bangalore')) && (query.includes('rainwater') || query.includes('lake') || query.includes('rooftop')))) {
    return DEMO_SCENARIOS.bengaluru_water;
  }
  if (query === 'coastal_sea_level' || query === '1 metre sea-level rise in a coastal urban region' || query === 'what if sea levels rise by 1 metre in a coastal megacity over 75 years?') {
    return DEMO_SCENARIOS.coastal_sea_level;
  }
  return null;
}

// Helper: Intelligent domain-aware simulation generator for custom user prompts
function generateFallbackSimulation(prompt: string, selectedHorizon: number = 50): SimulationResult {
  const demoMatch = matchDemoScenario(prompt);
  if (demoMatch) {
    return validateSimulationResult({
      ...demoMatch,
      id: 'sim_' + Date.now(),
      createdDate: new Date().toISOString().split('T')[0],
      scenario: {
        ...demoMatch.scenario,
        selectedTimeHorizon: selectedHorizon
      }
    });
  }

  return generateModelFallback(prompt, selectedHorizon);
}

// Dedicated domain-aware assumptions recalculation engine
function applyUserAssumptionsToResults(aiResult: SimulationResult, userAssumptions?: any[]): SimulationResult {
  if (!userAssumptions || !Array.isArray(userAssumptions) || userAssumptions.length === 0) {
    return validateSimulationResult(aiResult);
  }

  // 1. Update assumption values in aiResult
  aiResult.assumptions = aiResult.assumptions.map(origAssumption => {
    const matched = userAssumptions.find(
      (ua: any) => ua.id === origAssumption.id || ua.name?.toLowerCase() === origAssumption.name?.toLowerCase()
    );
    if (matched && typeof matched.value === 'number') {
      return { ...origAssumption, value: Number(matched.value) };
    }
    return origAssumption;
  });

  const domain = detectDomain(aiResult.scenario.rawPrompt);
  const horizon = aiResult.scenario.selectedTimeHorizon || 50;
  const startYear = aiResult.scenario.startYear || 2026;

  // 2. DOMAIN-SPECIFIC MATHEMATICS: FORESTRY & TREES
  if (domain === 'FORESTRY') {
    const survivalAssump = aiResult.assumptions.find(a => a.name.toLowerCase().includes('survival'))?.value ?? 75;
    const plantingAssump = aiResult.assumptions.find(a => a.name.toLowerCase().includes('planting'))?.value ?? 20000;
    const carbonAssump = aiResult.assumptions.find(a => a.name.toLowerCase().includes('carbon') || a.name.toLowerCase().includes('sequestration'))?.value ?? 22;

    const totalPlantedAtHorizon = Math.round(plantingAssump * horizon);
    const totalSurvivingAtHorizon = Math.round(totalPlantedAtHorizon * (survivalAssump / 100));
    const finalCarbonSequestered = Math.round((totalSurvivingAtHorizon * carbonAssump) / 1000); // kg to tonnes

    // Update timeSeries points using rigorous cohort math
    if (aiResult.timeSeries && aiResult.timeSeries.length > 0) {
      aiResult.timeSeries = aiResult.timeSeries.map((point) => {
        const elapsedYears = point.year - startYear;
        if (elapsedYears <= 0) {
          return {
            year: point.year,
            netSurviving: 0,
            totalPlanted: 0,
            cumulativeMortality: 0,
            carbonSequestered: 0,
            canopyCover: 15.2,
            coolingEffect: 0,
            waterRetained: 0,
            survivalRate: survivalAssump
          };
        }
        const plantedSoFar = Math.round(plantingAssump * elapsedYears);
        const cumulativeMortality = Math.round(plantedSoFar * ((100 - survivalAssump) / 100));
        const survivingSoFar = Math.round(plantedSoFar * (survivalAssump / 100));
        const carbonSoFar = Math.round((survivingSoFar * carbonAssump) / 1000);
        const fraction = totalSurvivingAtHorizon > 0 ? survivingSoFar / totalSurvivingAtHorizon : 0;
        const canopySoFar = +clamp(15.2 + fraction * 8.2, 0, 100).toFixed(1);
        const coolingSoFar = +(fraction * 1.4).toFixed(2);
        const waterSoFar = Math.round(fraction * 102);

        return {
          year: point.year,
          netSurviving: survivingSoFar,
          totalPlanted: plantedSoFar,
          cumulativeMortality: cumulativeMortality,
          carbonSequestered: carbonSoFar,
          canopyCover: canopySoFar,
          coolingEffect: coolingSoFar,
          waterRetained: waterSoFar,
          survivalRate: survivalAssump
        };
      });
    }

    // Update metric cards
    if (aiResult.metricCards && aiResult.metricCards.length > 0) {
      aiResult.metricCards = aiResult.metricCards.map(card => {
        const mLower = card.metric.toLowerCase();
        if (mLower.includes('mature trees') || mLower.includes('surviving')) {
          const low = Math.round(totalSurvivingAtHorizon * 0.96);
          const high = Math.round(totalSurvivingAtHorizon * 1.04);
          return {
            ...card,
            valueOrRange: `${low.toLocaleString()} – ${high.toLocaleString()}`,
            description: `Estimated surviving tree population at ${survivalAssump}% modeled survival rate out of ${totalPlantedAtHorizon.toLocaleString()} total planted trees. Model Estimate under stated assumptions.`
          };
        }
        if (mLower.includes('carbon')) {
          const low = Math.round(finalCarbonSequestered * 0.92);
          const high = Math.round(finalCarbonSequestered * 1.08);
          return {
            ...card,
            valueOrRange: `${low.toLocaleString()} – ${high.toLocaleString()}`,
            description: `Calculated on the ~${totalSurvivingAtHorizon.toLocaleString()} surviving mature trees (~${carbonAssump} kg CO2e/tree/year). Model Estimate under stated assumptions.`
          };
        }
        if (mLower.includes('canopy')) {
          const finalCanopy = +clamp(15.2 + (totalSurvivingAtHorizon / 750000) * 8.2, 0, 100).toFixed(1);
          return {
            ...card,
            valueOrRange: `${(finalCanopy - 0.5).toFixed(1)}% – ${(finalCanopy + 0.5).toFixed(1)}%`,
            description: `Canopy coverage reaches ~${finalCanopy}% under the current survival and planting assumptions. Model Estimate under stated assumptions.`
          };
        }
        if (mLower.includes('budget') || mLower.includes('maintenance')) {
          const isIndia = aiResult.scenario.location.toLowerCase().includes('chennai') || aiResult.scenario.location.toLowerCase().includes('india');
          if (isIndia) {
            const minCrore = +(totalSurvivingAtHorizon * 200 / 10000000).toFixed(1);
            const maxCrore = +(totalSurvivingAtHorizon * 280 / 10000000).toFixed(1);
            return {
              ...card,
              valueOrRange: `₹${minCrore} Cr – ₹${maxCrore} Cr`,
              description: `Estimated annual municipal tree maintenance (~₹200–₹280/tree/yr). Modeled Estimate — not an official government budget.`
            };
          }
        }
        return card;
      });
    }

    return validateSimulationResult(aiResult);
  }

  // 3. DOMAIN-SPECIFIC MATHEMATICS: URBAN MOBILITY & CARS
  if (domain === 'MOBILITY') {
    const isChennai = aiResult.scenario.location.toLowerCase().includes('chennai');
    const householdsM = isChennai ? 3.2 : 2.4;
    const baselineCarsM = isChennai ? 1.18 : 0.95;
    const baselineTransitShare = 42;
    const baselinePeakSpeed = 18.5;
    const baselineCO2 = isChennai ? 4.8 : 3.9;

    const ownershipAssump = aiResult.assumptions.find(a => a.name.toLowerCase().includes('ownership') || a.name.toLowerCase().includes('target'))?.value ?? 100;
    const evAssump = aiResult.assumptions.find(a => a.name.toLowerCase().includes('electric') || a.name.toLowerCase().includes('ev'))?.value ?? 35;
    const roadAssump = aiResult.assumptions.find(a => a.name.toLowerCase().includes('road') || a.name.toLowerCase().includes('expansion'))?.value ?? 1.2;

    const finalCarFleetM = +(householdsM * (ownershipAssump / 100)).toFixed(2);
    const fleetGrowthRatio = finalCarFleetM / baselineCarsM;
    const iceFraction = (100 - evAssump) / 100;

    const finalTransitShare = +clamp(baselineTransitShare / (1 + (fleetGrowthRatio - 1) * 1.3), 6, 42).toFixed(1);
    const finalPeakSpeed = +clamp(baselinePeakSpeed / (1 + (fleetGrowthRatio - 1) * (1 - roadAssump * 0.05) * 0.8), 6.5, 25).toFixed(1);
    const finalCO2Mt = +(baselineCO2 * (1 + (fleetGrowthRatio - 1) * iceFraction * 0.85)).toFixed(1);

    if (aiResult.timeSeries && aiResult.timeSeries.length > 0) {
      const steps = aiResult.timeSeries.length;
      aiResult.timeSeries = aiResult.timeSeries.map((point, idx) => {
        const frac = idx / (steps - 1 || 1);
        const sCurve = 1 / (1 + Math.exp(-6 * (frac - 0.4)));
        const cars = +(baselineCarsM + (finalCarFleetM - baselineCarsM) * sCurve).toFixed(2);
        const growth = cars / baselineCarsM;
        const speed = +clamp(baselinePeakSpeed / (1 + (growth - 1) * 0.8), 6.5, 25).toFixed(1);
        const transit = +clamp(baselineTransitShare / (1 + (growth - 1) * 1.3), 6, 42).toFixed(1);
        const co2 = +(baselineCO2 * (1 + (growth - 1) * iceFraction * 0.85)).toFixed(1);
        const delayMin = Math.round(38 + (growth - 1) * 45);

        return {
          year: point.year,
          privateCarsM: cars,
          transportCO2Mt: co2,
          peakTrafficSpeedKmh: speed,
          publicTransitSharePct: transit,
          commuteDelayMinutes: delayMin
        };
      });
    }

    if (aiResult.metricCards && aiResult.metricCards.length > 0) {
      aiResult.metricCards = aiResult.metricCards.map(card => {
        const mLower = card.metric.toLowerCase();
        if (mLower.includes('fleet') || mLower.includes('car')) {
          return {
            ...card,
            valueOrRange: `${(finalCarFleetM * 0.95).toFixed(1)}M – ${(finalCarFleetM * 1.05).toFixed(1)}M`,
            description: `Active private car fleet expands to ~${finalCarFleetM}M vehicles under ${ownershipAssump}% household adoption. Model Estimate under stated assumptions.`
          };
        }
        if (mLower.includes('speed')) {
          return {
            ...card,
            valueOrRange: `${finalPeakSpeed} km/h`,
            description: `Average arterial speed slows from ${baselinePeakSpeed} km/h to ~${finalPeakSpeed} km/h under traffic saturation. Model Estimate under stated assumptions.`
          };
        }
        if (mLower.includes('co2') || mLower.includes('emission')) {
          return {
            ...card,
            valueOrRange: `${finalCO2Mt} MT`,
            description: `Annual transport emissions reach ~${finalCO2Mt} MT CO2/yr (${evAssump}% EV fleet share modeled). Model Estimate under stated assumptions.`
          };
        }
        if (mLower.includes('transit') || mLower.includes('bus') || mLower.includes('mode share')) {
          return {
            ...card,
            valueOrRange: `${finalTransitShare}%`,
            description: `Public transit mode share falls from ${baselineTransitShare}% to ~${finalTransitShare}%. Model Estimate under stated assumptions.`
          };
        }
        return card;
      });
    }

    return validateSimulationResult(aiResult);
  }

  // 4. DOMAIN-SPECIFIC MATHEMATICS: ENERGY & POWER SYSTEMS
  if (domain === 'ENERGY') {
    const targetREAssump = aiResult.assumptions.find(a => a.name.toLowerCase().includes('renewable') || a.name.toLowerCase().includes('target') || a.name.toLowerCase().includes('share'))?.value ?? 60;
    const paceAssump = aiResult.assumptions.find(a => a.name.toLowerCase().includes('installation') || a.name.toLowerCase().includes('pace'))?.value ?? 28;

    const baselineRE = 23.5;
    const finalCapacityGW = Math.round(195 + paceAssump * horizon * 0.7);
    const finalCO2AvoidedMt = Math.round(540 * (targetREAssump / 60));

    if (aiResult.timeSeries && aiResult.timeSeries.length > 0) {
      const steps = aiResult.timeSeries.length;
      aiResult.timeSeries = aiResult.timeSeries.map((point, idx) => {
        const frac = idx / (steps - 1 || 1);
        const reShare = +clamp(baselineRE + (targetREAssump - baselineRE) * frac, 0, 100).toFixed(1);
        const coalShare = +clamp(71.5 - (71.5 - 32.0) * frac * (targetREAssump / 60), 0, 100).toFixed(1);
        const capacity = Math.round(195 + (finalCapacityGW - 195) * frac);
        const avoided = Math.round(finalCO2AvoidedMt * frac);
        const storageGWh = Math.round(frac * 180 * (targetREAssump / 60));

        return {
          year: point.year,
          renewableShare: reShare,
          coalShare: coalShare,
          renewableCapacityGW: capacity,
          co2AvoidedMt: avoided,
          batteryStorageGWh: storageGWh
        };
      });
    }

    if (aiResult.metricCards && aiResult.metricCards.length > 0) {
      aiResult.metricCards = aiResult.metricCards.map(card => {
        const mLower = card.metric.toLowerCase();
        if (mLower.includes('renewable electricity') || mLower.includes('renewable share')) {
          return {
            ...card,
            valueOrRange: `${(targetREAssump - 2).toFixed(1)}% – ${(targetREAssump + 2).toFixed(1)}%`,
            description: `Clean electricity share reaches ~${targetREAssump}% by simulation horizon. Model Estimate under stated assumptions.`
          };
        }
        if (mLower.includes('avoided') || mLower.includes('emissions')) {
          return {
            ...card,
            valueOrRange: `${Math.round(finalCO2AvoidedMt * 0.92)} – ${Math.round(finalCO2AvoidedMt * 1.08)} MT`,
            description: `Annual power sector CO2 emissions avoided relative to thermal coal baseline. Model Estimate under stated assumptions.`
          };
        }
        if (mLower.includes('capacity') || mLower.includes('solar')) {
          return {
            ...card,
            valueOrRange: `${finalCapacityGW - 20} – ${finalCapacityGW + 25} GW`,
            description: `Installed utility solar and wind capacity expands to ~${finalCapacityGW} GW. Model Estimate under stated assumptions.`
          };
        }
        return card;
      });
    }

    return validateSimulationResult(aiResult);
  }

  // 5. GENERAL PROPORTIONAL SCALING FOR OTHER DOMAINS
  let totalRatio = 0;
  let count = 0;
  aiResult.assumptions.forEach(a => {
    const matched = userAssumptions.find(ua => ua.id === a.id || ua.name?.toLowerCase() === a.name?.toLowerCase());
    if (matched && typeof matched.value === 'number' && a.value > 0) {
      totalRatio += Number(matched.value) / a.value;
      count++;
    }
  });

  const avgRatio = count > 0 ? totalRatio / count : 1.0;

  if (aiResult.timeSeries && aiResult.timeSeries.length > 0 && aiResult.chartSeries && aiResult.chartSeries.length > 0) {
    const firstPoint = aiResult.timeSeries[0];
    aiResult.timeSeries = aiResult.timeSeries.map((point, idx) => {
      if (idx === 0) return point;
      const updated: YearDataPoint = { year: point.year };
      aiResult.chartSeries.forEach(cs => {
        const k = cs.key;
        const bVal = typeof firstPoint[k] === 'number' ? Number(firstPoint[k]) : 0;
        const cVal = typeof point[k] === 'number' ? Number(point[k]) : 0;
        const delta = cVal - bVal;
        updated[k] = Math.round(bVal + delta * avgRatio);
      });
      return updated;
    });
  }

  return validateSimulationResult(aiResult);
}

// AI Simulation Endpoint
app.post('/api/simulate', async (req, res) => {
  try {
    const { prompt, timeHorizon = 50, userAssumptions } = req.body;

    if (!prompt || typeof prompt !== 'string' || prompt.trim() === '') {
      return res.status(400).json({ error: 'Please enter a valid natural-language scenario to simulate.' });
    }

    const trimmedPrompt = prompt.trim();
    const horizonNum = Number(timeHorizon) || 50;
    const cacheKey = `${trimmedPrompt.toLowerCase()}_${horizonNum}`;

    // Check if preset demo scenario matches
    const demoMatch = matchDemoScenario(trimmedPrompt);
    if (demoMatch && (!userAssumptions || userAssumptions.length === 0)) {
      return res.json(generateFallbackSimulation(trimmedPrompt, horizonNum));
    }

    // Check memory cache
    if (simulationCache.has(cacheKey) && (!userAssumptions || userAssumptions.length === 0)) {
      return res.json(simulationCache.get(cacheKey)!);
    }

    // 1. Try Gemini AI with Google Search grounding tool enabled for real-time web retrieval
    // Only attempt if not in cooldown period
    const isCoolingDown = Date.now() < geminiCooldownUntil;
    const ai = isCoolingDown ? null : getGeminiClient();

    if (ai) {
      const systemInstruction = `You are TERRA, an AI-assisted scenario modeling platform equipped with real-time web search capabilities.
Your primary job is to take the user's natural language scenario prompt, active search the internet for real-world baseline data, statistics, survival rates, efficiency rates, historical metrics, and reference sources, and construct a comprehensive multi-decade simulation.

CRITICAL RULES:
1. Search the web to find actual real-world baseline statistics, survival rates (e.g. sapling/tree survival rate, solar/renewable conversion efficiency, plastic recycling rates, sea-level rise measurements), economic costs, or regional data relevant to the location and intervention in the prompt.
2. NEVER ask the user to input baseline parameters or survival rates. TERRA gathers them automatically from real-world online reference data.
3. For EVERY baseline metric, explicitly provide the specific real-world source name, organization, or publication citation retrieved from the web (e.g. "World Resources Institute (2024)", "Tamil Nadu Forest Department / CPCB Report", "IPCC AR6 Working Group Report", "IEA Renewable Energy Outlook 2025").
4. If exact real-world statistics are unavailable for a custom or niche prompt, search for the closest regional benchmark and explicitly state "Retrieved from online benchmark: [Source]".
5. LOCATION-SPECIFIC CURRENCY HANDLING:
   - For scenarios located in India (e.g. Chennai, Mumbai, Delhi, India national grid), ALWAYS use Indian Rupees (₹ / INR or Lakh / Crore / INR) as the PRIMARY currency for financial estimates, budgets, and investments.
   - Always clearly label financial estimates as a MODEL ESTIMATE or SCENARIO ASSUMPTION with a transparent conversion note (e.g. assumed USD to INR conversion), not as an official government budget allocation.
   - For other regions, use the appropriate local currency or clearly label the currency assumptions.
6. TREE COUNT & ENVIRONMENTAL MATHEMATICAL CONSISTENCY:
   - In tree-planting/afforestation scenarios, strictly distinguish TOTAL PLANTED from SURVIVING / ESTABLISHED / MATURE trees.
   - Total Planted = Annual Planting Rate × Elapsed Years.
   - Cumulative Tree Mortality = Total Planted × (1 - Survival Rate) (e.g. 250,000 dead trees out of 1M planted).
   - Net Surviving Mature Trees = Total Planted × Survival Rate (e.g. 1,000,000 planted × 75% survival = 750,000 surviving trees).
   - NEVER claim that 100% of planted trees survive when survival rate is < 100%.
   - In the timeSeries array for tree scenarios, always include keys: netSurviving, totalPlanted, cumulativeMortality, canopyCover, carbonSequestered, coolingEffect, waterRetained.
   - ALL downstream calculations (carbon sequestration, canopy cover, cooling, water retention) MUST be calculated on the SURVIVING tree population, NOT the total planted trees.
   - Do NOT use the phrase "self-sustaining canopy".
7. GRAPH AND CHART SERIES CONSISTENCY:
   - Ensure all time-series points have realistic starting baselines matching the 2025/2026 baseline parameters.
   - In timeSeries, ensure values are properly calibrated numbers so trajectories show realistic non-linear or steady progression.
8. Format output strictly as JSON following the exact schema provided below.`;

      const promptMessage = `User Scenario: "${trimmedPrompt}"
Time Horizon: ${horizonNum} years.
Start Year: 2026.

Search the web for real-world baselines, survival rates, and statistics regarding "${trimmedPrompt}".
Return JSON with this exact structure:
{
  "title": "Short descriptive title",
  "action": "Core intervention or change statement",
  "location": "Target geographic location or 'Global'",
  "primaryDomain": "Primary Domain name",
  "affectedDomains": ["Domain1", "Domain2", "Domain3"],
  "summary": "1-2 sentence overview synthesizing online research",
  "baselines": [
    {
      "metricName": "Baseline Metric (e.g. Tree Survival Rate, Baseline Renewable %)",
      "value": "Numeric value or text range",
      "unit": "Unit (e.g. %, MW, tons)",
      "year": 2025,
      "source": "Real-world source name/citation retrieved from web",
      "category": "REFERENCE DATA"
    }
  ],
  "assumptions": [
    {
      "id": "a1",
      "name": "Assumption Parameter Name",
      "value": 75,
      "unit": "%",
      "min": 10,
      "max": 100,
      "step": 5,
      "description": "Explanation of how parameter affects simulation"
    }
  ],
  "metricCards": [
    {
      "id": "m1",
      "metric": "Metric Name",
      "valueOrRange": "Range e.g. 15 – 25%",
      "unit": "Unit",
      "status": "REFERENCE DATA" | "MODEL ESTIMATE" | "QUALITATIVE",
      "confidence": "HIGH" | "MEDIUM" | "LOW",
      "changeDirection": "positive" | "negative" | "neutral",
      "description": "Brief metric meaning"
    }
  ],
  "causalChain": [
    {
      "step": 1,
      "title": "Cause Step Title",
      "description": "Description of why effect occurs based on domain science",
      "certainty": "UNCERTAINTY: LOW" | "UNCERTAINTY: MODERATE" | "UNCERTAINTY: HIGH",
      "domain": "Domain Name"
    }
  ],
  "milestones": [
    {
      "year": 2026,
      "title": "Milestone Title",
      "event": "Event description",
      "whyItMatters": "Significance",
      "confidence": "HIGH" | "MEDIUM" | "LOW"
    }
  ],
  "timeSeries": [
    { "year": 2026, "primaryIndex": 100, "resourceOffset": 0, "adaptationLevel": 50 },
    { "year": 2031, "primaryIndex": 112, "resourceOffset": 45, "adaptationLevel": 60 },
    { "year": 2036, "primaryIndex": 125, "resourceOffset": 95, "adaptationLevel": 72 },
    { "year": 2051, "primaryIndex": 150, "resourceOffset": 180, "adaptationLevel": 85 },
    { "year": 2076, "primaryIndex": 175, "resourceOffset": 260, "adaptationLevel": 92 }
  ],
  "chartSeries": [
    { "key": "primaryIndex", "label": "Primary System Index", "unit": "pts", "color": "#10b981" },
    { "key": "resourceOffset", "label": "Resource / Carbon Delta", "unit": "Units/yr", "color": "#06b6d4" },
    { "key": "adaptationLevel", "label": "Resilience Level", "unit": "%", "color": "#3b82f6" }
  ],
  "potentialBenefits": [
    { "title": "Benefit Title", "explanation": "Detailed explanation", "impactLevel": "High" | "Medium" | "Moderate" }
  ],
  "potentialTradeoffs": [
    { "title": "Trade-off Title", "explanation": "Risk or cost explanation", "severity": "High Risk" | "Moderate Risk" | "Managed" }
  ],
  "simpleExplanation": {
    "whatCouldHappen": "Simple plain language summary of multi-decade simulation.",
    "keyTakeaway": "Core takeaway message.",
    "biggestUncertainties": ["Uncertainty factor 1", "Uncertainty factor 2"]
  },
  "modelTransparency": {
    "scenarioSummary": "Summary",
    "baselineDescription": "Description of baseline data gathered from the web",
    "keyAssumptions": ["Assumption 1", "Assumption 2"],
    "keyVariables": ["Variable 1", "Variable 2"],
    "causalRelationships": ["Relationship 1", "Relationship 2"],
    "simulationMethod": "Web-grounded system dynamics simulation engine",
    "estimatedResultsSummary": "Results overview",
    "uncertaintyFactors": ["Factor 1", "Factor 2"]
  }
} `;

      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3.7-flash',
          contents: promptMessage,
          config: {
            systemInstruction,
            tools: [{ googleSearch: {} }],
            responseMimeType: 'application/json'
          }
        });

        // Extract web search grounding chunks/sources from response metadata
        const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        const retrievedSources: { title: string; url: string }[] = [];

        if (groundingChunks && Array.isArray(groundingChunks)) {
          for (const chunk of groundingChunks) {
            if (chunk.web?.uri && chunk.web?.title) {
              retrievedSources.push({
                title: chunk.web.title,
                url: chunk.web.uri
              });
            }
          }
        }

        if (response.text) {
          const parsed = JSON.parse(response.text.trim());

          let aiResult: SimulationResult = {
            id: 'sim_' + Date.now(),
            createdDate: new Date().toISOString().split('T')[0],
            scenario: {
              id: 'scen_' + Date.now(),
              rawPrompt: trimmedPrompt,
              title: parsed.title || trimmedPrompt,
              action: parsed.action || 'Simulating scenario',
              location: parsed.location || 'Global',
              startYear: 2026,
              defaultTimeHorizon: horizonNum,
              selectedTimeHorizon: horizonNum,
              primaryDomain: parsed.primaryDomain || 'Environment',
              affectedDomains: parsed.affectedDomains || ['Climate', 'Economy'],
              summary: parsed.summary || 'Long-term scenario simulation'
            },
            baselines: (parsed.baselines || []).map((b: any, idx: number) => ({
              id: 'b_' + idx,
              metricName: b.metricName || 'Metric',
              value: b.value ?? 'N/A',
              unit: b.unit || '',
              year: b.year || 2025,
              source: b.source || 'Retrieved from web search data',
              category: b.category || 'REFERENCE DATA'
            })),
            assumptions: (parsed.assumptions || []).map((a: any, idx: number) => ({
              id: 'a_' + idx,
              name: a.name || 'Parameter',
              value: Number(a.value) || 50,
              unit: a.unit || '%',
              min: Number(a.min) || 0,
              max: Number(a.max) || 100,
              step: Number(a.step) || 5,
              description: a.description || ''
            })),
            metricCards: (parsed.metricCards || []).map((m: any, idx: number) => ({
              id: 'm_' + idx,
              metric: m.metric || 'Indicator',
              valueOrRange: m.valueOrRange || 'N/A',
              unit: m.unit || '',
              status: m.status || 'MODEL ESTIMATE',
              confidence: m.confidence || 'MEDIUM',
              changeDirection: m.changeDirection || 'positive',
              description: m.description || ''
            })),
            causalChain: (parsed.causalChain || []).map((c: any, idx: number) => ({
              step: c.step || idx + 1,
              title: c.title || 'Step ' + (idx + 1),
              description: c.description || '',
              certainty: c.certainty || 'Moderate Probability',
              domain: c.domain || 'Environment'
            })),
            milestones: (parsed.milestones || []).map((ms: any) => ({
              year: ms.year || 2026,
              title: ms.title || 'Milestone',
              event: ms.event || '',
              whyItMatters: ms.whyItMatters || '',
              confidence: ms.confidence || 'MEDIUM'
            })),
            timeSeries: parsed.timeSeries || [],
            chartSeries: parsed.chartSeries || [],
            benefitsAndTradeoffs: {
              potentialBenefits: parsed.potentialBenefits || [],
              potentialTradeoffs: parsed.potentialTradeoffs || []
            },
            simpleExplanation: {
              whatCouldHappen: parsed.simpleExplanation?.whatCouldHappen || 'Scenario analysis complete.',
              keyTakeaway: parsed.simpleExplanation?.keyTakeaway || 'Long-term model indicates significant domain shifts.',
              biggestUncertainties: parsed.simpleExplanation?.biggestUncertainties || []
            },
            modelTransparency: {
              scenarioSummary: parsed.modelTransparency?.scenarioSummary || trimmedPrompt,
              baselineDescription: parsed.modelTransparency?.baselineDescription || 'Web search reference baselines.',
              keyAssumptions: parsed.modelTransparency?.keyAssumptions || [],
              keyVariables: parsed.modelTransparency?.keyVariables || [],
              causalRelationships: parsed.modelTransparency?.causalRelationships || [],
              simulationMethod: parsed.modelTransparency?.simulationMethod || 'Web-grounded system dynamics model',
              estimatedResultsSummary: parsed.modelTransparency?.estimatedResultsSummary || '',
              uncertaintyFactors: parsed.modelTransparency?.uncertaintyFactors || []
            },
            groundingSources: retrievedSources
          };

          // Cache raw result before user assumptions
          simulationCache.set(cacheKey, aiResult);

          // Apply user assumptions to scale timeSeries graph values and metric cards
          aiResult = applyUserAssumptionsToResults(aiResult, userAssumptions);

          return res.json(aiResult);
        }
      } catch (geminiErr: any) {
        // If quota exceeded or service unavailable, set cooldown for 60 seconds
        if (
          geminiErr?.status === 'RESOURCE_EXHAUSTED' ||
          geminiErr?.status === 'UNAVAILABLE' ||
          geminiErr?.message?.includes('429') ||
          geminiErr?.message?.includes('503') ||
          geminiErr?.message?.includes('quota')
        ) {
          geminiCooldownUntil = Date.now() + 60000;
        }
        // Fall through cleanly to calibrated model simulation
      }
    }

    // 2. High-fidelity calibrated fallback simulation generator for custom prompts
    let fallbackResult = generateFallbackSimulation(trimmedPrompt, horizonNum);
    fallbackResult = applyUserAssumptionsToResults(fallbackResult, userAssumptions);
    return res.json(fallbackResult);

  } catch (err: any) {
    console.error('Simulation Endpoint Error:', err);
    res.status(500).json({
      error: 'Failed to process scenario simulation.',
      details: err.message || 'An unexpected error occurred.'
    });
  }
});

// Endpoint: AI-assisted Spellcheck & Grammar/Homophone corrector
app.post('/api/spellcheck', async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return res.json({
        hasCorrection: false,
        originalText: text || '',
        correctedText: text || '',
        changes: []
      });
    }

    const originalText = text.trim();

    // 1. Fast local rule-based check first
    const localResult = checkSpellingLocal(originalText);
    if (localResult.hasCorrection) {
      return res.json(localResult);
    }

    // 2. Cache lookup
    const cacheKey = originalText.toLowerCase();
    if (spellcheckCache.has(cacheKey)) {
      return res.json(spellcheckCache.get(cacheKey));
    }

    // 3. If Gemini is cooling down or prompt is short, return local result directly
    if (Date.now() < geminiCooldownUntil || originalText.length < 12) {
      spellcheckCache.set(cacheKey, localResult);
      return res.json(localResult);
    }

    const ai = getGeminiClient();
    if (ai) {
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3.7-flash',
          contents: `Check and fix any spelling typos, grammatical errors, capitalization, or homophone mix-ups (for example: "by a car" should be "buy a car", "tress" should be "trees", "chenai" should be "Chennai", "electrisity" should be "electricity") in the following scenario prompt.
Do NOT change the underlying meaning, intention, or hypothetical concept. Keep the output clear, concise, and grammatically correct.

Scenario prompt: "${originalText}"`,
          config: {
            systemInstruction: `You are a precision spell-check, grammar, and homophone corrector for scenario simulation queries.
Always return JSON adhering to this schema:
{
  "hasCorrection": boolean,
  "originalText": string,
  "correctedText": string,
  "explanation": string,
  "changes": [
    { "original": string, "corrected": string, "reason": string }
  ]
}`,
            responseMimeType: 'application/json'
          }
        });

        if (response.text) {
          const parsed = JSON.parse(response.text.trim());
          const hasRealDifference =
            Boolean(parsed.hasCorrection) &&
            parsed.correctedText &&
            parsed.correctedText.trim().toLowerCase() !== originalText.toLowerCase();

          const result = {
            hasCorrection: hasRealDifference,
            originalText: originalText,
            correctedText: parsed.correctedText || originalText,
            explanation: parsed.explanation || (hasRealDifference ? 'Corrected spelling and grammar' : undefined),
            changes: parsed.changes || []
          };

          spellcheckCache.set(cacheKey, result);
          return res.json(result);
        }
      } catch (geminiErr: any) {
        // If quota exceeded or service unavailable, set cooldown
        if (
          geminiErr?.status === 'RESOURCE_EXHAUSTED' ||
          geminiErr?.status === 'UNAVAILABLE' ||
          geminiErr?.message?.includes('429') ||
          geminiErr?.message?.includes('503') ||
          geminiErr?.message?.includes('quota')
        ) {
          geminiCooldownUntil = Date.now() + 60000;
        }
      }
    }

    // Fallback: Return local result
    spellcheckCache.set(cacheKey, localResult);
    return res.json(localResult);
  } catch (err: any) {
    console.error('Spellcheck error:', err);
    res.json({
      hasCorrection: false,
      originalText: req.body?.text || '',
      correctedText: req.body?.text || '',
      changes: []
    });
  }
});

// Vite Middleware & Static Server setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TERRA Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
