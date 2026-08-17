import { SimulationResult } from '../types';

export const DEMO_SCENARIOS: Record<string, SimulationResult> = {
  chennai_trees: {
    id: 'chennai_trees',
    createdDate: '2026-08-11',
    scenario: {
      id: 'chennai_trees',
      rawPrompt: 'What if Chennai plants 1 million trees over 50 years?',
      title: 'Plant 1 Million Trees in Chennai',
      action: 'Plant 1,000,000 native and adaptive urban trees',
      location: 'Chennai, Tamil Nadu, India',
      startYear: 2026,
      defaultTimeHorizon: 50,
      selectedTimeHorizon: 50,
      primaryDomain: 'Environment & Ecology',
      affectedDomains: [
        'Climate',
        'Water & Runoff',
        'Air Quality',
        'Carbon Sequestration',
        'Urban Environment',
        'Public Health',
        'Economy'
      ],
      summary: 'A 50-year urban afforestation scenario exploring tree survival, canopy expansion, microclimate effects, water interactions, carbon sequestration, and maintenance requirements in Chennai, Tamil Nadu, India.'
    },
    baselines: [
      {
        id: 'b1',
        metricName: 'Current Tree Canopy Coverage',
        value: 15.2,
        unit: '% of urban area',
        year: 2021,
        source: 'Forest Survey of India (India State of Forest Report 2021 - Chennai District)',
        category: 'REFERENCE DATA'
      },
      {
        id: 'b2',
        metricName: 'Summer Mean Surface Temp Peak',
        value: 38.5,
        unit: '°C',
        year: 2024,
        source: 'India Meteorological Department (IMD) Regional Meteorological Centre Chennai',
        category: 'REFERENCE DATA'
      },
      {
        id: 'b3',
        metricName: 'Annual Stormwater Runoff Loss',
        value: 410,
        unit: 'Million Litres / yr',
        year: 2023,
        source: 'Source unavailable. This parameter is not being treated as verified reference data.',
        category: 'SCENARIO ASSUMPTION'
      },
      {
        id: 'b4',
        metricName: 'Average Tree Mortality Rate',
        value: 25,
        unit: '% mortality in early years',
        year: 2025,
        source: 'Source unavailable. This parameter is not being treated as verified reference data.',
        category: 'SCENARIO ASSUMPTION'
      },
      {
        id: 'b5',
        metricName: 'Average CO2 Sequestration per Mature Tree',
        value: 22,
        unit: 'kg CO2e / mature tree / year',
        year: 2006,
        source: 'IPCC Guidelines for National Greenhouse Gas Inventories (Volume 4, AFOLU)',
        category: 'REFERENCE DATA'
      }
    ],
    assumptions: [
      {
        id: 'a1',
        name: 'Sapling Survival Rate',
        value: 75,
        unit: '%',
        min: 40,
        max: 95,
        step: 5,
        description: 'Percentage of planted saplings that survive to reach mature growth (75% survival on 1M planted = 750,000 surviving trees).'
      },
      {
        id: 'a2',
        name: 'Annual Planting Pace',
        value: 20000,
        unit: 'trees / year',
        min: 5000,
        max: 50000,
        step: 5000,
        description: 'Steady rate of municipal planting (20,000 trees/year × 50 years = 1,000,000 total planted trees).'
      },
      {
        id: 'a3',
        name: 'Water Requirement per Tree',
        value: 15,
        unit: 'Litres / tree / week',
        min: 5,
        max: 30,
        step: 1,
        description: 'Irrigation demand during initial 3-year sapling establishment.'
      },
      {
        id: 'a4',
        name: 'Land Availability Index',
        value: 80,
        unit: '% dedicated urban space',
        min: 50,
        max: 100,
        step: 5,
        description: 'Availability of public parks, street corridors, and buffer zones.'
      }
    ],
    metricCards: [
      {
        id: 'm1',
        metric: 'Surviving Mature Trees Active',
        valueOrRange: '720,000 – 780,000',
        unit: 'surviving trees (~750k modeled)',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'positive',
        description: 'Estimated surviving tree population at 75% modeled survival rate out of 1,000,000 total planted trees (20,000 trees/yr × 50 yrs).'
      },
      {
        id: 'm2',
        metric: 'Urban Canopy Coverage',
        valueOrRange: '21 – 24%',
        unit: '% of city area',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'positive',
        description: 'Expansion from baseline 15.2% to ~23.2% (+8.0 percentage points) across shade and green corridors.'
      },
      {
        id: 'm3',
        metric: 'Annual Carbon Sequestration — Mature State',
        valueOrRange: '15,000 – 17,500',
        unit: 'tonnes CO2e / year',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'positive',
        description: 'Mature-State Estimate: Estimated using the modeled mature-tree sequestration factor of 22 kg CO2e/tree/year and the projected mature surviving tree population (~750,000 mature trees = ~16,500 t/year). This is an estimated annual rate once trees reach mature state, not the amount sequestered immediately from 2026.'
      },
      {
        id: 'm4',
        metric: 'Local Surface Cooling Potential',
        valueOrRange: '0.8 – 1.6°C',
        unit: '°C reduction in shade zones',
        status: 'MODEL ESTIMATE',
        confidence: 'MEDIUM',
        changeDirection: 'positive',
        description: 'Reduction in localized urban heat island effect.'
      },
      {
        id: 'm5',
        metric: 'Annual Groundwater Recharge Retention',
        valueOrRange: '85 – 110',
        unit: 'Million Litres / year',
        status: 'MODEL ESTIMATE',
        confidence: 'MEDIUM',
        changeDirection: 'positive',
        description: 'Stormwater runoff absorbed through expanded root networks.'
      },
      {
        id: 'm6',
        metric: 'Annual Maintenance & Irrigation Budget',
        valueOrRange: '₹15 Cr – ₹21 Cr',
        unit: 'INR / year',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'neutral',
        description: 'MODEL ESTIMATE: Modeled annual municipal maintenance (~₹200–₹280/tree/yr) based on tree-care assumptions and an assumed USD→INR conversion (~$1.8M – $2.5M USD equivalent). Not an official municipal budget allocation.'
      }
    ],
    causalChain: [
      {
        step: 1,
        title: 'Tree Saplings Planted',
        description: '20,000 native saplings planted annually (1,000,000 total planted over 50 years) in Chennai corridors.',
        certainty: 'High Likelihood',
        domain: 'Urban Environment'
      },
      {
        step: 2,
        title: 'Canopy & Biomass Growth',
        description: 'With ~75% survival, approximately 750,000 trees mature over 10–20 years, expanding root structures and foliage.',
        certainty: 'High Likelihood',
        domain: 'Environment'
      },
      {
        step: 3,
        title: 'Microclimate Cooling & Shade',
        description: 'Shading pavement reduces heat absorption; evapotranspiration lowers ambient urban air temperatures.',
        certainty: 'Moderate Probability',
        domain: 'Climate'
      },
      {
        step: 4,
        title: 'Soil Retention & Groundwater Infiltration',
        description: 'Permeable soil and root channels absorb monsoon rainwater, reducing surface flooding and recharging aquifers.',
        certainty: 'Moderate Probability',
        domain: 'Water'
      },
      {
        step: 5,
        title: 'Public Health & Biodiversity Co-benefits',
        description: 'Reduced airborne particulate matter (PM2.5) and new avian habitats enhance quality of life.',
        certainty: 'Conditional / Uncertain',
        domain: 'Human Impact'
      }
    ],
    milestones: [
      {
        year: 2026,
        title: 'Program Launch & Nursery Setup',
        event: 'Mass planting begins across municipal wards at a planned pace of 20,000 saplings per year.',
        whyItMatters: 'Establishes community engagement and local sapling supply chains.',
        confidence: 'HIGH'
      },
      {
        year: 2031,
        title: '100,000 Saplings Planted (75,000 Established)',
        event: 'First 100,000 saplings planted; initial cohorts reach established growth (~75,000 surviving).',
        whyItMatters: 'Surviving trees establish permanent roots; initial shade coverage becomes visible in pilot neighborhoods.',
        confidence: 'HIGH'
      },
      {
        year: 2036,
        title: '200,000 Trees Planted (~150,000 Surviving)',
        event: 'Cumulative planting reaches 200,000 trees (~150,000 surviving), expanding urban canopy toward ~17%.',
        whyItMatters: 'Heat sensor networks detect up to 0.4°C reduction in localized surface temperature during heatwaves.',
        confidence: 'MEDIUM'
      },
      {
        year: 2051,
        title: 'Half-Million Trees Planted Milestone',
        event: '500,000 total trees planted with ~375,000 surviving mature trees actively sequestering ~8,250 tonnes CO2/year.',
        whyItMatters: 'Groundwater infiltration improves significantly, buffering extreme monsoon rainfall events.',
        confidence: 'MEDIUM'
      },
      {
        year: 2076,
        title: 'Long-Term Modeled Canopy Outcome',
        event: 'Cumulative planting of 1,000,000 trees completed; long-term modeled surviving population approaches ~750,000 mature trees (75% survival rate).',
        whyItMatters: 'Chennai features ~23% canopy coverage, ~16,500 tonnes CO2e/year sequestration, and long-term urban climate resilience.',
        confidence: 'LOW'
      }
    ],
    timeSeries: [
      { year: 2026, netSurviving: 0, matureTrees: 0, totalPlanted: 0, cumulativeMortality: 0, canopyCover: 15.2, carbonSequestered: 0, coolingEffect: 0, waterRetained: 0, survivalRate: 100 },
      { year: 2031, netSurviving: 75000, matureTrees: 75000, totalPlanted: 100000, cumulativeMortality: 25000, canopyCover: 16.0, carbonSequestered: 1650, coolingEffect: 0.15, waterRetained: 12, survivalRate: 75 },
      { year: 2036, netSurviving: 150000, matureTrees: 150000, totalPlanted: 200000, cumulativeMortality: 50000, canopyCover: 16.8, carbonSequestered: 3300, coolingEffect: 0.30, waterRetained: 25, survivalRate: 75 },
      { year: 2046, netSurviving: 300000, matureTrees: 300000, totalPlanted: 400000, cumulativeMortality: 100000, canopyCover: 18.4, carbonSequestered: 6600, coolingEffect: 0.60, waterRetained: 48, survivalRate: 75 },
      { year: 2051, netSurviving: 375000, matureTrees: 375000, totalPlanted: 500000, cumulativeMortality: 125000, canopyCover: 19.2, carbonSequestered: 8250, coolingEffect: 0.75, waterRetained: 58, survivalRate: 75 },
      { year: 2066, netSurviving: 600000, matureTrees: 600000, totalPlanted: 800000, cumulativeMortality: 200000, canopyCover: 21.6, carbonSequestered: 13200, coolingEffect: 1.15, waterRetained: 82, survivalRate: 75 },
      { year: 2076, netSurviving: 750000, matureTrees: 750000, totalPlanted: 1000000, cumulativeMortality: 250000, canopyCover: 23.2, carbonSequestered: 16500, coolingEffect: 1.40, waterRetained: 102, survivalRate: 75 }
    ],
    chartSeries: [
      { key: 'netSurviving', label: 'Net Surviving Living Trees', unit: 'trees', color: '#10b981' },
      { key: 'cumulativeMortality', label: 'Cumulative Tree Deaths', unit: 'dead trees', color: '#ef4444' },
      { key: 'totalPlanted', label: 'Total Planted Trees', unit: 'saplings', color: '#38bdf8' },
      { key: 'canopyCover', label: 'Canopy Coverage', unit: '%', color: '#22c55e' },
      { key: 'carbonSequestered', label: 'CO2 Sequestered', unit: 't CO2e/yr', color: '#06b6d4' },
      { key: 'coolingEffect', label: 'Local Shade Cooling', unit: '°C', color: '#3b82f6' },
      { key: 'waterRetained', label: 'Groundwater Retention', unit: 'M L/yr', color: '#a855f7' }
    ],
    benefitsAndTradeoffs: {
      potentialBenefits: [
        {
          title: 'Urban Heat Island Mitigation',
          explanation: 'Tree shade and evapotranspiration lower surface temperatures in congested concrete zones by up to 1.6°C.',
          impactLevel: 'High'
        },
        {
          title: 'Stormwater Runoff & Flood Absorption',
          explanation: 'Permeable soils around root structures absorb up to 100M+ liters of floodwater during heavy monsoons.',
          impactLevel: 'High'
        },
        {
          title: 'Air Quality & Dust Trapping',
          explanation: 'Foliage captures airborne particulate matter (PM10 and PM2.5), improving urban respiratory health.',
          impactLevel: 'Medium'
        },
        {
          title: 'Long-term Carbon Storage (Mature State)',
          explanation: 'Surviving ~750,000 mature trees are estimated to sequester over 16,500 tonnes of CO2 annually once fully established (based on the 22 kg CO2e/tree/year mature factor).',
          impactLevel: 'Moderate'
        }
      ],
      potentialTradeoffs: [
        {
          title: 'Initial Water Demand during Droughts',
          explanation: 'Saplings require active watering during the first 3 years, competing with municipal drinking water during dry summers.',
          severity: 'High Risk'
        },
        {
          title: 'Land Availability & Urban Infrastructure Friction',
          explanation: 'Roots can damage underground utilities or pavement if species are improperly selected for narrow sidewalks.',
          severity: 'Moderate Risk'
        },
        {
          title: 'Maintenance Cost & Sapling Mortality',
          explanation: 'Without continuous municipal maintenance and community protection, up to 40% of saplings could fail to reach maturity.',
          severity: 'Managed'
        }
      ]
    },
    simpleExplanation: {
      whatCouldHappen: 'If Chennai plants 1 million trees over 50 years (20,000 trees/year) with a 75% survival rate, roughly 750,000 surviving mature trees would expand the urban canopy from 15.2% to over 23%. This would noticeably cool street temperatures, soak up monsoon rainwater to recharge groundwater, and reach an estimated annual mature-state carbon sequestration of approximately 16,500 tonnes of CO2.',
      keyTakeaway: 'Urban tree planting is a high-leverage nature-based climate adaptation strategy, but success depends heavily on sapling survival rates, species selection, and water security during early growth.',
      biggestUncertainties: [
        'Extreme summer droughts affecting sapling survival in years 1–3',
        'Urban density expansion limiting available planting space',
        'Long-term municipal funding for maintenance and disease management',
        'Choice of native vs invasive tree species'
      ]
    },
    modelTransparency: {
      scenarioSummary: 'Planting 1,000,000 total trees across Chennai at 20,000 trees/year over a 50-year horizon (2026–2076).',
      baselineDescription: 'Baseline canopy (15.2%), summer peak temperature (38.5°C), runoff volume (410M L/yr).',
      keyAssumptions: [
        'Total Planned Planting: 1,000,000 trees (20,000 trees/yr for 50 years)',
        'Sapling Survival Rate: 75% modeled survival (yielding ~750,000 surviving mature trees at 50 years)',
        'Average Mature Carbon Uptake: 22 kg CO2e / mature tree / yr (applied as a mature-state estimate strictly to the ~750,000 surviving mature trees, not assumed immediately from year 1)',
        'Annual Maintenance Budget: Modeled maintenance in INR (₹15 Cr – ₹21 Cr / year) based on ~₹200–₹280/tree/yr care and USD→INR conversion assumption'
      ],
      keyVariables: [
        'Total Planted Trees = Annual Planting Pace (20,000/yr) × Elapsed Years',
        'Surviving Mature Trees = Total Planted Trees × Survival Rate (75%) = 750,000 trees at year 50',
        'Estimated Annual Carbon Sequestration at Mature State = Surviving Mature Trees × 22 kg CO2e / tree / yr = ~16,500 t CO2e/yr (mature-state estimate)',
        'Canopy Coverage = Baseline (15.2%) + Modeled Canopy Expansion (+8.0 percentage points)'
      ],
      causalRelationships: [
        'Sapling Planting → Canopy Density ↑ → Surface Albedo & Transpiration ↑ → Heat Island ↓',
        'Root Growth → Soil Permeability ↑ → Stormwater Infiltration ↑ → Runoff Loss ↓'
      ],
      simulationMethod: 'Cohort-based survival model tracking annual planting cohorts across 50 annual time steps with environmental growth functions.',
      estimatedResultsSummary: '1,000,000 trees planted; ~750,000 surviving mature trees; +8.0 percentage points canopy expansion; ~16,500 t CO2e/yr estimated mature-state annual sequestration; 0.8–1.6°C shade cooling; ₹15 Cr – ₹21 Cr/yr modeled maintenance estimate.',
      uncertaintyFactors: [
        'Rainfall variability & monsoon failure',
        'Urban land-use changes & infrastructure construction',
        'Pest outbreaks and tree mortality',
        'Community stewardship and local governance consistency'
      ]
    }
  },

  chennai_cars: {
    id: 'chennai_cars',
    createdDate: '2026-08-16',
    scenario: {
      id: 'chennai_cars',
      rawPrompt: 'What if all the people in Chennai buy a car?',
      title: 'Universal Car Ownership in Chennai',
      action: 'Simulating 100% household private car ownership (~3.8M cars) across Chennai CMA',
      location: 'Chennai Metropolitan Area, Tamil Nadu, India',
      startYear: 2026,
      defaultTimeHorizon: 25,
      selectedTimeHorizon: 25,
      primaryDomain: 'Urban Mobility & Transportation',
      affectedDomains: [
        'Traffic & Congestion',
        'Transport Emissions',
        'Road Space & Parking',
        'Public Transit Fleet',
        'Air Quality & Public Health',
        'Municipal Economy'
      ],
      summary: 'A 25-year urban mobility scenario exploring household car ownership growth, road network capacity, traffic speeds, public transit mode share, emissions, and municipal economic impacts in Chennai, Tamil Nadu, India.'
    },
    baselines: [
      {
        id: 'cb1',
        metricName: 'Registered Private Car Fleet (2023)',
        value: 1.18,
        unit: 'Million cars',
        year: 2023,
        source: 'Tamil Nadu Transport Department (Vehicle Registration Statistics 2023)',
        category: 'REFERENCE DATA'
      },
      {
        id: 'cb2',
        metricName: 'Public Transit & Non-Motorized Mode Share (2018)',
        value: 42.0,
        unit: '% of daily commuter trips',
        year: 2018,
        source: 'Chennai Unified Metropolitan Transport Authority (CUMTA) / Comprehensive Mobility Plan',
        category: 'REFERENCE DATA'
      },
      {
        id: 'cb3',
        metricName: 'Average Peak-Hour Arterial Travel Speed',
        value: 18.5,
        unit: 'km/h',
        year: 2024,
        source: 'Source details unavailable. Parameter calibrated from regional mobility benchmark.',
        category: 'SCENARIO ASSUMPTION'
      },
      {
        id: 'cb4',
        metricName: 'Annual Transport Sector CO2 Emissions',
        value: 4.8,
        unit: 'Million Tonnes CO2 / yr',
        year: 2020,
        source: 'Source details unavailable. Parameter calibrated from regional emissions inventory.',
        category: 'SCENARIO ASSUMPTION'
      },
      {
        id: 'cb5',
        metricName: 'Average Daily Commute Delay',
        value: 38,
        unit: 'minutes / commuter / day',
        year: 2024,
        source: 'Source unavailable. This parameter is not being treated as verified reference data.',
        category: 'SCENARIO ASSUMPTION'
      }
    ],
    assumptions: [
      {
        id: 'ca1',
        name: 'Household Car Ownership Target',
        value: 100,
        unit: '% of households',
        min: 25,
        max: 100,
        step: 5,
        description: 'Assumed percentage of Chennai households owning at least one private personal car (~3.8M total cars).'
      },
      {
        id: 'ca2',
        name: 'Electric Vehicle (EV) Share in New Cars',
        value: 35,
        unit: '% of new vehicle sales',
        min: 5,
        max: 95,
        step: 5,
        description: 'Assumed proportion of new private vehicles powered by battery electricity rather than petrol/diesel.'
      },
      {
        id: 'ca3',
        name: 'Annual Road Space Expansion Limit',
        value: 1.2,
        unit: '% / yr road lane expansion',
        min: 0.2,
        max: 4.0,
        step: 0.2,
        description: 'Maximum feasible annual road lane-km expansion constrained by dense urban geometry and land availability.'
      }
    ],
    metricCards: [
      {
        id: 'cm1',
        metric: 'Total Active Private Car Fleet',
        valueOrRange: '3.6M – 4.0M',
        unit: 'private cars',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'negative',
        description: 'Expansion from 1.18M to ~3.8M cars (+222% fleet growth). Model Estimate under stated assumptions.'
      },
      {
        id: 'cm2',
        metric: 'Average Peak Travel Speed',
        valueOrRange: '7.8 – 8.6 km/h',
        unit: 'km/h',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'negative',
        description: 'Severe speed degradation from 18.5 km/h baseline down to ~8.2 km/h (-56% corridor speed). Model Estimate under stated assumptions.'
      },
      {
        id: 'cm3',
        metric: 'Annual Transport CO2 Emissions',
        valueOrRange: '9.5 – 10.8 MT',
        unit: 'Million Tonnes CO2 / yr',
        status: 'MODEL ESTIMATE',
        confidence: 'MEDIUM',
        changeDirection: 'negative',
        description: 'Transport sector emissions rise +112% above baseline (partially cushioned by 35% EV adoption). Model Estimate under stated assumptions.'
      },
      {
        id: 'cm4',
        metric: 'Public Transit Mode Share',
        valueOrRange: '9.5% – 12.0%',
        unit: '% of commuter trips',
        status: 'MODEL ESTIMATE',
        confidence: 'MEDIUM',
        changeDirection: 'negative',
        description: 'Public transit and bus patronage falls from 42% to ~10.5% as commuters defect to personal automobiles. Model Estimate under stated assumptions.'
      },
      {
        id: 'cm5',
        metric: 'Annual Congestion & Road Deficit Drag',
        valueOrRange: '₹32,000 Cr – ₹42,000 Cr',
        unit: 'INR / yr',
        status: 'MODEL ESTIMATE',
        confidence: 'MEDIUM',
        changeDirection: 'negative',
        description: 'Modeled economic loss from commuter delay, fuel wastage, and parking land deficits. Modeled Estimate — not an official government budget.'
      }
    ],
    causalChain: [
      {
        step: 1,
        title: 'Universal Vehicle Purchasing Surge',
        description: 'Rapid household motorization expands Chennai private car fleet from 1.18M to ~3.8M cars.',
        certainty: 'High Likelihood',
        domain: 'Vehicle Fleet & Market'
      },
      {
        step: 2,
        title: 'Road Network Capacity Saturation',
        description: 'Arterial corridors (GST Road, OMR, Anna Salai) exceed carrying capacity, dropping average peak speed to ~8.2 km/h.',
        certainty: 'High Likelihood',
        domain: 'Road Infrastructure'
      },
      {
        step: 3,
        title: 'Bus Transit Ridership Collapse',
        description: 'MTC buses get trapped in bumper-to-bumper traffic, causing transit mode share to fall from 42% to ~10.5%.',
        certainty: 'Moderate Probability',
        domain: 'Public Transit Systems'
      },
      {
        step: 4,
        title: 'Fuel Demand Surge & Particulate Pollution',
        description: 'Annual fuel demand rises over 3.2 Billion litres; brake and tire friction elevate urban PM2.5 levels.',
        certainty: 'High Likelihood',
        domain: 'Emissions & Air Quality'
      },
      {
        step: 5,
        title: 'Severe Parking Land Deficits',
        description: 'Need for ~3.8 million parking spots consumes pedestrian sidewalks, open spaces, and accelerates road encroachment.',
        certainty: 'High Likelihood',
        domain: 'Urban Land Use'
      }
    ],
    milestones: [
      {
        year: 2026,
        title: 'Inception & Auto Financing Boom',
        event: 'Household auto loans expand rapidly across Chennai; first 300,000 additional vehicles enter roads.',
        whyItMatters: 'Triggers early curb-parking bottlenecks in central commercial districts like T. Nagar and Parry’s Corner.',
        confidence: 'HIGH'
      },
      {
        year: 2031,
        title: '5-Year Bottleneck: 2.1M Cars Active',
        event: 'Peak travel speeds drop below 13 km/h; bus schedule reliability falls by 35% on major radial corridors.',
        whyItMatters: 'Forces emergency municipal debates on dedicated bus corridors and flyover construction.',
        confidence: 'HIGH'
      },
      {
        year: 2036,
        title: '10-Year Severe Gridlock: 3.0M Cars Active',
        event: 'OMR, GST Road, and Inner Ring Road experience gridlock exceeding 3 hours per peak period.',
        whyItMatters: 'Demonstrates spatial limits where expanding road width is physically impossible without mass demolitions.',
        confidence: 'MEDIUM'
      },
      {
        year: 2051,
        title: 'Full 25-Year Automobile Saturation State',
        event: 'Private car fleet reaches ~3.8M vehicles; average peak speed stabilizes at ~8.2 km/h; transit share settles at ~10.5%.',
        whyItMatters: 'Represents the long-term equilibrium of total automobile-dependent urban transport in Chennai.',
        confidence: 'LOW'
      }
    ],
    timeSeries: [
      { year: 2026, privateCarsM: 1.18, transportCO2Mt: 4.8, peakTrafficSpeedKmh: 18.5, publicTransitSharePct: 42.0, commuteDelayMinutes: 38 },
      { year: 2031, privateCarsM: 2.10, transportCO2Mt: 6.8, peakTrafficSpeedKmh: 13.2, publicTransitSharePct: 29.5, commuteDelayMinutes: 56 },
      { year: 2036, privateCarsM: 2.95, transportCO2Mt: 8.4, peakTrafficSpeedKmh: 10.4, publicTransitSharePct: 18.2, commuteDelayMinutes: 72 },
      { year: 2041, privateCarsM: 3.45, transportCO2Mt: 9.4, peakTrafficSpeedKmh: 9.0, publicTransitSharePct: 13.5, commuteDelayMinutes: 81 },
      { year: 2046, privateCarsM: 3.70, transportCO2Mt: 9.9, peakTrafficSpeedKmh: 8.5, publicTransitSharePct: 11.2, commuteDelayMinutes: 86 },
      { year: 2051, privateCarsM: 3.80, transportCO2Mt: 10.2, peakTrafficSpeedKmh: 8.2, publicTransitSharePct: 10.5, commuteDelayMinutes: 89 }
    ],
    chartSeries: [
      { key: 'privateCarsM', label: 'Private Car Fleet', unit: 'Million cars', color: '#f59e0b' },
      { key: 'transportCO2Mt', label: 'Transport CO2 Emissions', unit: 'Mt CO2/yr', color: '#ef4444' },
      { key: 'peakTrafficSpeedKmh', label: 'Peak Travel Speed', unit: 'km/h', color: '#10b981' },
      { key: 'publicTransitSharePct', label: 'Public Transit Share', unit: '% trips', color: '#06b6d4' }
    ],
    benefitsAndTradeoffs: {
      potentialBenefits: [
        {
          title: 'Private Family Convenience & Weather Protection',
          explanation: 'Provides private, air-conditioned, point-to-point travel comfort and monsoonal flood protection for individual car owners.',
          impactLevel: 'High'
        },
        {
          title: 'Automotive Manufacturing & Service Industry Growth',
          explanation: 'Drives sustained economic activity across Tamil Nadu’s automobile manufacturing corridor, service stations, and dealerships.',
          impactLevel: 'Medium'
        }
      ],
      potentialTradeoffs: [
        {
          title: 'Catastrophic Urban Traffic Gridlock',
          explanation: 'Average arterial commute speeds drop by 56% (from 18.5 km/h down to ~8.2 km/h), adding nearly an hour of daily lost time to worker commutes.',
          severity: 'High Risk'
        },
        {
          title: 'Severe Public Space & Walkability Deficit',
          explanation: 'Parking ~3.8 million vehicles requires over 45 square kilometers of asphalt space, encroaching on sidewalks and green parks.',
          severity: 'High Risk'
        },
        {
          title: 'Transport Sector Carbon Emissions Surge',
          explanation: 'Annual transport CO2 emissions more than double from 4.8 Mt to 10.2 Mt CO2/yr, worsening air quality and urban heat.',
          severity: 'High Risk'
        },
        {
          title: 'Public Transit Ridership Collapse',
          explanation: 'Public buses lose ridership and fare revenue, leading to service cuts that penalize lower-income residents who cannot afford cars.',
          severity: 'Moderate Risk'
        }
      ]
    },
    simpleExplanation: {
      whatCouldHappen: 'If all households in Chennai buy a personal car, the total private car fleet would surge from 1.18 million to ~3.8 million vehicles. Because Chennai’s road network cannot physically expand to match this volume, average arterial rush-hour speeds would slow to just ~8.2 km/h (walking pace), public bus ridership would collapse by 75%, and severe parking shortages would consume urban public spaces.',
      keyTakeaway: 'In high-density metropolises like Chennai, mass motorization inevitably causes systemic gridlock; sustainable mobility requires world-class public transit, dedicated bus corridors, and suburban rail rather than universal private automobile dependency.',
      biggestUncertainties: [
        'Electric Vehicle (EV) adoption speed versus petrol/diesel cars',
        'Implementation of congestion pricing zones, bus rapid transit (BRT), and parking tariffs',
        'Expansion pace of Chennai Metro Phase 2 and suburban rail frequencies',
        'Economic elasticity of household vehicle purchasing under fluctuating fuel and loan interest rates'
      ]
    },
    modelTransparency: {
      scenarioSummary: 'Universal household car ownership intervention (~3.8M cars) across Chennai CMA over a 25-year horizon (2026–2051).',
      baselineDescription: 'Calibrated from TN Transport Dept & CMDA CMP: 1.18M private cars, 42% transit share, 18.5 km/h peak speed, 4.8 Mt CO2/yr emissions.',
      keyAssumptions: [
        'Household car saturation reaches 100% (~3.8M cars across ~3.2M households)',
        'EV adoption share in new car purchases reaches 35%',
        'Annual road lane-km expansion constrained to 1.2%/year by dense built environment',
        'Average annual vehicle distance traveled: 9,500 km/car/year'
      ],
      keyVariables: [
        'Active Private Car Fleet (Millions)',
        'Average Peak-Hour Arterial Speed (km/h)',
        'Public Transit Modal Share (%)',
        'Annual Transport Sector CO2 Emissions (Mt/yr)',
        'Annual Congestion Economic Drag'
      ],
      causalRelationships: [
        'Car Fleet ↑ → Road Volume/Capacity Ratio ↑ → Traffic Speed ↓ & Commute Delay ↑',
        'Fleet Volume ↑ & Road Congestion ↑ → Bus Transit Delays ↑ → Transit Patronage ↓',
        'Fleet Growth ↑ × (1 - EV Share) → Fuel Demand ↑ → Transport CO2 ↑'
      ],
      simulationMethod: 'Macroscopic urban traffic volume-delay functions coupled with discrete choice transport modal split elasticity algorithms.',
      estimatedResultsSummary: 'Private car fleet: 3.8M cars; peak speed: 8.2 km/h; transport CO2: 10.2 Mt/yr; transit share: 10.5%; annual congestion cost: ~₹37,000 Cr/yr.',
      uncertaintyFactors: [
        'Speed of autonomous vehicle or shared-mobility adoption',
        'Strictness of municipal parking regulations and on-street parking pricing',
        'Grid infrastructure readiness for large-scale residential EV charging'
      ]
    }
  },

  india_renewables: {
    id: 'india_renewables',
    createdDate: '2026-08-11',
    scenario: {
      id: 'india_renewables',
      rawPrompt: 'What if India generates 60% of its electricity from renewable sources by 2050?',
      title: 'India 60% Renewable Electricity by 2050',
      action: 'Scale solar, wind, hydro, and green storage to reach 60% grid generation share',
      location: 'India (National Electricity Grid)',
      startYear: 2026,
      defaultTimeHorizon: 25,
      selectedTimeHorizon: 25,
      primaryDomain: 'Energy & Power Systems',
      affectedDomains: [
        'Climate & Emissions',
        'Air Quality & Health',
        'Water (Power Cooling)',
        'Economy & Jobs',
        'Infrastructure & Grid Stability'
      ],
      summary: 'A 25-year power sector scenario exploring renewable capacity additions, coal power displacement, grid stability, water consumption, and capital investment requirements across the India National Grid.'
    },
    baselines: [
      {
        id: 'ib1',
        metricName: 'Current Renewable Share in Generation',
        value: 23.5,
        unit: '% of total kWh produced',
        year: 2024,
        source: 'Central Electricity Authority (CEA) Monthly Generation Reports',
        category: 'REFERENCE DATA'
      },
      {
        id: 'ib2',
        metricName: 'Power Sector CO2 Emissions',
        value: 1120,
        unit: 'Million Tonnes CO2 / year',
        year: 2023,
        source: 'International Energy Agency (IEA) India Energy Outlook (2023)',
        category: 'REFERENCE DATA'
      },
      {
        id: 'ib3',
        metricName: 'Installed Solar & Wind Capacity',
        value: 190,
        unit: 'Gigawatts (GW)',
        year: 2024,
        source: 'Ministry of New and Renewable Energy (MNRE) Grid-Connected Capacity Data',
        category: 'REFERENCE DATA'
      },
      {
        id: 'ib4',
        metricName: 'Grid Storage Cost Trajectory',
        value: 140,
        unit: 'USD / kWh battery capacity',
        year: 2024,
        source: 'Source details unavailable. Parameter calibrated from regional storage cost benchmark.',
        category: 'SCENARIO ASSUMPTION'
      }
    ],
    assumptions: [
      {
        id: 'ia1',
        name: 'Annual Solar/Wind Capacity Addition',
        value: 35,
        unit: 'GW / year',
        min: 15,
        max: 60,
        step: 5,
        description: 'Rate of new renewable capacity added to the national grid.'
      },
      {
        id: 'ia2',
        name: 'Battery Energy Storage Scaling',
        value: 120,
        unit: 'Gigawatt-hours (GWh) by 2040',
        min: 30,
        max: 300,
        step: 10,
        description: 'Grid-scale storage needed to manage peak solar/wind intermittency.'
      },
      {
        id: 'ia3',
        name: 'Electricity Demand Growth Rate',
        value: 5.2,
        unit: '% annual demand growth',
        min: 3.0,
        max: 7.5,
        step: 0.5,
        description: 'Growth in total national electricity consumption driven by industrialization and EV adoption.'
      }
    ],
    metricCards: [
      {
        id: 'im1',
        metric: 'Renewable Generation Share',
        valueOrRange: '58 – 62%',
        unit: '% of total grid supply',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'positive',
        description: 'Achieves target electricity share from solar, wind, hydro, and biomass.'
      },
      {
        id: 'im2',
        metric: 'Annual Power Sector CO2 Avoided',
        valueOrRange: '680 – 820',
        unit: 'Million Tonnes CO2 / year',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'positive',
        description: 'Emissions reduction compared to business-as-usual coal dominance.'
      },
      {
        id: 'im3',
        metric: 'Thermal Power Water Savings',
        valueOrRange: '2.4 – 3.1',
        unit: 'Billion m³ water / year',
        status: 'MODEL ESTIMATE',
        confidence: 'MEDIUM',
        changeDirection: 'positive',
        description: 'Water saved by displacing freshwater-cooled coal thermal power plants.'
      },
      {
        id: 'im4',
        metric: 'Air Quality PM2.5 Pollution Index',
        valueOrRange: '28 – 36%',
        unit: '% reduction near power hubs',
        status: 'MODEL ESTIMATE',
        confidence: 'MEDIUM',
        changeDirection: 'positive',
        description: 'Lower particulate pollution downwind of coal power corridors.'
      },
      {
        id: 'im5',
        metric: 'Net Clean Energy Jobs Created',
        valueOrRange: '2.2M – 3.1M',
        unit: 'Direct & indirect jobs',
        status: 'MODEL ESTIMATE',
        confidence: 'MEDIUM',
        changeDirection: 'positive',
        description: 'Manufacturing, installation, maintenance, and grid technology employment.'
      },
      {
        id: 'im6',
        metric: 'Annual Capital Investment Required',
        valueOrRange: '₹2.6 Lakh Cr – ₹3.5 Lakh Cr',
        unit: 'INR / year',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'neutral',
        description: 'MODEL ESTIMATE: Annual capital requirement (~₹2.6–₹3.5 Lakh Crore/yr based on an assumed USD→INR conversion, ~$32B–$42B USD equivalent). Model estimate, not an approved government fiscal outlay.'
      }
    ],
    causalChain: [
      {
        step: 1,
        title: 'Renewable Capacity Expansion',
        description: 'Deploying ~35 GW of solar and wind installations annually across high-irradiance and windy corridors.',
        certainty: 'High Likelihood',
        domain: 'Energy'
      },
      {
        step: 2,
        title: 'Coal Power Displacement',
        description: 'Renewable electricity displaces daytime peak coal generation, reducing fossil fuel consumption.',
        certainty: 'High Likelihood',
        domain: 'Energy'
      },
      {
        step: 3,
        title: 'Emissions & Air Pollution Reduction',
        description: 'Lower coal combustion avoids hundreds of millions of tonnes of CO2, SOx, NOx, and fine particulates.',
        certainty: 'High Likelihood',
        domain: 'Climate & Health'
      },
      {
        step: 4,
        title: 'Water Conservation in Power Sector',
        description: 'Solar PV and wind require virtually zero operational water compared to evaporative thermal cooling towers.',
        certainty: 'High Likelihood',
        domain: 'Water'
      },
      {
        step: 5,
        title: 'Grid Balance & Storage Challenges',
        description: 'Higher intermittent energy requires battery storage, pumped hydro, and smart transmission integration.',
        certainty: 'Moderate Probability',
        domain: 'Economy & Tech'
      }
    ],
    milestones: [
      {
        year: 2026,
        title: 'Policy Framework & Green Corridor Expansion',
        event: 'Targeted grid interconnectors and battery storage tenders initiated.',
        whyItMatters: 'Lays the structural foundation for high renewable integration.',
        confidence: 'HIGH'
      },
      {
        year: 2031,
        title: '35% Renewable Generation Generation Achieved',
        event: 'Solar PV capacity exceeds 300 GW total installed.',
        whyItMatters: 'Daytime peak load met predominantly by clean solar power across southern and western grids.',
        confidence: 'HIGH'
      },
      {
        year: 2036,
        title: 'Peak Coal Emissions in Power Sector',
        event: 'Absolute carbon emissions from thermal coal power plateau and begin declining.',
        whyItMatters: 'Crucial climate milestone enabling decoupling of electricity growth from greenhouse gas emissions.',
        confidence: 'MEDIUM'
      },
      {
        year: 2050,
        title: 'Long-Term Clean Generation Scenario Outcome',
        event: 'Grid achieves 60% generation from renewables backed by multi-hour battery storage.',
        whyItMatters: 'India becomes a global leader in affordable clean electricity generation.',
        confidence: 'MEDIUM'
      }
    ],
    timeSeries: [
      { year: 2026, renewableShare: 23.5, fossilCoalShare: 74.0, co2Avoided: 0, solarWindCap: 190, cleanJobs: 0.6, thermalWaterSaved: 0 },
      { year: 2030, renewableShare: 32.0, fossilCoalShare: 65.5, co2Avoided: 180, solarWindCap: 330, cleanJobs: 1.2, thermalWaterSaved: 0.6 },
      { year: 2035, renewableShare: 41.5, fossilCoalShare: 56.0, co2Avoided: 380, solarWindCap: 505, cleanJobs: 1.8, thermalWaterSaved: 1.3 },
      { year: 2040, renewableShare: 49.0, fossilCoalShare: 48.5, co2Avoided: 550, solarWindCap: 680, cleanJobs: 2.3, thermalWaterSaved: 1.9 },
      { year: 2045, renewableShare: 55.0, fossilCoalShare: 42.5, co2Avoided: 690, solarWindCap: 830, cleanJobs: 2.6, thermalWaterSaved: 2.3 },
      { year: 2050, renewableShare: 60.5, fossilCoalShare: 37.0, co2Avoided: 780, solarWindCap: 950, cleanJobs: 2.8, thermalWaterSaved: 2.7 }
    ],
    chartSeries: [
      { key: 'renewableShare', label: 'Renewable Share', unit: '%', color: '#10b981' },
      { key: 'fossilCoalShare', label: 'Coal Power Share (Displaced)', unit: '%', color: '#ef4444' },
      { key: 'co2Avoided', label: 'CO2 Avoided', unit: 'Mt CO2/yr', color: '#3b82f6' },
      { key: 'solarWindCap', label: 'Solar & Wind Cap', unit: 'GW', color: '#f59e0b' },
      { key: 'cleanJobs', label: 'Clean Energy Jobs', unit: 'Millions', color: '#06b6d4' }
    ],
    benefitsAndTradeoffs: {
      potentialBenefits: [
        {
          title: 'Massive Greenhouse Gas Reduction',
          explanation: 'Avoids ~780 Million Tonnes of CO2 emissions annually by 2050.',
          impactLevel: 'High'
        },
        {
          title: 'Public Health Benefits from Cleaner Air',
          explanation: 'Significantly lowers SO2, NOx, and particulate matter around industrial clusters, averting premature deaths.',
          impactLevel: 'High'
        },
        {
          title: 'Thermal Power Water Savings',
          explanation: 'Saves nearly 2.7 Billion m³ of freshwater per year previously consumed by coal power cooling.',
          impactLevel: 'High'
        },
        {
          title: 'Energy Security & Import Reduction',
          explanation: 'Reduces vulnerability to global coal and fossil fuel price spikes.',
          impactLevel: 'Medium'
        }
      ],
      potentialTradeoffs: [
        {
          title: 'High Upfront Grid & Storage Investment',
          explanation: 'Requires $35B+ per year for generation and transmission infrastructure upgrades.',
          severity: 'High Risk'
        },
        {
          title: 'Intermittency & Grid Stability Challenges',
          explanation: 'Without rapid battery and pumped-hydro scaling, grid balancing during low solar/wind periods can cause blackouts.',
          severity: 'High Risk'
        },
        {
          title: 'Coal Community Economic Transition',
          explanation: 'Regions dependent on coal mining face job losses and economic displacement requiring targeted transition support.',
          severity: 'Moderate Risk'
        }
      ]
    },
    simpleExplanation: {
      whatCouldHappen: 'If India reaches 60% renewable electricity by 2050, clean energy capacity would scale to nearly 1,000 Gigawatts. Coal use would drop dramatically, avoiding hundreds of millions of tonnes of carbon emissions every year and saving billions of liters of cooling water.',
      keyTakeaway: 'A 60% renewable power sector delivers enormous environmental and health dividends, but success relies on massive battery storage deployment and grid modernization.',
      biggestUncertainties: [
        'Cost of battery energy storage and critical mineral supply chains',
        'Land acquisition for utility-scale solar and wind farms',
        'Financial health of state electricity distribution companies (DISCOMs)',
        'Speed of green hydrogen integration and industrial electrification'
      ]
    },
    modelTransparency: {
      scenarioSummary: 'Transitioning India electricity grid generation to 60% renewables by 2050.',
      baselineDescription: 'Baseline renewable share (23.5%), power sector emissions (1120 Mt CO2/yr), capacity (190 GW).',
      keyAssumptions: [
        'Annual solar/wind addition: 35 GW/yr',
        'Grid battery storage target: 120 GWh by 2040',
        'Annual demand growth rate: 5.2%/yr'
      ],
      keyVariables: [
        'Renewable Output = Total Installed GW × Average Capacity Utilization Factor (CUF)',
        'CO2 Displaced = Displaced Coal kWh × Average Coal Grid Carbon Intensity (0.82 kg CO2/kWh)'
      ],
      causalRelationships: [
        'Solar/Wind GW ↑ → Clean Generation ↑ → Coal Generation ↓ → CO2 & Particulates ↓',
        'Intermittent Supply ↑ → Demand-Supply Gap ↑ → Battery Storage Demand ↑'
      ],
      simulationMethod: 'Hourly grid dispatch and capacity expansion model simulating electricity generation, storage discharge, and emissions displacement.',
      estimatedResultsSummary: '60.5% clean generation share by 2050, ~780 Mt CO2/yr avoided, 2.8M clean jobs, $37B/yr capital requirement.',
      uncertaintyFactors: [
        'Lithium and critical mineral pricing',
        'Extreme weather events affecting hydro and solar irradiance',
        'Integration pace of smart grid and demand-response systems'
      ]
    }
  },

  plastic_reduction: {
    id: 'plastic_reduction',
    createdDate: '2026-08-11',
    scenario: {
      id: 'plastic_reduction',
      rawPrompt: 'What if global plastic consumption decreases by 50%?',
      title: 'Global 50% Reduction in Plastic Consumption',
      action: 'Halving global virgin plastic consumption through material substitution, circular design, and reuse models',
      location: 'Global (Worldwide Economy)',
      startYear: 2026,
      defaultTimeHorizon: 25,
      selectedTimeHorizon: 25,
      primaryDomain: 'Materials & Waste Management',
      affectedDomains: [
        'Oceans & Marine Life',
        'Petrochemical Sector',
        'Climate & Emissions',
        'Public Health & Microplastics',
        'Economy & Manufacturing'
      ],
      summary: 'A 25-year global materials scenario exploring virgin plastic reduction, alternative bio-materials, packaging phaseout timelines, marine pollution leakage, and petrochemical lifecycle emissions.'
    },
    baselines: [
      {
        id: 'pb1',
        metricName: 'Global Virgin Plastic Production',
        value: 415,
        unit: 'Million Tonnes / year',
        year: 2022,
        source: 'OECD Global Plastics Outlook (2022)',
        category: 'REFERENCE DATA'
      },
      {
        id: 'pb2',
        metricName: 'Annual Ocean Plastic Leakage',
        value: 12.5,
        unit: 'Million Tonnes / year',
        year: 2020,
        source: 'UN Environment Programme (UNEP) & Jambeck et al. (2015)',
        category: 'REFERENCE DATA'
      },
      {
        id: 'pb3',
        metricName: 'Petrochemical Plastic CO2 Lifecycle Emissions',
        value: 1.8,
        unit: 'Billion Tonnes CO2e / year',
        year: 2021,
        source: 'Source details unavailable. Parameter estimated from petrochemical life cycle literature.',
        category: 'SCENARIO ASSUMPTION'
      },
      {
        id: 'pb4',
        metricName: 'Global Plastics Recycling Rate',
        value: 9.5,
        unit: '% effectively recycled',
        year: 2022,
        source: 'OECD Global Plastics Outlook (2022)',
        category: 'REFERENCE DATA'
      }
    ],
    assumptions: [
      {
        id: 'pa1',
        name: 'Single-Use Plastic Phaseout Speed',
        value: 80,
        unit: '% reduction in packaging by 2040',
        min: 40,
        max: 95,
        step: 5,
        description: 'Rate at which disposable plastic packaging is replaced by compostable or reusable alternatives.'
      },
      {
        id: 'pa2',
        name: 'Bio-polymer & Alternative Material Adoption',
        value: 30,
        unit: '% market share of bio-plastics',
        min: 10,
        max: 50,
        step: 5,
        description: 'Growth in sustainable bio-based materials (mycelium, seaweed, paper, bio-resins).'
      },
      {
        id: 'pa3',
        name: 'Reuse & Deposit System Enforcement',
        value: 65,
        unit: '% global urban coverage',
        min: 25,
        max: 90,
        step: 5,
        description: 'Implementation of mandatory deposit-return and refill infrastructure.'
      }
    ],
    metricCards: [
      {
        id: 'pm1',
        metric: 'Global Virgin Plastic Production',
        valueOrRange: '200 – 215',
        unit: 'Million Tonnes / year',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'positive',
        description: 'Achieves 50% reduction from baseline 415 Mt/yr.'
      },
      {
        id: 'pm2',
        metric: 'Annual Ocean Plastic Leakage Avoided',
        valueOrRange: '6.5 – 8.2',
        unit: 'Million Tonnes / year',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'positive',
        description: 'Significant reduction in marine debris entering coastal habitats.'
      },
      {
        id: 'pm3',
        metric: 'Annual Lifecycle CO2 Avoided',
        valueOrRange: '800 – 950',
        unit: 'Million Tonnes CO2e / year',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'positive',
        description: 'Avoided emissions from oil extraction, refining, and incineration.'
      },
      {
        id: 'pm4',
        metric: 'Human Microplastic Exposure',
        valueOrRange: '35 – 45%',
        unit: '% reduction in dietary ingestion risk',
        status: 'QUALITATIVE',
        confidence: 'MEDIUM',
        changeDirection: 'positive',
        description: 'Lower environmental microplastic accumulation in water and food supply.'
      },
      {
        id: 'pm5',
        metric: 'Bio-material & Reuse Sector Market',
        valueOrRange: '$180B – $240B',
        unit: 'USD global industry value',
        status: 'MODEL ESTIMATE',
        confidence: 'MEDIUM',
        changeDirection: 'positive',
        description: 'Economic opportunity in sustainable packaging and circular supply chains.'
      },
      {
        id: 'pm6',
        metric: 'Waste Management Cost Savings',
        valueOrRange: '$14B – $22B',
        unit: 'USD / year saved globally',
        status: 'MODEL ESTIMATE',
        confidence: 'MEDIUM',
        changeDirection: 'positive',
        description: 'Municipal savings on landfill operations and litter cleanup.'
      }
    ],
    causalChain: [
      {
        step: 1,
        title: 'Policy Mandates & Design Standards',
        description: 'Global binding treaty mandates 50% reduction in single-use plastic production.',
        certainty: 'High Likelihood',
        domain: 'Policy'
      },
      {
        step: 2,
        title: 'Petrochemical Production Cutbacks',
        description: 'Refineries scale back virgin polymer resins, shifting investments toward bio-polymers and paper packaging.',
        certainty: 'High Likelihood',
        domain: 'Industry'
      },
      {
        step: 3,
        title: 'Drastic Waste Stream Decline',
        description: 'Municipal waste volumes drop; litter and clogging of municipal drainage systems decreases dramatically.',
        certainty: 'High Likelihood',
        domain: 'Waste'
      },
      {
        step: 4,
        title: 'Marine Ecosystem Recovery',
        description: 'Ocean plastic leakage drops by ~60%, halting the growth rate of oceanic garbage patches.',
        certainty: 'Moderate Probability',
        domain: 'Oceans'
      },
      {
        step: 5,
        title: 'Microplastic Bioaccumulation Deceleration',
        description: 'Lower environmental degradation reduces microplastic particle concentrations in seafood and agricultural soil.',
        certainty: 'Conditional / Uncertain',
        domain: 'Public Health'
      }
    ],
    milestones: [
      {
        year: 2026,
        title: 'UN Plastics Treaty Enters into Force',
        event: 'Binding limits established for virgin polymer resin manufacturing.',
        whyItMatters: 'Triggers global market shift in consumer packaging design.',
        confidence: 'HIGH'
      },
      {
        year: 2031,
        title: 'Single-Use Plastics Banned in 80 Nations',
        event: 'Packaging shift reduces virgin plastic demand by 15%.',
        whyItMatters: 'Compostable bio-materials and refill stations reach mainstream scale.',
        confidence: 'HIGH'
      },
      {
        year: 2036,
        title: 'Ocean Leakage Rate Halved',
        event: 'Ocean leakage falls from 12.5 Mt/yr to under 6 Mt/yr.',
        whyItMatters: 'Coastal communities see measurable drop in beach and coral reef litter.',
        confidence: 'MEDIUM'
      },
      {
        year: 2051,
        title: 'Long-Term 50% Plastic Reduction Outcome',
        event: 'Virgin plastic production stabilized at 200 Mt/yr within a circular bio-economy.',
        whyItMatters: 'Lifecycle greenhouse gas emissions cut by nearly 1 Billion Tonnes annually.',
        confidence: 'MEDIUM'
      }
    ],
    timeSeries: [
      { year: 2026, virginPlasticMt: 415, oceanLeakageMt: 12.5, co2EmissionsMt: 1800, bioMarketShare: 2.5 },
      { year: 2031, virginPlasticMt: 360, oceanLeakageMt: 10.2, co2EmissionsMt: 1550, bioMarketShare: 7.0 },
      { year: 2036, virginPlasticMt: 305, oceanLeakageMt: 8.0, co2EmissionsMt: 1320, bioMarketShare: 13.5 },
      { year: 2041, virginPlasticMt: 260, oceanLeakageMt: 6.5, co2EmissionsMt: 1120, bioMarketShare: 21.0 },
      { year: 2046, virginPlasticMt: 225, oceanLeakageMt: 5.4, co2EmissionsMt: 970, bioMarketShare: 28.0 },
      { year: 2051, virginPlasticMt: 205, oceanLeakageMt: 4.8, co2EmissionsMt: 890, bioMarketShare: 33.0 }
    ],
    chartSeries: [
      { key: 'virginPlasticMt', label: 'Virgin Plastic Prod.', unit: 'Mt/yr', color: '#ef4444' },
      { key: 'oceanLeakageMt', label: 'Ocean Leakage', unit: 'Mt/yr', color: '#06b6d4' },
      { key: 'co2EmissionsMt', label: 'Lifecycle CO2 Emissions', unit: 'Mt CO2e', color: '#3b82f6' },
      { key: 'bioMarketShare', label: 'Bio-Material Share', unit: '%', color: '#10b981' }
    ],
    benefitsAndTradeoffs: {
      potentialBenefits: [
        {
          title: 'Ocean Life Protection',
          explanation: 'Prevents over 7 million tonnes of plastic from entering oceans annually, protecting turtles, seabirds, and whales.',
          impactLevel: 'High'
        },
        {
          title: 'Lifecycle Climate Impact',
          explanation: 'Avoids nearly 900 Mt CO2e per year from petroleum refining and incineration.',
          impactLevel: 'High'
        },
        {
          title: 'Human Health & Microplastic Reduction',
          explanation: 'Dramatically reduces chemical leaching (phthalates, PFAS) and food web microplastic accumulation.',
          impactLevel: 'High'
        },
        {
          title: 'Economic Savings for Municipalities',
          explanation: 'Reduces municipal storm drain clogging and landfill waste management operational budgets.',
          impactLevel: 'Medium'
        }
      ],
      potentialTradeoffs: [
        {
          title: 'Material Substitution Environmental Footprint',
          explanation: 'Paper and glass alternatives can require higher water or transport energy if not carefully optimized.',
          severity: 'High Risk'
        },
        {
          title: 'Petrochemical Industry Job Losses',
          explanation: 'Polymer manufacturing hubs face structural decline, requiring retraining programs for workers.',
          severity: 'Moderate Risk'
        },
        {
          title: 'Food Spoilage & Cold Chain Risks',
          explanation: 'Replacing protective plastic food film requires advanced bio-coatings to prevent food waste.',
          severity: 'Managed'
        }
      ]
    },
    simpleExplanation: {
      whatCouldHappen: 'Halving global plastic consumption by 2050 would stop over 7 million tonnes of plastic waste from dumping into oceans every year. Petrochemical emissions would drop drastically, and sustainable bio-based packaging would become the global standard.',
      keyTakeaway: 'Reducing virgin plastic production is one of the most effective ways to protect oceans and lower greenhouse gas emissions, provided alternative materials do not create unintended agricultural or water footprints.',
      biggestUncertainties: [
        'Enforcement consistency of international plastic treaties',
        'Cost parity of bio-plastics (PHA, PLA) with fossil-derived polymers',
        'Land and water footprint of expanding paper and agricultural bio-feedstocks',
        'Consumer behavior and compliance with reuse systems'
      ]
    },
    modelTransparency: {
      scenarioSummary: 'Reducing global virgin plastic consumption by 50% over a 25-year timeline.',
      baselineDescription: 'Baseline production (415 Mt/yr), ocean leakage (12.5 Mt/yr), emissions (1.8 Gt CO2e/yr).',
      keyAssumptions: [
        'Packaging single-use reduction: 80% by 2040',
        'Bio-polymer market share: 30%',
        'Reuse & deposit return system coverage: 65%'
      ],
      keyVariables: [
        'Virgin Plastic = Baseline × (1 - Reduction Trajectory)',
        'Ocean Leakage = Virgin Plastic × Regional Leakage Rate Coefficient',
        'Emissions = Virgin Plastic × 4.3 kg CO2e / kg Resin'
      ],
      causalRelationships: [
        'Virgin Resin Cut → Petrochemical Output ↓ → GHG Emissions ↓',
        'Waste Volume Cut → Unmanaged Plastic ↓ → Marine Leakage ↓'
      ],
      simulationMethod: 'Global material flow dynamic model mapping polymer synthesis, packaging consumption, recycling, landfilling, and environmental leakage.',
      estimatedResultsSummary: '50% virgin plastic reduction (205 Mt/yr), ~7.7 Mt/yr ocean leakage avoided, ~890 Mt CO2e avoided.',
      uncertaintyFactors: [
        'Global trade leakage and non-signatory nation production',
        'Technological breakthroughs in chemical recycling vs mechanical recycling',
        'Microplastic breakdown rate assumptions in marine environments'
      ]
    }
  },

  coastal_sea_level: {
    id: 'coastal_sea_level',
    createdDate: '2026-08-11',
    scenario: {
      id: 'coastal_sea_level',
      rawPrompt: 'What if a coastal city experiences 1 metre of sea-level rise?',
      title: '1 Metre Sea-Level Rise in Coastal Urban Region',
      action: 'Simulating a progressive 1.0m relative sea-level rise over 75 years on a low-lying coastal city',
      location: 'Low-Lying Coastal Megacity (e.g., South/Southeast Asia)',
      startYear: 2026,
      defaultTimeHorizon: 75,
      selectedTimeHorizon: 75,
      primaryDomain: 'Climate & Marine Hydrology',
      affectedDomains: [
        'Urban Infrastructure',
        'Groundwater & Salinization',
        'Economy & Real Estate',
        'Population & Displacement',
        'Public Health'
      ],
      summary: 'A 75-year coastal resilience scenario exploring sea-level rise, tidal flooding extent, storm surge risk, aquifer salinization, and protective coastal engineering adaptation requirements.'
    },
    baselines: [
      {
        id: 'cb1',
        metricName: 'Low-Elevation Coastal Zone Population',
        value: 1.85,
        unit: 'Million people in <2m elevation zone',
        year: 2020,
        source: 'NASA Shuttle Radar Topography Mission (SRTM) & Global Elevation Datasets',
        category: 'REFERENCE DATA'
      },
      {
        id: 'cb2',
        metricName: 'Current Mean Sea Level Trend',
        value: 3.8,
        unit: 'mm / year acceleration',
        year: 2023,
        source: 'NOAA Laboratory for Satellite Altimetry Global Sea Level Indicator',
        category: 'REFERENCE DATA'
      },
      {
        id: 'cb3',
        metricName: 'Freshwater Aquifer Salinity Line',
        value: 1.2,
        unit: 'km inland intrusion',
        year: 2023,
        source: 'Source unavailable. This parameter is not being treated as verified reference data.',
        category: 'SCENARIO ASSUMPTION'
      },
      {
        id: 'cb4',
        metricName: 'Existing Seawall / Barrier Protection Height',
        value: 0.8,
        unit: 'metres above current high tide',
        year: 2024,
        source: 'Source unavailable. This parameter is not being treated as verified reference data.',
        category: 'SCENARIO ASSUMPTION'
      }
    ],
    assumptions: [
      {
        id: 'ca1',
        name: 'Coastal Seawall Defense Expansion',
        value: 60,
        unit: '% coastline fortified',
        min: 20,
        max: 95,
        step: 5,
        description: 'Proportion of vulnerable waterfront built up with hard seawalls or storm surge barriers.'
      },
      {
        id: 'ca2',
        name: 'Groundwater Subsidence Acceleration',
        value: 8,
        unit: 'mm / year land sinking',
        min: 0,
        max: 25,
        step: 1,
        description: 'Excess relative sea level rise caused by urban groundwater extraction sinking land.'
      },
      {
        id: 'ca3',
        name: 'Managed Retreat Implementation',
        value: 40,
        unit: '% high-risk zoning relocated',
        min: 10,
        max: 80,
        step: 5,
        description: 'Planned relocation of vulnerable residential communities to higher ground.'
      }
    ],
    metricCards: [
      {
        id: 'cm1',
        metric: 'Permanently Inundated Urban Land Area',
        valueOrRange: '42 – 68',
        unit: 'sq. kilometers',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'negative',
        description: 'Land area below daily high tide level without seawall defenses.'
      },
      {
        id: 'cm2',
        metric: 'Population Exposure to Storm Surges',
        valueOrRange: '850,000 – 1.2M',
        unit: 'residents at risk',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'negative',
        description: 'People exposed to 1-in-100 year extreme flood surge events.'
      },
      {
        id: 'cm3',
        metric: 'Aquifer Saline Intrusion Distance',
        valueOrRange: '4.5 – 6.8',
        unit: 'km inland penetration',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'negative',
        description: 'Contamination of coastal drinking water wells by saltwater.'
      },
      {
        id: 'cm4',
        metric: 'Infrastructure Damage Risk',
        valueOrRange: '$18B – $28B',
        unit: 'USD cumulative asset loss',
        status: 'MODEL ESTIMATE',
        confidence: 'MEDIUM',
        changeDirection: 'negative',
        description: 'Damage to ports, roads, electrical substations, and sewage plants.'
      },
      {
        id: 'cm5',
        metric: 'Seawall & Defense Adaptation Cost',
        valueOrRange: '$8.5B – $14B',
        unit: 'USD construction & maintenance',
        status: 'SCENARIO ASSUMPTION',
        confidence: 'HIGH',
        changeDirection: 'neutral',
        description: 'Investment required for dykes, surge gates, and drainage pumps.'
      },
      {
        id: 'cm6',
        metric: 'Agricultural Land Salinization',
        valueOrRange: '12,000 – 18,000',
        unit: 'hectares degraded',
        status: 'MODEL ESTIMATE',
        confidence: 'MEDIUM',
        changeDirection: 'negative',
        description: 'Loss of coastal paddy and vegetable cultivation due to soil salinity.'
      }
    ],
    causalChain: [
      {
        step: 1,
        title: 'Sea Level & Storm Surge Rise',
        description: 'Global thermal expansion and ice loss elevate baseline high tide by 1.0m.',
        certainty: 'High Likelihood',
        domain: 'Climate'
      },
      {
        step: 2,
        title: 'Frequent Tidal Flooding',
        description: 'Monthly high-tide "sunny day" flooding inundates low-lying coastal roads and drainage outlets.',
        certainty: 'High Likelihood',
        domain: 'Urban Infrastructure'
      },
      {
        step: 3,
        title: 'Saltwater Intrusion in Aquifers',
        description: 'Seawater pressure pushes inland, contaminating underground drinking water reserves and coastal soil.',
        certainty: 'High Likelihood',
        domain: 'Water & Agriculture'
      },
      {
        step: 4,
        title: 'Port & Transportation Disruption',
        description: 'Harbors, coastal rail lines, and airports require constant pumping or elevated rebuilds.',
        certainty: 'Moderate Probability',
        domain: 'Economy'
      },
      {
        step: 5,
        title: 'Managed Relocation & Social Displacement',
        description: 'Vulnerable coastal neighborhoods transition away from high-risk flood zones.',
        certainty: 'Conditional / Uncertain',
        domain: 'Human Impact'
      }
    ],
    milestones: [
      {
        year: 2026,
        title: 'Coastal Monitoring & Risk Mapping',
        event: 'Elevation mapping establishes high-precision flood risk zones.',
        whyItMatters: 'Essential for zoning laws and defense planning.',
        confidence: 'HIGH'
      },
      {
        year: 2036,
        title: '+0.2m Sea Level Rise Reached',
        event: 'King tides begin overtopping existing low seawalls during storms.',
        whyItMatters: 'Storm drain backflows require municipal check-valves and pump upgrades.',
        confidence: 'HIGH'
      },
      {
        year: 2051,
        title: '+0.5m Sea Level Rise & Barrier Defense',
        event: 'Major coastal storm surge gates commissioned to protect port and downtown.',
        whyItMatters: 'Groundwater wells within 3 km of shoreline show high salinity levels.',
        confidence: 'MEDIUM'
      },
      {
        year: 2076,
        title: '+0.8m Sea Level Rise & Managed Retreat',
        event: 'Relocation of low-lying informal settlements to inland elevation quarters.',
        whyItMatters: 'Substantial structural adaptation of urban waterfront completed.',
        confidence: 'MEDIUM'
      },
      {
        year: 2101,
        title: 'Long-Term +1.0m Coastal Scenario Outcome',
        event: 'City operates behind a combination of massive sea barriers and floating urban districts.',
        whyItMatters: 'Permanently redefines coastal city geography and maritime economy.',
        confidence: 'LOW'
      }
    ],
    timeSeries: [
      { year: 2026, seaLevelRiseCm: 0, floodedAreaKm2: 2, exposedPopulation: 120, aquiferSalinityKm: 1.2, adaptationCostB: 0 },
      { year: 2036, seaLevelRiseCm: 18, floodedAreaKm2: 12, exposedPopulation: 340, aquiferSalinityKm: 2.1, adaptationCostB: 1.8 },
      { year: 2051, seaLevelRiseCm: 42, floodedAreaKm2: 28, exposedPopulation: 610, aquiferSalinityKm: 3.5, adaptationCostB: 4.5 },
      { year: 2076, seaLevelRiseCm: 78, floodedAreaKm2: 48, exposedPopulation: 880, aquiferSalinityKm: 5.2, adaptationCostB: 8.2 },
      { year: 2101, seaLevelRiseCm: 100, floodedAreaKm2: 58, exposedPopulation: 1050, aquiferSalinityKm: 6.0, adaptationCostB: 11.2 }
    ],
    chartSeries: [
      { key: 'seaLevelRiseCm', label: 'Sea Level Rise', unit: 'cm', color: '#06b6d4' },
      { key: 'floodedAreaKm2', label: 'Inundated Area', unit: 'km²', color: '#ef4444' },
      { key: 'exposedPopulation', label: 'Exposed People', unit: 'Thousands', color: '#f59e0b' },
      { key: 'aquiferSalinityKm', label: 'Salinity Intrusion', unit: 'km inland', color: '#8b5cf6' }
    ],
    benefitsAndTradeoffs: {
      potentialBenefits: [
        {
          title: 'Modernized Resilient Infrastructure',
          explanation: 'Forces long-overdue upgrades to storm drainage, sewage treatment, and flood barriers.',
          impactLevel: 'Medium'
        },
        {
          title: 'Growth of Floating Architecture & Coastal Engineering',
          explanation: 'Pioneers green coastal engineering, mangrove wetlands restoration, and amphibeous housing.',
          impactLevel: 'Moderate'
        }
      ],
      potentialTradeoffs: [
        {
          title: 'Permanent Loss of Low-Lying Coastal Land',
          explanation: 'Up to 58 sq km of coastal urban land becomes permanently inundated by high tides.',
          severity: 'High Risk'
        },
        {
          title: 'Drinking Water Aquifer Contamination',
          explanation: 'Saltwater penetrates 6 km inland, ruining coastal agricultural soils and groundwater wells.',
          severity: 'High Risk'
        },
        {
          title: 'Enormous Financial Adaptation Burden',
          explanation: 'Requires $10B+ in civil engineering defenses and causes trillions in real estate devaluation.',
          severity: 'High Risk'
        },
        {
          title: 'Human Displacement & Social Equity Risks',
          explanation: 'Poorer coastal residents face forced displacement with fewer financial resources to relocate.',
          severity: 'High Risk'
        }
      ]
    },
    simpleExplanation: {
      whatCouldHappen: 'A 1 metre rise in sea level would flood over 50 square kilometers of low-lying coastal land and threaten over a million residents with extreme storm surge floods. Saltwater would seep miles inland, ruining coastal drinking water wells.',
      keyTakeaway: 'Sea-level rise presents an existential civil engineering and social challenge for coastal cities, requiring a combination of massive sea barriers, mangrove wetland buffers, and planned retreat.',
      biggestUncertainties: [
        'Rate of polar ice sheet melting in Greenland and Antarctica',
        'Local land subsidence (groundwater extraction accelerating land sinking)',
        'Frequency and intensity of severe tropical cyclones',
        'Municipal financial capacity to construct billion-dollar sea defense barriers'
      ]
    },
    modelTransparency: {
      scenarioSummary: 'Simulating a 1.0m sea-level rise on a coastal urban region over a 75-year horizon.',
      baselineDescription: 'Baseline population in risk zone (1.85M), elevation profile (<2m), current rise rate (3.8mm/yr).',
      keyAssumptions: [
        'Seawall defense coverage: 60%',
        'Land subsidence rate: 8 mm/yr',
        'Managed relocation rate: 40%'
      ],
      keyVariables: [
        'Total Relative Sea Level = Global Thermal Rise + Local Subsidence Rate',
        'Inundated Area = Area where Elevation ≤ Relative Sea Level (minus protected seawall zones)',
        'Salinity Intrusion = Hydrogeological head pressure function'
      ],
      causalRelationships: [
        'Sea Rise ↑ → Coastal Inundation ↑ → Drainage Clogging ↑ → Flood Risk ↑',
        'Sea Head Pressure ↑ → Freshwater Aquifer Displacement → Drinking Water Salinization ↑'
      ],
      simulationMethod: 'Digital elevation model (DEM) bathtub flood risk algorithm coupled with coastal hydrogeological head pressure formulas.',
      estimatedResultsSummary: '~58 km² inundated, ~1.05M people exposed, $11.2B adaptation cost, 6.0 km aquifer salinization.',
      uncertaintyFactors: [
        'Non-linear Antarctic ice sheet tipping points',
        'Storm surge wind speeds and tide timing alignment',
        'Long-term real estate capital movements and insurance availability'
      ]
    }
  },

  tokyo_transit: {
    id: 'tokyo_transit',
    createdDate: '2026-08-17',
    scenario: {
      id: 'tokyo_transit',
      rawPrompt: 'What if Tokyo shifts 80% of passenger transit to electric buses and trains over 25 years?',
      title: 'Tokyo 80% Electric Passenger Transit Shift',
      action: 'Electrifying 80% of municipal/private bus fleets and powering urban rail networks with zero-emission electricity',
      location: 'Tokyo Metropolitan Area, Japan',
      startYear: 2026,
      targetYear: 2051,
      defaultTimeHorizon: 25,
      selectedTimeHorizon: 25,
      primaryDomain: 'Urban Mobility & Transportation',
      affectedDomains: [
        'Air Quality & Public Health',
        'Electric Grid & Power Load',
        'Petroleum Import Disruption',
        'Transport Decarbonization',
        'Municipal Fleet Operations'
      ],
      summary: 'A 25-year metropolitan transit electrification scenario exploring fleet transition timelines, depot fast-charging infrastructure, grid load management, air quality changes, and transport lifecycle emissions across the Tokyo Metropolitan Area.'
    },
    baselines: [
      {
        id: 'tb1',
        metricName: 'Tokyo Rail Traction Electrification Rate',
        value: 96.5,
        unit: '% electrified track-km',
        year: 2023,
        source: 'East Japan Railway Company (JR East) & Tokyo Metro Sustainability Reports (2023)',
        category: 'REFERENCE DATA'
      },
      {
        id: 'tb2',
        metricName: 'Transit Route Bus Fleet Electrification',
        value: 4.2,
        unit: '% zero-emission buses',
        year: 2024,
        source: 'Tokyo Metropolitan Government (TMG) Bureau of Transportation (2024)',
        category: 'REFERENCE DATA'
      },
      {
        id: 'tb3',
        metricName: 'Tokyo Metropolitan Road Transport CO2 Emissions',
        value: 12.8,
        unit: 'Million Tonnes CO2 / year',
        year: 2023,
        source: 'Tokyo Metropolitan Government Environmental White Paper (2023)',
        category: 'REFERENCE DATA'
      },
      {
        id: 'tb4',
        metricName: 'Transit Fleet Annual Diesel Consumption',
        value: 880,
        unit: 'Million Litres / year',
        year: 2023,
        source: 'Ministry of Land, Infrastructure, Transport and Tourism (MLIT) Transport Statistics (2023)',
        category: 'REFERENCE DATA'
      }
    ],
    assumptions: [
      {
        id: 'ta1',
        name: 'Bus Fleet Electrification Target',
        value: 80,
        unit: '% of fleet zero-emission by 2051',
        min: 40,
        max: 100,
        step: 5,
        description: 'Percentage of municipal and private bus fleets converted to battery electric (BEV) or fuel cell (FCEV).'
      },
      {
        id: 'ta2',
        name: 'Rail Grid Clean Power Supply Share',
        value: 85,
        unit: '% zero-carbon traction power',
        min: 50,
        max: 100,
        step: 5,
        description: 'Share of heavy rail and subway traction electricity sourced directly from dedicated solar, offshore wind, and nuclear PPAs.'
      },
      {
        id: 'ta3',
        name: 'Depot High-Power Fast Charging Coverage',
        value: 75,
        unit: '% depot terminal coverage',
        min: 30,
        max: 100,
        step: 5,
        description: 'Implementation of high-power pantograph and overnight smart charging systems across bus depots.'
      }
    ],
    metricCards: [
      {
        id: 'tm1',
        metric: 'Electric Passenger Transit Mode Share',
        valueOrRange: '78 – 82%',
        unit: '% of transit passenger-km',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'positive',
        description: 'Achieves the 80% zero-emission passenger transit target across rail and municipal bus corridors by 2051.'
      },
      {
        id: 'tm2',
        metric: 'Annual Direct Transport CO2 Avoided',
        valueOrRange: '3.1 – 3.8',
        unit: 'Million Tonnes CO2e / year',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'positive',
        description: 'Lifecycle emissions reduction from displaced diesel bus combustion and decarbonized rail traction.'
      },
      {
        id: 'tm3',
        metric: 'Urban Roadside PM2.5 / NOx Reduction',
        valueOrRange: '42 – 52%',
        unit: '% concentration drop along corridors',
        status: 'MODEL ESTIMATE',
        confidence: 'MEDIUM',
        changeDirection: 'positive',
        description: 'Direct health benefit from eliminating diesel exhaust along dense high-frequency transit avenues.'
      },
      {
        id: 'tm4',
        metric: 'Additional Transit Grid Electricity Demand',
        valueOrRange: '2.4 – 3.2',
        unit: 'TWh / year',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'neutral',
        description: 'Additional power demand from charging ~12,000 electric buses and supporting high-frequency electrified rail.'
      },
      {
        id: 'tm5',
        metric: 'Annual Diesel Fuel Displaced',
        valueOrRange: '680 – 740',
        unit: 'Million Litres / year saved',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'positive',
        description: 'Direct reduction in imported petroleum reliance for the metropolitan transit network.'
      },
      {
        id: 'tm6',
        metric: 'Fleet Modernization & Depot Capital Investment',
        valueOrRange: '¥480B – ¥650B',
        unit: 'JPY (~$3.2B – $4.3B USD equivalent)',
        status: 'MODEL ESTIMATE',
        confidence: 'MEDIUM',
        changeDirection: 'neutral',
        description: 'Estimated cumulative capital investment for bus procurement, substation upgrades, and depot smart chargers.'
      }
    ],
    causalChain: [
      {
        step: 1,
        title: 'Municipal Fleet Procurement & Clean Power PPAs',
        description: 'TMG and private operators mandate zero-emission bus purchases and secure long-term renewable power contracts.',
        certainty: 'UNCERTAINTY: LOW',
        domain: 'Policy'
      },
      {
        step: 2,
        title: 'Depot Fast-Charging & Substation Grid Upgrades',
        description: 'Central bus terminals install high-voltage connections and smart overnight charging algorithms to avoid peak grid tariffs.',
        certainty: 'UNCERTAINTY: LOW',
        domain: 'Energy'
      },
      {
        step: 3,
        title: 'Tailpipe Diesel Combustion Phased Out',
        description: 'Replacement of diesel engines eliminates direct tailpipe particulate matter (PM2.5) and nitrogen oxides (NOx).',
        certainty: 'UNCERTAINTY: LOW',
        domain: 'Mobility'
      },
      {
        step: 4,
        title: 'Roadside Air Quality & Cardiovascular Health Gain',
        description: 'Respiratory hospital admissions and roadside particulate exposure decline measurably along major transit arteries.',
        certainty: 'UNCERTAINTY: MODERATE',
        domain: 'Public Health'
      },
      {
        step: 5,
        title: 'Vehicle-to-Grid (V2G) Emergency Resilience',
        description: 'Bi-directional bus batteries serve as decentralized emergency backup power during seismic grid outages.',
        certainty: 'UNCERTAINTY: HIGH',
        domain: 'Resilience'
      }
    ],
    milestones: [
      {
        year: 2026,
        title: 'TMG Zero-Emission Bus Mandate Enacted',
        event: 'All new public bus procurements restricted to battery-electric or hydrogen fuel-cell models.',
        whyItMatters: 'Signals immediate capital reallocation for Japanese automotive suppliers and bus operators.',
        confidence: 'HIGH'
      },
      {
        year: 2031,
        title: '30% Fleet Transition & Fast-Charging Depot Hubs',
        event: 'Over 4,000 electric buses deployed; major terminal fast-charging corridors fully operational.',
        whyItMatters: 'Demonstrates cold-weather route reliability and proves depot peak load management.',
        confidence: 'HIGH'
      },
      {
        year: 2041,
        title: '60% Fleet Conversion & Smart V2G Grid Integration',
        event: 'Bi-directional charging enables bus depots to supply stabilizing power during Tokyo summer evening peaks.',
        whyItMatters: 'Transitions transit fleet from electricity consumer into active grid balancing asset.',
        confidence: 'MEDIUM'
      },
      {
        year: 2051,
        title: 'Mature 80% Electric Transit Shift Achieved',
        event: '80% of transit passenger-km operated with zero direct emissions across rail and bus networks.',
        whyItMatters: 'Eliminates ~3.4 Mt CO2e and >700 million litres of annual diesel consumption permanently.',
        confidence: 'MEDIUM'
      }
    ],
    timeSeries: [
      { year: 2026, electricTransitShare: 62.0, co2AvoidedMt: 0.2, dieselDisplacedML: 35, gridDemandTWh: 0.3 },
      { year: 2031, electricTransitShare: 67.5, co2AvoidedMt: 0.9, dieselDisplacedML: 180, gridDemandTWh: 0.9 },
      { year: 2036, electricTransitShare: 72.0, co2AvoidedMt: 1.7, dieselDisplacedML: 340, gridDemandTWh: 1.6 },
      { year: 2041, electricTransitShare: 75.5, co2AvoidedMt: 2.4, dieselDisplacedML: 490, gridDemandTWh: 2.1 },
      { year: 2046, electricTransitShare: 78.0, co2AvoidedMt: 3.0, dieselDisplacedML: 620, gridDemandTWh: 2.6 },
      { year: 2051, electricTransitShare: 80.5, co2AvoidedMt: 3.4, dieselDisplacedML: 710, gridDemandTWh: 2.9 }
    ],
    chartSeries: [
      { key: 'electricTransitShare', label: 'Electric Transit Share', unit: '%', color: '#10b981' },
      { key: 'co2AvoidedMt', label: 'Annual CO2 Avoided', unit: 'Mt CO2e/yr', color: '#06b6d4' },
      { key: 'dieselDisplacedML', label: 'Diesel Displaced', unit: 'Million L/yr', color: '#3b82f6' },
      { key: 'gridDemandTWh', label: 'Transit Grid Demand', unit: 'TWh/yr', color: '#f59e0b' }
    ],
    benefitsAndTradeoffs: {
      potentialBenefits: [
        {
          title: 'Urban Air Quality & Respiratory Health',
          explanation: 'Eliminates roadside diesel PM2.5 and NOx emissions, lowering pediatric asthma and cardiovascular risks in dense wards.',
          impactLevel: 'High'
        },
        {
          title: 'Direct Transport Decarbonization',
          explanation: 'Avoids ~3.4 Million Tonnes CO2e annually as heavy rail and bus lines run on zero-emission traction power.',
          impactLevel: 'High'
        },
        {
          title: 'Acoustic Noise Reduction',
          explanation: 'Near-silent electric powertrains substantially reduce urban street noise along heavily trafficked residential corridors.',
          impactLevel: 'Medium'
        },
        {
          title: 'Energy Security & Import Independence',
          explanation: 'Displaces over 700 million litres of imported diesel annually with domestic electricity generation.',
          impactLevel: 'High'
        }
      ],
      potentialTradeoffs: [
        {
          title: 'Depot Peak Grid Load & Transformer Congestion',
          explanation: 'Simultaneous charging of hundreds of buses in dense urban depots requires dedicated substation capacity upgrades.',
          severity: 'High Risk'
        },
        {
          title: 'Battery Supply Chain & Winter Energy Penalty',
          explanation: 'Cabin heating during cold winter mornings reduces single-charge operating range by 20–30%, requiring schedule adjustments.',
          severity: 'Moderate Risk'
        },
        {
          title: 'Heavy Upfront Capital Outlay for Private Operators',
          explanation: 'Electric buses carry a 1.8x–2.2x price premium over diesel models, requiring public co-financing subsidies.',
          severity: 'Managed'
        }
      ]
    },
    simpleExplanation: {
      whatCouldHappen: 'Over 25 years, shifting 80% of Tokyo passenger transit to electric buses and clean-powered trains would replace more than 700 million litres of imported diesel every year, cut 3.4 million tonnes of CO2 emissions annually, and cut roadside smog by roughly half across metropolitan avenues.',
      keyTakeaway: 'Tokyo already possesses world-class electrified passenger rail; completing the transition requires electrifying urban bus routes and ensuring the regional electrical grid is powered by clean energy.',
      biggestUncertainties: [
        'Speed of clean renewable and nuclear power expansion to supply traction electricity',
        'Availability of physical urban land for high-power depot charging substations',
        'Long-term battery degradation and winter heating range loss in real-world duty cycles',
        'Financial solvency and subsidy support for small private suburban bus operators'
      ]
    },
    modelTransparency: {
      scenarioSummary: 'Transitioning 80% of passenger transit to zero-emission electric buses and trains across the Tokyo Metropolitan Area over a 25-year horizon (2026–2051).',
      baselineDescription: 'Calibrated from JR East & Tokyo Metro rail electrification statistics (96.5%), TMG bus fleet registries (4.2% EV), and MLIT diesel consumption records (880M L/yr).',
      keyAssumptions: [
        'Bus fleet electrification target: 80%',
        'Rail traction zero-carbon power supply: 85%',
        'Depot fast-charging coverage: 75%'
      ],
      keyVariables: [
        'Electric Passenger Transit Share (%)',
        'Direct Transport CO2 Avoided (Mt/yr)',
        'Diesel Fuel Displaced (Million Litres/yr)',
        'Transit Electricity Demand (TWh/yr)'
      ],
      causalRelationships: [
        'Bus Electrification → Diesel Displacement → Roadside PM2.5/NOx ↓',
        'Clean Traction Power + Fleet Conversion → Direct Transport CO2 Avoided ↑'
      ],
      simulationMethod: 'Fleet turnover dynamic cohort model accounting for annual vehicle retirements, depot charging load profiles, and grid emission factors.',
      estimatedResultsSummary: '80% electric transit mode share achieved; ~3.4 Mt CO2e avoided/yr; ~710M L diesel displaced/yr; ~2.9 TWh/yr additional electricity load.',
      uncertaintyFactors: [
        'Pace of Japanese national grid decarbonization',
        'Lithium-ion vs solid-state battery cost evolution',
        'Peak electricity pricing tariffs during afternoon transit peaks'
      ]
    }
  },

  sundarbans_mangroves: {
    id: 'sundarbans_mangroves',
    createdDate: '2026-08-17',
    scenario: {
      id: 'sundarbans_mangroves',
      rawPrompt: 'What if we restore 500,000 hectares of mangrove forests in the Sundarbans over 50 years?',
      title: 'Sundarbans 500,000 Hectare Mangrove Restoration',
      action: 'Restoring 500,000 hectares of intertidal mangrove wetland ecosystems across the Sundarbans biosphere',
      location: 'Sundarbans Biosphere (India & Bangladesh)',
      startYear: 2026,
      targetYear: 2076,
      defaultTimeHorizon: 50,
      selectedTimeHorizon: 50,
      primaryDomain: 'Forestry & Coastal Ecology',
      affectedDomains: [
        'Blue Carbon Sequestration',
        'Storm Surge & Cyclone Defense',
        'Coastal Erosion Mitigation',
        'Estuarine Biodiversity & Fisheries',
        'Saline Intrusion Buffering'
      ],
      summary: 'A 50-year coastal wetland restoration scenario analyzing Rhizophora and Avicennia mangrove afforestation, blue carbon soil accretion, tidal storm surge attenuation, saline intrusion buffering, and biodiversity conservation in the Sundarbans biosphere.'
    },
    baselines: [
      {
        id: 'sb1',
        metricName: 'Existing Sundarbans Mangrove Forest Area',
        value: 1000000,
        unit: 'Hectares (~10,000 km²)',
        year: 2022,
        source: 'Forest Survey of India & Bangladesh Forest Department (2022)',
        category: 'REFERENCE DATA'
      },
      {
        id: 'sb2',
        metricName: 'Mangrove Blue Carbon Sequestration Rate',
        value: 14.5,
        unit: 'tonnes CO2e / hectare / year',
        year: 2011,
        source: 'IPCC Wetlands Supplement & Donato et al. (Nature Geoscience, 2011)',
        category: 'REFERENCE DATA'
      },
      {
        id: 'sb3',
        metricName: 'Average Intertidal Sapling Mortality Rate',
        value: 30,
        unit: '% seedling loss to tidal wash and salinity',
        year: 2024,
        source: 'Source unavailable. This parameter is not being treated as verified reference data.',
        category: 'SCENARIO ASSUMPTION'
      },
      {
        id: 'sb4',
        metricName: 'Baseline Cyclone Storm Surge Wave Height',
        value: 4.5,
        unit: 'metres (Category 4-5 Bay of Bengal storm)',
        year: 2020,
        source: 'India Meteorological Department (IMD) & Bangladesh Meteorological Department Cyclone Records',
        category: 'REFERENCE DATA'
      }
    ],
    assumptions: [
      {
        id: 'sa1',
        name: 'Annual Mangrove Planting Rate',
        value: 10000,
        unit: 'hectares / year',
        min: 2500,
        max: 20000,
        step: 2500,
        description: 'Pace of active mudflat planting and assisted natural regeneration (10,000 ha/yr × 50 yrs = 500,000 total planted hectares).'
      },
      {
        id: 'sa2',
        name: 'Propagule & Sapling Survival Rate',
        value: 70,
        unit: '% mature survival',
        min: 40,
        max: 90,
        step: 5,
        description: 'Percentage of planted mangrove seedlings that survive intense tidal scouring to establish mature root systems (70% on 500,000 ha = 350,000 net surviving hectares).'
      },
      {
        id: 'sa3',
        name: 'Soil Carbon Accretion Enhancement',
        value: 1.2,
        unit: '% annual organic sediment trapping',
        min: 0.5,
        max: 2.5,
        step: 0.1,
        description: 'Rate at which complex stilt-root networks capture suspended tidal sediments to build long-term sub-surface blue carbon.'
      }
    ],
    metricCards: [
      {
        id: 'sm1',
        metric: 'Net Surviving Mature Mangrove Area',
        valueOrRange: '330,000 – 370,000',
        unit: 'Hectares (~350,000 ha modeled)',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'positive',
        description: 'Estimated surviving established mangrove forest at 70% modeled survival out of 500,000 total planted hectares.'
      },
      {
        id: 'sm2',
        metric: 'Annual Blue Carbon Sequestration (Mature)',
        valueOrRange: '4.8 – 5.5',
        unit: 'Million Tonnes CO2e / year',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'positive',
        description: 'Annual carbon sequestration achieved across 350,000 mature hectares into biomass and deep anoxic peat soils.'
      },
      {
        id: 'sm3',
        metric: 'Cumulative 50-Year Carbon Sequestered',
        valueOrRange: '120 – 145',
        unit: 'Million Tonnes CO2e',
        status: 'MODEL ESTIMATE',
        confidence: 'MEDIUM',
        changeDirection: 'positive',
        description: 'Total cumulative carbon dioxide permanently locked into mangrove soils and above-ground biomass over 50 years.'
      },
      {
        id: 'sm4',
        metric: 'Storm Surge Wave Energy Reduction',
        valueOrRange: '50 – 65%',
        unit: '% wave height attenuation',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'positive',
        description: 'Dampening of destructive cyclone storm surge wave heights before reaching inhabited inland embankments.'
      },
      {
        id: 'sm5',
        metric: 'Coastal Land Loss Avoided (Erosion Buffer)',
        valueOrRange: '18,000 – 25,000',
        unit: 'Hectares of shoreline preserved',
        status: 'MODEL ESTIMATE',
        confidence: 'MEDIUM',
        changeDirection: 'positive',
        description: 'Stabilization of intertidal mudflats and riverbanks against severe tidal scouring and monsoon erosion.'
      },
      {
        id: 'sm6',
        metric: 'Estuarine Fishery Nursery Biomass Yield',
        valueOrRange: '+60 – 85%',
        unit: '% increase in juvenile fish/crab stocks',
        status: 'QUALITATIVE',
        confidence: 'MEDIUM',
        changeDirection: 'positive',
        description: 'Expansion of root shelter for juvenile hilsa fish, mud crabs, and tiger prawns supporting coastal livelihoods.'
      }
    ],
    causalChain: [
      {
        step: 1,
        title: 'Hydrological Reconnection & Propagule Planting',
        description: 'Excavation of silted tidal channels and targeted planting of native Rhizophora, Avicennia, and Ceriops propagules.',
        certainty: 'UNCERTAINTY: LOW',
        domain: 'Restoration'
      },
      {
        step: 2,
        title: 'Dense Stilt-Root & Pneumatophore Establishment',
        description: 'Surviving trees form interconnected root matrices that slow tidal water velocities and trap suspended organic silt.',
        certainty: 'UNCERTAINTY: LOW',
        domain: 'Ecology'
      },
      {
        step: 3,
        title: 'Tidal Storm Surge Wave Attenuation',
        description: 'Friction across dense mangrove belts dissipates 50–65% of cyclone wave energy, protecting vulnerable earthen embankments.',
        certainty: 'UNCERTAINTY: LOW',
        domain: 'Disaster Risk'
      },
      {
        step: 4,
        title: 'Deep Sub-Surface Blue Carbon Storage',
        description: 'Waterlogged anoxic sediments prevent decomposition, locking carbon in coastal mudflats for centuries.',
        certainty: 'UNCERTAINTY: LOW',
        domain: 'Carbon'
      },
      {
        step: 5,
        title: 'Apex Predator & Marine Nursery Trophic Recovery',
        description: 'Expanded canopy and root complexity expand critical habitat for Royal Bengal Tigers, saltwater crocodiles, and estuarine fisheries.',
        certainty: 'UNCERTAINTY: MODERATE',
        domain: 'Biodiversity'
      }
    ],
    milestones: [
      {
        year: 2026,
        title: 'Joint Bilateral Sundarbans Restoration Protocol',
        event: 'India and Bangladesh establish joint conservation framework for 500,000 hectare intertidal restoration initiative.',
        whyItMatters: 'Enables unified ecological mapping and cross-border nursery seed-bank distribution.',
        confidence: 'HIGH'
      },
      {
        year: 2036,
        title: '100,000 Surviving Hectares & Measured Wave Dampening',
        event: 'First mature restoration belts demonstrate over 40% storm wave height reduction during monsoon storms.',
        whyItMatters: 'Proves coastal protection value to local village panchayats and water resources departments.',
        confidence: 'HIGH'
      },
      {
        year: 2056,
        title: '250,000 Surviving Hectares & Blue Carbon Certification',
        event: 'Blue carbon credits generate verified revenue streams to support coastal community co-management.',
        whyItMatters: 'Secures self-sustaining financial incentives for permanent mangrove protection.',
        confidence: 'MEDIUM'
      },
      {
        year: 2076,
        title: 'Mature 350,000 Net Hectares Biosphere Bastion',
        event: '350,000 hectares of mature forest actively sequester ~5.1 Mt CO2e/year while shielding 4.5M coastal residents.',
        whyItMatters: 'Creates the largest contiguous restored climate-resilient wetland biome on Earth.',
        confidence: 'MEDIUM'
      }
    ],
    timeSeries: [
      { year: 2026, survivingHectares: 0, annualCarbonMt: 0.0, cumulativeCarbonMt: 0.0, waveAttenuationPct: 5.0 },
      { year: 2036, survivingHectares: 70000, annualCarbonMt: 0.9, cumulativeCarbonMt: 4.8, waveAttenuationPct: 22.0 },
      { year: 2046, survivingHectares: 140000, annualCarbonMt: 1.9, cumulativeCarbonMt: 18.5, waveAttenuationPct: 38.0 },
      { year: 2056, survivingHectares: 210000, annualCarbonMt: 3.0, cumulativeCarbonMt: 42.0, waveAttenuationPct: 49.0 },
      { year: 2066, survivingHectares: 280000, annualCarbonMt: 4.0, cumulativeCarbonMt: 76.5, waveAttenuationPct: 57.0 },
      { year: 2076, survivingHectares: 350000, annualCarbonMt: 5.1, cumulativeCarbonMt: 122.0, waveAttenuationPct: 62.0 }
    ],
    chartSeries: [
      { key: 'survivingHectares', label: 'Surviving Mature Area', unit: 'Hectares', color: '#10b981' },
      { key: 'annualCarbonMt', label: 'Annual Blue Carbon', unit: 'Mt CO2e/yr', color: '#06b6d4' },
      { key: 'cumulativeCarbonMt', label: 'Cumulative Carbon', unit: 'Mt CO2e', color: '#3b82f6' },
      { key: 'waveAttenuationPct', label: 'Wave Dampening', unit: '% reduction', color: '#8b5cf6' }
    ],
    benefitsAndTradeoffs: {
      potentialBenefits: [
        {
          title: 'Extreme Storm Surge & Cyclone Shield',
          explanation: 'Reduces destructive wave heights by 50–65%, preventing catastrophic embankment breaches during severe cyclones.',
          impactLevel: 'High'
        },
        {
          title: 'High-Density Long-Term Blue Carbon Storage',
          explanation: 'Permanently locks over 120 million tonnes of CO2e into deep waterlogged peat soils over 50 years.',
          impactLevel: 'High'
        },
        {
          title: 'Estuarine Fishery & Livelihood Revival',
          explanation: 'Restores vital nursery grounds for mud crabs, tiger prawns, and fish species sustaining coastal fishing communities.',
          impactLevel: 'High'
        },
        {
          title: 'Endangered Wildlife Habitat Security',
          explanation: 'Expands core contiguous territory for Royal Bengal Tigers, fishing cats, and river terrapins.',
          impactLevel: 'High'
        }
      ],
      potentialTradeoffs: [
        {
          title: 'Zoning Restrictions on Commercial Brackish Aquaculture',
          explanation: 'Restoration requires converting unpermitted shrimp farms back to natural intertidal mudflats, causing localized economic friction.',
          severity: 'High Risk'
        },
        {
          title: 'High Initial Sapling Mortality in Hypersaline Zones',
          explanation: 'Decreased upstream freshwater flows from the Ganges increase soil salinity, causing elevated early seedling loss.',
          severity: 'Moderate Risk'
        },
        {
          title: 'Long-Term Sea-Level Rise Submergence Risk',
          explanation: 'If global sea-level rise exceeds sediment accretion rates, seaward mangrove fringes risk permanent drowning.',
          severity: 'Managed'
        }
      ]
    },
    simpleExplanation: {
      whatCouldHappen: 'Over 50 years, restoring 500,000 hectares of mangrove forests in the Sundarbans (with an estimated 350,000 surviving mature hectares at a 70% survival rate) would lock away over 120 million tonnes of carbon dioxide, cut cyclone storm wave heights in half, and provide critical protection for millions of coastal residents.',
      keyTakeaway: 'Mangroves are exceptional natural infrastructure—they capture carbon at rates up to 5x higher than terrestrial forests while acting as a living bio-shield against Bay of Bengal cyclones.',
      biggestUncertainties: [
        'Upstream freshwater river flows needed to counteract rising estuary salinity',
        'Frequency of catastrophic cyclones destroying young saplings before root maturation',
        'Rate of regional sea-level rise versus vertical mudflat sediment accretion',
        'Socio-economic integration and alternative livelihoods for local shrimp farmers'
      ]
    },
    modelTransparency: {
      scenarioSummary: 'Restoring 500,000 hectares of intertidal mangrove forests in the Sundarbans biosphere over a 50-year horizon (2026–2076).',
      baselineDescription: 'Calibrated from Forest Survey of India & Bangladesh Forest Department data (1M ha existing), IPCC Wetlands Blue Carbon rates (14.5 t CO2e/ha/yr), and IMD cyclone records.',
      keyAssumptions: [
        'Annual planting rate: 10,000 ha/yr (500,000 ha total planted)',
        'Sapling survival rate: 70% (350,000 net surviving mature ha)',
        'Sediment accretion enhancement: 1.2%/yr'
      ],
      keyVariables: [
        'Surviving Mature Mangrove Area (Hectares)',
        'Annual Blue Carbon Sequestration (Mt CO2e/yr)',
        'Cumulative Carbon Stored (Mt CO2e)',
        'Storm Surge Wave Energy Reduction (%)'
      ],
      causalRelationships: [
        'Planted Hectares × Survival Rate → Surviving Mature Forest Area',
        'Surviving Mature Area × Blue Carbon Rate (14.5 t CO2e/ha/yr) → Annual Sequestration',
        'Root Density + Forest Width → Wave Attenuation Coefficient'
      ],
      simulationMethod: 'Cohort-based coastal blue carbon accretion model combined with SWAN shallow-water wave dissipation mechanics.',
      estimatedResultsSummary: '350,000 net surviving mature hectares; ~5.1 Mt CO2e/yr mature sequestration; ~122 Mt cumulative CO2e stored; ~62% wave dampening.',
      uncertaintyFactors: [
        'Regional upstream barrage water discharge variations',
        'Tipping points in sediment accretion under accelerated sea-level rise',
        'Ecosystem resilience against extreme Category 5 cyclone strikes'
      ]
    }
  },

  eu_carbon_tax: {
    id: 'eu_carbon_tax',
    createdDate: '2026-08-17',
    scenario: {
      id: 'eu_carbon_tax',
      rawPrompt: 'What if the European Union institutes an economy-wide carbon tax of $100 per ton over 30 years?',
      title: 'European Union $100/Ton Economy-Wide Carbon Tax',
      action: 'Enacting a uniform $100/tonne CO2e carbon tax across all economic sectors with revenue recycling and border adjustments',
      location: 'European Union (EU-27)',
      startYear: 2026,
      targetYear: 2056,
      defaultTimeHorizon: 30,
      selectedTimeHorizon: 30,
      primaryDomain: 'Carbon Pricing & Energy Economy',
      affectedDomains: [
        'Industrial Decarbonization',
        'Energy Prices & Inflation',
        'Clean Tech Investment',
        'Household Dividends & Equity',
        'Trade & CBAM Competitiveness'
      ],
      summary: 'A 30-year macroeconomic and environmental scenario examining the expansion of a $100/tonne economy-wide carbon price across heavy industry, transport, heating, and agriculture within the European Union.'
    },
    baselines: [
      {
        id: 'eb1',
        metricName: 'EU-27 Total Net Greenhouse Gas Emissions (2023)',
        value: 3.2,
        unit: 'Billion Tonnes CO2e / year',
        year: 2023,
        source: 'European Environment Agency (EEA) Greenhouse Gas Inventory (2024)',
        category: 'REFERENCE DATA'
      },
      {
        id: 'eb2',
        metricName: 'Baseline EU ETS Carbon Allowance Price',
        value: 68,
        unit: 'EUR (€) / tonne CO2e (~$74 USD/t)',
        year: 2024,
        source: 'European Energy Exchange (EEX) / EU ETS Registry (2024)',
        category: 'REFERENCE DATA'
      },
      {
        id: 'eb3',
        metricName: 'Share of EU Emissions Covered by Existing ETS',
        value: 40,
        unit: '% of territorial emissions',
        year: 2024,
        source: 'European Commission Directorate-General for Climate Action (DG CLIMA) (2024)',
        category: 'REFERENCE DATA'
      },
      {
        id: 'eb4',
        metricName: 'EU Annual Fossil Energy Import Bill',
        value: 340,
        unit: 'Billion EUR (€) / year',
        year: 2023,
        source: 'Eurostat Energy Trade Statistics (2024)',
        category: 'REFERENCE DATA'
      }
    ],
    assumptions: [
      {
        id: 'ea1',
        name: 'Economy-Wide Sectoral Coverage Extension',
        value: 90,
        unit: '% of total emissions covered',
        min: 50,
        max: 100,
        step: 5,
        description: 'Percentage of total territorial emissions subject to the uniform carbon price (including transport, building heating, and agriculture).'
      },
      {
        id: 'ea2',
        name: 'Household Climate Dividend Recycling Share',
        value: 60,
        unit: '% of revenues rebated to citizens',
        min: 20,
        max: 90,
        step: 5,
        description: 'Share of collected carbon tax revenues returned directly to low-and-middle-income households to offset energy costs.'
      },
      {
        id: 'ea3',
        name: 'Carbon Border Adjustment Mechanism (CBAM) Effectiveness',
        value: 85,
        unit: '% leakage prevented on imports',
        min: 50,
        max: 100,
        step: 5,
        description: 'Effectiveness of border carbon tariffs on imported steel, cement, aluminum, and chemicals.'
      }
    ],
    metricCards: [
      {
        id: 'em1',
        metric: 'EU Annual Net Greenhouse Gas Emissions',
        valueOrRange: '0.85 – 1.05',
        unit: 'Billion Tonnes CO2e / year',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'positive',
        description: 'Achieves ~72% emissions reduction from 3.20 Gt baseline to ~0.90 Gt CO2e/yr by 2056.'
      },
      {
        id: 'em2',
        metric: 'Annual Carbon Tax Revenue Generated',
        valueOrRange: '€140B – €210B',
        unit: 'EUR / year (~$150B – $230B USD)',
        status: 'MODEL ESTIMATE',
        confidence: 'MEDIUM',
        changeDirection: 'neutral',
        description: 'Annual revenues collected across fuels and industry, tapering as the economy decarbonizes.'
      },
      {
        id: 'em3',
        metric: 'Clean Industrial Technology Investment',
        valueOrRange: '€65B – €95B',
        unit: 'EUR / year redirected to innovation',
        status: 'MODEL ESTIMATE',
        confidence: 'MEDIUM',
        changeDirection: 'positive',
        description: 'Capital redirected from tax proceeds into green hydrogen, grid-scale storage, industrial electrification, and heat pumps.'
      },
      {
        id: 'em4',
        metric: 'Average Household Climate Dividend',
        valueOrRange: '€420 – €680',
        unit: 'EUR / household / year',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'positive',
        description: 'Direct citizen rebate compensating lower-and-middle-income households for higher retail fuel prices.'
      },
      {
        id: 'em5',
        metric: 'Fossil Fuel Import Bill Reduction',
        valueOrRange: '€120B – €175B',
        unit: 'EUR / year saved permanently',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'positive',
        description: 'Massive reduction in foreign petroleum, natural gas, and coal imports bolstering EU energy sovereignty.'
      },
      {
        id: 'em6',
        metric: 'Renewable & Zero-Carbon Energy Primary Share',
        valueOrRange: '74 – 82%',
        unit: '% of total primary energy mix',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'positive',
        description: 'Expansion of renewables, nuclear, and electrification replacing fossil fuels across the EU-27.'
      }
    ],
    causalChain: [
      {
        step: 1,
        title: 'Uniform $100/Tonne Carbon Price Enacted',
        description: 'EU institutes predictable economy-wide price floor across electricity, heavy industry, transport fuels, and building heating.',
        certainty: 'UNCERTAINTY: LOW',
        domain: 'Policy'
      },
      {
        step: 2,
        title: 'Fossil Fuel Marginal Cost Escalation',
        description: 'Coal, diesel, gasoline, and natural gas face direct price increases, altering market competitiveness against clean alternatives.',
        certainty: 'UNCERTAINTY: LOW',
        domain: 'Markets'
      },
      {
        step: 3,
        title: 'Rapid Clean Technology & Heat Pump Adoption',
        description: 'Industries switch to electric arc furnaces and green hydrogen; homeowners accelerate building insulation and heat pump installations.',
        certainty: 'UNCERTAINTY: LOW',
        domain: 'Technology'
      },
      {
        step: 4,
        title: 'Citizen Climate Dividend Offset',
        description: 'Rebating 60% of revenues prevents regressive energy poverty and maintains public political support for carbon pricing.',
        certainty: 'UNCERTAINTY: MODERATE',
        domain: 'Society'
      },
      {
        step: 5,
        title: 'CBAM Drives Global Trade Partner Decarbonization',
        description: 'Foreign exporters in Asia and the Americas adopt equivalent pricing to avoid paying EU border tariffs.',
        certainty: 'UNCERTAINTY: HIGH',
        domain: 'Global Trade'
      }
    ],
    milestones: [
      {
        year: 2026,
        title: 'EU Economy-Wide Carbon Tax Directive Enters into Force',
        event: 'Harmonized $100/t (€92/t) price established across ETS and non-ETS sectors.',
        whyItMatters: 'Removes sectoral exemptions for road transport, aviation, and building heating.',
        confidence: 'HIGH'
      },
      {
        year: 2031,
        title: 'Direct Citizen Dividend Distributions Begin',
        event: 'First annual climate dividend checks delivered to 195 million EU households.',
        whyItMatters: 'Demonstrates progressive redistribution and insulates vulnerable families from energy price shocks.',
        confidence: 'HIGH'
      },
      {
        year: 2041,
        title: 'Heavy Industry Green Hydrogen Crossover Point',
        event: 'Green hydrogen and electric heat pumps achieve total cost parity over fossil fuels across EU manufacturing.',
        whyItMatters: 'Decarbonizes stubborn steel, chemical, and cement production lines.',
        confidence: 'MEDIUM'
      },
      {
        year: 2056,
        title: 'Mature 72% Decarbonization & Energy Sovereignty',
        event: 'EU annual GHG emissions drop below 0.90 Gt CO2e while fossil import dependency falls by over 60%.',
        whyItMatters: 'Achieves economic decarbonization while maintaining industrial trade competitiveness.',
        confidence: 'MEDIUM'
      }
    ],
    timeSeries: [
      { year: 2026, ghgEmissionsGt: 3.2, taxRevenueBillionEur: 210, fossilImportsCutBillionEur: 15, cleanEnergySharePct: 24.5 },
      { year: 2031, ghgEmissionsGt: 2.6, taxRevenueBillionEur: 185, fossilImportsCutBillionEur: 45, cleanEnergySharePct: 36.0 },
      { year: 2036, ghgEmissionsGt: 2.05, taxRevenueBillionEur: 160, fossilImportsCutBillionEur: 80, cleanEnergySharePct: 49.0 },
      { year: 2041, ghgEmissionsGt: 1.55, taxRevenueBillionEur: 135, fossilImportsCutBillionEur: 115, cleanEnergySharePct: 61.5 },
      { year: 2046, ghgEmissionsGt: 1.15, taxRevenueBillionEur: 110, fossilImportsCutBillionEur: 140, cleanEnergySharePct: 71.0 },
      { year: 2056, ghgEmissionsGt: 0.9, taxRevenueBillionEur: 90, fossilImportsCutBillionEur: 160, cleanEnergySharePct: 78.5 }
    ],
    chartSeries: [
      { key: 'ghgEmissionsGt', label: 'Net GHG Emissions', unit: 'Gt CO2e/yr', color: '#ef4444' },
      { key: 'taxRevenueBillionEur', label: 'Carbon Tax Revenue', unit: 'Billion €/yr', color: '#10b981' },
      { key: 'fossilImportsCutBillionEur', label: 'Fossil Imports Saved', unit: 'Billion €/yr', color: '#06b6d4' },
      { key: 'cleanEnergySharePct', label: 'Clean Energy Share', unit: '% primary mix', color: '#3b82f6' }
    ],
    benefitsAndTradeoffs: {
      potentialBenefits: [
        {
          title: 'Structural Greenhouse Gas Reductions',
          explanation: 'Drives ~72% economy-wide emissions reductions from 3.20 Gt baseline down to ~0.90 Gt CO2e/yr by 2056.',
          impactLevel: 'High'
        },
        {
          title: 'Energy Sovereignty & Import Bill Savings',
          explanation: 'Saves over €140 Billion annually by eliminating dependency on foreign fossil fuel imports.',
          impactLevel: 'High'
        },
        {
          title: 'Progressive Climate Dividend Protection',
          explanation: 'Rebating 60% of revenues directly to households ensures lower-income families receive more in dividends than they pay in taxes.',
          impactLevel: 'High'
        },
        {
          title: 'Clean Industrial Tech Export Leadership',
          explanation: 'Early domestic scaling of green hydrogen, heat pumps, and electric furnaces creates massive export competitive advantages.',
          impactLevel: 'High'
        }
      ],
      potentialTradeoffs: [
        {
          title: 'Short-Term Energy Price Inflation',
          explanation: 'Immediate increases in diesel, gasoline, and heating oil prices require prompt dividend distribution to avoid cost-of-living protests.',
          severity: 'High Risk'
        },
        {
          title: 'Trade Friction & CBAM Dispute Risk',
          explanation: 'Border carbon tariffs risk retaliatory trade complaints at the WTO from major trading partners lacking domestic carbon pricing.',
          severity: 'Moderate Risk'
        },
        {
          title: 'Erosion of Carbon Tax Revenues Over Time',
          explanation: 'As the economy successfully decarbonizes, annual tax receipts decline from €210B to €90B, requiring alternative fiscal planning.',
          severity: 'Managed'
        }
      ]
    },
    simpleExplanation: {
      whatCouldHappen: 'Over 30 years, an economy-wide $100/ton carbon tax across the European Union would cut greenhouse gas emissions by over 70%, reduce foreign fossil fuel imports by €160 billion per year, and provide average citizen dividend rebates of €500+ per year to protect household budgets.',
      keyTakeaway: 'A predictable economy-wide carbon price provides the market signal needed for heavy industry and heating to switch to clean electricity, provided revenues are redistributed directly to protect citizens from energy inflation.',
      biggestUncertainties: [
        'Political longevity and public acceptance during winter heating price spikes',
        'Legal durability and international enforcement of the Carbon Border Adjustment Mechanism (CBAM)',
        'Speed of green hydrogen supply chain scaling for heavy industrial manufacturing',
        'Fiscal mechanisms to replace declining carbon tax revenues as fossil fuel use nears zero'
      ]
    },
    modelTransparency: {
      scenarioSummary: 'Implementing a uniform $100/tonne CO2e economy-wide carbon tax across the European Union over a 30-year horizon (2026–2056).',
      baselineDescription: 'Calibrated from European Environment Agency (EEA) greenhouse gas inventories (3.2 Gt baseline), EEX carbon market data (€68/t), and Eurostat energy trade statistics.',
      keyAssumptions: [
        'Economy-wide sectoral coverage: 90%',
        'Household dividend recycling share: 60%',
        'CBAM border leakage protection effectiveness: 85%'
      ],
      keyVariables: [
        'EU Territorial GHG Emissions (Gt CO2e/yr)',
        'Carbon Tax Revenue Collected (Billion EUR/yr)',
        'Fossil Fuel Import Bill Reduction (Billion EUR/yr)',
        'Renewable & Zero-Carbon Energy Share (%)'
      ],
      causalRelationships: [
        'Carbon Price ($100/t) → Fossil Fuel Marginal Costs ↑ → Energy Efficiency & Clean Power Substitution ↑',
        'Tax Revenues Collected × Dividend Share (60%) → Household Financial Compensation'
      ],
      simulationMethod: 'Macroeconomic computable general equilibrium (CGE) carbon price elasticity model integrated with sector-specific abatement cost curves.',
      estimatedResultsSummary: '~72% emissions reduction (0.90 Gt CO2e/yr remaining); €90B–€210B/yr tax revenue; €160B/yr fossil imports avoided; 78.5% clean energy share.',
      uncertaintyFactors: [
        'Global fossil fuel commodity market price volatility',
        'Pace of international climate policy reciprocity outside the EU',
        'Technological breakthrough speed in long-duration grid storage and synthetic fuels'
      ]
    }
  },

  bengaluru_water: {
    id: 'bengaluru_water',
    createdDate: '2026-08-17',
    scenario: {
      id: 'bengaluru_water',
      rawPrompt: 'What if Bengaluru mandates and achieves 100% rooftop rainwater harvesting and lake rejuvenation over 20 years?',
      title: 'Bengaluru 100% Rooftop Rainwater Harvesting & Lake Rejuvenation',
      action: 'Mandating universal rooftop rainwater harvesting across 2.3M structures and rejuvenating 185 interconnected cascading lakes',
      location: 'Bengaluru, Karnataka, India',
      startYear: 2026,
      targetYear: 2046,
      defaultTimeHorizon: 20,
      selectedTimeHorizon: 20,
      primaryDomain: 'Urban Water Resources & Hydrology',
      affectedDomains: [
        'Groundwater Table & Aquifer Recharge',
        'Cauvery River Pumping Energy',
        'Urban Flood Mitigation',
        'Municipal Water Utility Budget',
        'Citizen Water Security'
      ],
      summary: 'A 20-year urban water security scenario evaluating mandatory rooftop rainwater harvesting across residential and commercial buildings, cascading lake network desilting and sewage interception, and groundwater recharge across the Greater Bengaluru region.'
    },
    baselines: [
      {
        id: 'bw1',
        metricName: 'Bengaluru Annual Average Precipitation',
        value: 972,
        unit: 'mm / year (~2,600 MLD total city rainfall volume)',
        year: 2023,
        source: 'India Meteorological Department (IMD) Bengaluru City Observatory (2023)',
        category: 'REFERENCE DATA'
      },
      {
        id: 'bw2',
        metricName: 'BWSSB Cauvery Pumping Import Volume',
        value: 1450,
        unit: 'Million Litres / day (MLD)',
        year: 2023,
        source: 'Bangalore Water Supply and Sewerage Board (BWSSB) Annual Report (2023)',
        category: 'REFERENCE DATA'
      },
      {
        id: 'bw3',
        metricName: 'BWSSB Annual Pumping Electricity Expenditure',
        value: 460,
        unit: '₹ Crore / year (~$55M USD/yr)',
        year: 2023,
        source: 'Bangalore Water Supply and Sewerage Board (BWSSB) Financial Statements (2023)',
        category: 'REFERENCE DATA'
      },
      {
        id: 'bw4',
        metricName: 'Average Deep Borewell Groundwater Level in Outer Zones',
        value: 1350,
        unit: 'feet below ground level',
        year: 2022,
        source: 'Central Ground Water Board (CGWB) Karnataka State Groundwater Report (2022)',
        category: 'REFERENCE DATA'
      },
      {
        id: 'bw5',
        metricName: 'Active Living Lakes with Clean Inflow',
        value: 34,
        unit: 'lakes out of historical 210 lake series',
        year: 2023,
        source: 'Karnataka State Pollution Control Board (KSPCB) & EMPRI Lake Assessment (2023)',
        category: 'REFERENCE DATA'
      }
    ],
    assumptions: [
      {
        id: 'ba1',
        name: 'Rooftop RWH Mandate Compliance Rate',
        value: 100,
        unit: '% compliance across 2.3M buildings by 2046',
        min: 50,
        max: 100,
        step: 5,
        description: 'Percentage of residential, commercial, and industrial properties with functional rainwater collection and percolation recharge pits.'
      },
      {
        id: 'ba2',
        name: 'Interconnected Lake Rejuvenation Target',
        value: 185,
        unit: 'rejuvenated living lakes',
        min: 50,
        max: 210,
        step: 5,
        description: 'Number of cascading lakes desilted, bunds restored, sewage inlets diverted, and constructed wetlands integrated.'
      },
      {
        id: 'ba3',
        name: 'Rainwater Storage & Infiltration Capture Efficiency',
        value: 82,
        unit: '% effective capture coefficient',
        min: 50,
        max: 95,
        step: 2,
        description: 'Efficiency of rooftop filters, storage sumps, and recharge wells in preventing contaminated stormwater runoff.'
      }
    ],
    metricCards: [
      {
        id: 'bm1',
        metric: 'Annual Rainwater Harvested & Recharged',
        valueOrRange: '18 – 22',
        unit: 'TMC / year (~480 – 580 MLD equivalent)',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'positive',
        description: 'Captures and stores ~530 MLD of pristine rainwater locally, supplying ~36% of current citywide domestic demand.'
      },
      {
        id: 'bm2',
        metric: 'BWSSB Cauvery Pumping Power Savings',
        valueOrRange: '₹340 – ₹420',
        unit: '₹ Crore / year saved (~$41M – $50M USD/yr)',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'positive',
        description: 'Avoided electricity expenditure by reducing long-distance water lifting over 100 km from the Cauvery River basin.'
      },
      {
        id: 'bm3',
        metric: 'Urban Groundwater Table Recovery',
        valueOrRange: '850 – 1,050',
        unit: 'feet recovered (depth rises to ~320 ft)',
        status: 'MODEL ESTIMATE',
        confidence: 'MEDIUM',
        changeDirection: 'positive',
        description: 'Aquifer recharge raises the shallow water table across Bellandur, Varthur, Whitefield, and Electronic City.'
      },
      {
        id: 'bm4',
        metric: 'Rejuvenated Living Lakes Active',
        valueOrRange: '180 – 190',
        unit: 'interconnected clean lakes (185 target)',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'positive',
        description: 'Restores the historic 16th-century Kempe Gowda cascading lake and rajakaluve (storm drain) hydrological network.'
      },
      {
        id: 'bm5',
        metric: 'Urban Flash Flood Vulnerability Reduction',
        valueOrRange: '65 – 80%',
        unit: '% reduction in road waterlogging hotspots',
        status: 'MODEL ESTIMATE',
        confidence: 'HIGH',
        changeDirection: 'positive',
        description: 'Diverts extreme cloudburst runoff into desilted lake reservoirs instead of flooding arterial Tech Corridor roads.'
      },
      {
        id: 'bm6',
        metric: 'Private Tanker Water Cost Savings for Citizens',
        valueOrRange: '₹1,200 – ₹1,800',
        unit: '₹ Crore / year (~$145M – $215M USD/yr)',
        status: 'MODEL ESTIMATE',
        confidence: 'MEDIUM',
        changeDirection: 'positive',
        description: 'Substantial direct savings for residential apartment associations and businesses by eliminating reliance on private water tankers.'
      }
    ],
    causalChain: [
      {
        step: 1,
        title: 'Universal RWH Bylaw Enforcement & Lake Desilting',
        description: 'BWSSB and BBMP mandate dual-piping RWH on all properties >1,200 sq.ft and initiate mechanical lake desilting.',
        certainty: 'UNCERTAINTY: LOW',
        domain: 'Policy'
      },
      {
        step: 2,
        title: 'Sewage Inflow Diversion & Wetland Bio-Remediation',
        description: 'Decentralized sewage treatment plants (STPs) and constructed reed beds intercept raw domestic sewage before entering lakes.',
        certainty: 'UNCERTAINTY: LOW',
        domain: 'Sanitation'
      },
      {
        step: 3,
        title: 'Aquifer Infiltration & Groundwater Recovery',
        description: 'Recharge wells and full lake storage heads drive downward hydrostatic pressure, refilling depleted unconfined aquifers.',
        certainty: 'UNCERTAINTY: LOW',
        domain: 'Hydrology'
      },
      {
        step: 4,
        title: 'Long-Distance Cauvery Pumping Relief',
        description: 'Local rainwater and lake recharge replace 500+ MLD of imported water, saving over ₹350 Crore in municipal pumping power.',
        certainty: 'UNCERTAINTY: LOW',
        domain: 'Energy & Utility'
      },
      {
        step: 5,
        title: 'Tanker Disintermediation & Citywide Resilience',
        description: 'Apartment communities and commercial zones achieve on-site water self-sufficiency, breaking reliance on unregulated private tankers.',
        certainty: 'UNCERTAINTY: MODERATE',
        domain: 'Urban Economy'
      }
    ],
    milestones: [
      {
        year: 2026,
        title: '100% RWH Mandate & Smart Metering Rollout',
        event: 'Mandatory RWH building bylaws enforced with property tax linkages and IoT percolation monitoring.',
        whyItMatters: 'Establishes strict legal compliance for 2.3 million properties across the BBMP urban agglomeration.',
        confidence: 'HIGH'
      },
      {
        year: 2031,
        title: '50 Priority Lakes Rejuvenated & Bellandur Cleanup',
        event: 'Bellandur and Varthur lakes fully desilted with zero untreated sewage inflow; wetland filters operational.',
        whyItMatters: 'Eliminates toxic chemical foaming and surface fires while restoring 35 MLD of local storage.',
        confidence: 'HIGH'
      },
      {
        year: 2038,
        title: '120 Lakes Interconnected & Aquifer Table Crosses 500 ft',
        event: 'Cascading overflow channels cleared; groundwater levels recover from 1,350 ft to under 500 ft across outer zones.',
        whyItMatters: 'Shallow open wells and apartment borewells regain perennial water yield.',
        confidence: 'MEDIUM'
      },
      {
        year: 2046,
        title: 'Mature 100% RWH & 185 Rejuvenated Lakes Achieved',
        event: 'Full citywide adoption delivers 530 MLD clean rainwater and restores 185 interconnected living water bodies.',
        whyItMatters: 'Guarantees long-term urban water self-reliance while saving ₹380 Crore/yr in pumping costs.',
        confidence: 'MEDIUM'
      }
    ],
    timeSeries: [
      { year: 2026, rwhHarvestedMld: 65, waterTableDepthFt: 1350, rejuvenatedLakes: 34, pumpingSavingsCr: 25 },
      { year: 2030, rwhHarvestedMld: 160, waterTableDepthFt: 1120, rejuvenatedLakes: 65, pumpingSavingsCr: 95 },
      { year: 2034, rwhHarvestedMld: 275, waterTableDepthFt: 880, rejuvenatedLakes: 105, pumpingSavingsCr: 180 },
      { year: 2038, rwhHarvestedMld: 390, waterTableDepthFt: 640, rejuvenatedLakes: 140, pumpingSavingsCr: 270 },
      { year: 2042, rwhHarvestedMld: 475, waterTableDepthFt: 460, rejuvenatedLakes: 168, pumpingSavingsCr: 335 },
      { year: 2046, rwhHarvestedMld: 530, waterTableDepthFt: 320, rejuvenatedLakes: 185, pumpingSavingsCr: 380 }
    ],
    chartSeries: [
      { key: 'rwhHarvestedMld', label: 'Rainwater Harvested', unit: 'MLD', color: '#10b981' },
      { key: 'waterTableDepthFt', label: 'Borewell Water Depth', unit: 'feet below ground', color: '#ef4444' },
      { key: 'rejuvenatedLakes', label: 'Rejuvenated Lakes', unit: 'active lakes', color: '#06b6d4' },
      { key: 'pumpingSavingsCr', label: 'BWSSB Power Savings', unit: '₹ Crore/yr', color: '#3b82f6' }
    ],
    benefitsAndTradeoffs: {
      potentialBenefits: [
        {
          title: 'Dramatic Groundwater Aquifer Recovery',
          explanation: 'Recharging deep unconfined aquifers lifts the water table from 1,350+ ft back to 300–450 ft below ground across outer zones.',
          impactLevel: 'High'
        },
        {
          title: 'Substantial Municipal Pumping Energy Savings',
          explanation: 'Saves ₹340 – ₹420 Crore per year in electricity by avoiding lifting 500+ MLD over 100 km from the Cauvery River basin.',
          impactLevel: 'High'
        },
        {
          title: 'Elimination of Urban Flash Floods & Road Waterlogging',
          explanation: 'Captures cloudburst runoff on roofs and in lake buffers, reducing monsoon waterlogging across tech corridors by 65–80%.',
          impactLevel: 'High'
        },
        {
          title: 'Citizen Financial Relief from Private Water Tankers',
          explanation: 'Saves Bengaluru households and businesses ₹1,200 – ₹1,800 Crore annually by eliminating dependence on private water tankers.',
          impactLevel: 'High'
        }
      ],
      potentialTradeoffs: [
        {
          title: 'Upfront Filter & Storage Outlay for Property Owners',
          explanation: 'Installing dual-piping, sediment filters, and recharge wells costs ₹35,000–₹1,20,000 per building, requiring low-interest municipal loans.',
          severity: 'Moderate Risk'
        },
        {
          title: 'Strict Land Enforcement Against Drain Encroachment',
          explanation: 'Connecting cascading lakes requires clearing illegal building encroachments on secondary and tertiary stormwater drains (rajakaluves).',
          severity: 'High Risk'
        },
        {
          title: 'Routine Maintenance & Filter Desilting Requirements',
          explanation: 'Neglected rooftop leaf-traps and first-flush diverters can reduce water quality without regular pre-monsoon inspection.',
          severity: 'Managed'
        }
      ]
    },
    simpleExplanation: {
      whatCouldHappen: 'Over 20 years, capturing 100% of rooftop rainwater and rejuvenating 185 interconnected lakes would harvest ~530 million litres of clean water per day, raise depleted groundwater tables by over 1,000 feet, save ₹380 Crore per year in Cauvery pumping electricity, and eliminate urban flash flooding.',
      keyTakeaway: 'Bengaluru receives ample annual rainfall (~972 mm) to meet nearly half its water needs; restoring its historic cascading lakes and harvesting rain on roofs converts destructive floodwaters into permanent groundwater security.',
      biggestUncertainties: [
        'Enforcement of building bylaw compliance across unapproved layouts and dense informal settlements',
        'Political resolve to clear illegal encroachments along stormwater drain (rajakaluve) corridors',
        'Operational reliability of decentralized sewage treatment plants (STPs) preventing untreated sewage inflow',
        'Annual rainfall variability driven by El Niño and regional climate shifts'
      ]
    },
    modelTransparency: {
      scenarioSummary: 'Mandating 100% rooftop rainwater harvesting across 2.3M buildings and rejuvenating 185 cascading lakes across Greater Bengaluru over a 20-year horizon (2026–2046).',
      baselineDescription: 'Calibrated from IMD rainfall data (972 mm/yr), BWSSB Cauvery pumping metrics (1,450 MLD / ₹460 Cr power bill), CGWB borewell depth surveys (1,350 ft), and EMPRI lake assessments.',
      keyAssumptions: [
        'Rooftop RWH compliance: 100% across 2.3M buildings by 2046',
        'Cascading lake rejuvenation target: 185 lakes',
        'Rainwater capture efficiency: 82%'
      ],
      keyVariables: [
        'Daily Rainwater Harvested (MLD)',
        'Average Groundwater Table Depth (feet below ground)',
        'Active Rejuvenated Lakes (Count)',
        'BWSSB Pumping Power Cost Savings (₹ Crore/year)'
      ],
      causalRelationships: [
        'Rooftop Rainwater Harvested + Lake Infiltration → Aquifer Recharge → Groundwater Depth ↓',
        'Local Water Availability → Cauvery Pumping Volume Avoided → Power Bill Savings (₹ Cr/yr)'
      ],
      simulationMethod: 'Hydrogeological urban runoff mass balance coupled with aquifer recharge infiltration equations and utility power pumping curves.',
      estimatedResultsSummary: '530 MLD rainwater harvested; 185 clean living lakes; water table rises to ~320 ft; ~₹380 Cr/yr saved in pumping electricity; ~₹1,500 Cr/yr citizen tanker savings.',
      uncertaintyFactors: [
        'Pre-monsoon maintenance and desilting compliance by individual property owners',
        'Industrial effluent dumping and clandestine tanker discharges',
        'Extreme precipitation cloudburst intensity shifts under climate change'
      ]
    }
  }
};

