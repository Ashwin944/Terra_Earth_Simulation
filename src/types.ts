export type StatusCategory =
  | 'REFERENCE DATA'
  | 'SCENARIO ASSUMPTION'
  | 'MODEL ESTIMATE'
  | 'QUALITATIVE'
  | 'INSUFFICIENT DATA';

export type ConfidenceLevel = 'LOW' | 'MEDIUM' | 'HIGH';

export interface ScenarioInfo {
  id: string;
  rawPrompt: string;
  title: string;
  action: string;
  location: string;
  startYear: number;
  targetYear?: number;
  defaultTimeHorizon: number; // e.g. 50
  selectedTimeHorizon: number;
  primaryDomain: string;
  affectedDomains: string[];
  summary: string;
}

export interface BaselineItem {
  id: string;
  metricName: string;
  value: string | number;
  unit: string;
  year: number;
  source: string;
  category: StatusCategory;
}

export interface AssumptionParam {
  id: string;
  name: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  step: number;
  description: string;
}

export interface MetricCardData {
  id: string;
  metric: string;
  valueOrRange: string;
  unit: string;
  status: StatusCategory;
  confidence: ConfidenceLevel;
  changeDirection?: 'positive' | 'negative' | 'neutral';
  description: string;
}

export interface CausalNode {
  step: number;
  title: string;
  description: string;
  certainty: 'UNCERTAINTY: LOW' | 'UNCERTAINTY: MODERATE' | 'UNCERTAINTY: HIGH' | string;
  domain: string;
}

export interface Milestone {
  year: number;
  title: string;
  event: string;
  whyItMatters: string;
  confidence: ConfidenceLevel;
}

export interface YearDataPoint {
  year: number;
  [key: string]: number | string;
}

export interface ChartSeries {
  key: string;
  label: string;
  unit: string;
  color: string;
}

export interface BenefitItem {
  title: string;
  explanation: string;
  impactLevel: 'High' | 'Medium' | 'Moderate';
}

export interface TradeoffItem {
  title: string;
  explanation: string;
  severity: 'High Risk' | 'Moderate Risk' | 'Managed';
}

export interface BenefitAndTradeoff {
  potentialBenefits: BenefitItem[];
  potentialTradeoffs: TradeoffItem[];
}

export interface SimpleExplanation {
  whatCouldHappen: string;
  keyTakeaway: string;
  biggestUncertainties: string[];
}

export interface ModelTransparency {
  scenarioSummary: string;
  baselineDescription: string;
  keyAssumptions: string[];
  keyVariables: string[];
  causalRelationships: string[];
  simulationMethod: string;
  estimatedResultsSummary: string;
  uncertaintyFactors: string[];
}

export interface GroundingSource {
  title: string;
  url: string;
  snippet?: string;
}

export interface SimulationResult {
  id: string;
  createdDate: string;
  scenario: ScenarioInfo;
  baselines: BaselineItem[];
  assumptions: AssumptionParam[];
  metricCards: MetricCardData[];
  causalChain: CausalNode[];
  milestones: Milestone[];
  timeSeries: YearDataPoint[];
  chartSeries: ChartSeries[];
  benefitsAndTradeoffs: BenefitAndTradeoff;
  simpleExplanation: SimpleExplanation;
  modelTransparency: ModelTransparency;
  groundingSources?: GroundingSource[];
}

export type ViewTab = 'HOME' | 'SIMULATE' | 'RESULTS' | 'TIMELINE' | 'COMPARE' | 'ABOUT';
