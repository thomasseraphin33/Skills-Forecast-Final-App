import { AnalysisMode } from './types';

export interface AnalysisModeInfo {
  id: AnalysisMode;
  name: string;
  description: string;
}

export const DEEP_INTELLIGENCE_STEPS = [
    { label: "Phase 1: Data Integration & Validation...", duration: 2.5 },
    { label: "Phase 2: Internal Data Statistical Modeling...", duration: 4.0 }, // New Step
    { label: "Phase 3: Enriching with 50+ external sources...", duration: 2.0 },
    { label: "Phase 4: Advanced Integrated Analysis...", duration: 7.0 },
    { label: "Phase 5: Causal Inference & Econometrics...", duration: 5.0 },
    { label: "Phase 6: Strategic Scenarios & Report Generation...", duration: 4.5 },
];


export const ANALYSIS_MODES: Record<AnalysisMode, AnalysisModeInfo> = {
  [AnalysisMode.DEEP_INTELLIGENCE]: {
    id: AnalysisMode.DEEP_INTELLIGENCE,
    name: 'Deep Intelligence Dive (6-Phase)',
    description: 'World-class, 30,000+ word report. Starts with a deep analysis of your data, then integrates 50+ external sources for unparalleled strategic intelligence. (Approx. 40-50 mins)',
  },
  [AnalysisMode.STANDARD_ANALYSIS]: {
    id: AnalysisMode.STANDARD_ANALYSIS,
    name: 'Standard Analysis (6-Phase)',
    description: 'In-depth analysis with trend forecasting, competitive modeling (game theory), geographic analysis, and advanced taxonomy (dendrograms). (Approx. 15-20 mins)',
  },
  [AnalysisMode.RAPID_SCAN]: {
    id: AnalysisMode.RAPID_SCAN,
    name: 'Rapid Scan',
    description: 'Quick overview of key domains, emerging trends, and high-level insights. (Approx. 5-7 mins)',
  },
};