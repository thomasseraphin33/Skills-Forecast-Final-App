export enum AppState {
  IDLE = 'IDLE',
  VALIDATING = 'VALIDATING',
  ANALYZING = 'ANALYZING',
  CONFIGURING = 'CONFIGURING',
  REPORT_READY = 'REPORT_READY',
}

export enum AnalysisMode {
  RAPID_SCAN = 'RAPID_SCAN',
  STANDARD_ANALYSIS = 'STANDARD_ANALYSIS',
  DEEP_INTELLIGENCE = 'DEEP_INTELLIGENCE',
}

export enum QualityStatus {
  Excellent = 'Excellent',
  Good = 'Good',
  Acceptable = 'Acceptable',
  Insufficient = 'Insufficient',
}

export interface QualityComponent {
  score: number;
  status: QualityStatus;
  notes: string;
}

export interface ValidationReport {
  requestId: string;
  qualityAssessment: {
    overallScore: number;
    status: QualityStatus;
    components: {
      completeness: QualityComponent;
      consistency: QualityComponent;
      timeliness: QualityComponent;
      uniqueness: QualityComponent;
    };
  };
  patentData: {
    totalRecords: number;
    patentRecords: number;
    publicationRecords: number;
    afterDeduplication: number;
    retainedPercentage: number;
    dateRange: string;
    geographicCoverage: string[];
  };
}

// Common report metadata
interface AnalysisMetadata {
  request_id: string;
  analysis_type: AnalysisMode;
  completed_at: string;
  processing_time_minutes: number;
  confidence_level: number;
  analysis_mode_details?: 'Perplexity Enhanced' | 'Standard';
}

// --- Rapid Scan Report ---
export interface RapidScanReport {
  analysis_metadata: AnalysisMetadata;
  executive_summary: {
    narrative_summary: string;
    key_insights: string[];
    external_validation?: { 
        summary: string;
    };
  };
  taxonomy_overview: {
    narrative_summary: string;
    top_domains: { domain: string; percentage: number; description: string }[];
  };
  trend_snapshot: {
    narrative_summary: string;
    emerging_trends: { trend: string; momentum: number; context: string }[];
  };
  skills_quick_forecast: {
    narrative_summary: string;
    top_growing_skills: { 
        skill: string; 
        growth_forecast: number; 
        rationale: string;
        key_drivers: string[];
        salary_outlook: string;
        emerging_roles: string[];
    }[];
  };
  recommendations_quick: {
      narrative_summary: string;
      immediate_actions: string[];
  };
  limitations: string[];
}

// --- Standard Analysis Report ---
export interface DendrogramNode {
    name: string;
    children?: DendrogramNode[];
}

export interface StandardAnalysisReport {
    analysis_metadata: AnalysisMetadata;
    executive_intelligence_briefing: {
        narrative_summary: string;
        key_findings: string[];
        strategic_implications: string[];
    };
    comprehensive_taxonomy_analysis: {
        narrative_summary: string;
        hierarchical_clustering_summary: string;
        dendrogram_data: DendrogramNode;
        technology_distance_matrix: {
            labels: string[];
            matrix: number[][];
        };
        anomalous_convergences: {
            pair: [string, string];
            rationale: string;
            novelty_score: number;
        }[];
        convergence_analysis: { pair: [string, string]; strength: number; trend: 'strengthening' | 'stable' | 'weakening' }[];
    };
    advanced_trend_analysis_forecasting: {
        narrative_summary: string;
        time_series_forecasts: {
            domain: string;
            model: string;
            summary: string;
            chart_data: { year: number; value: number; forecast?: number; conf_low?: number; conf_high?: number }[];
        }[];
    };
    competitive_intelligence_ecosystem: {
        narrative_summary: string;
        strategic_group_mapping: string;
        market_concentration_hhi: number;
        network_centrality: {
            summary: string;
        };
        game_theoretic_analysis: {
            scenario: string;
            summary: string;
            payoff_matrix: {
                player_a_strategy: string;
                player_b_strategy: string;
                player_a_payoff: number;
                player_b_payoff: number;
            }[];
        };
        market_intelligence_enhancement?: {
            summary: string;
            recent_developments: { entity: string; news: string }[];
        }
    };
    geographic_innovation_analysis: {
        narrative_summary: string;
        spatial_statistics_summary: string;
        hot_spots: HotSpot[];
    };
    comprehensive_skills_intelligence: {
        narrative_summary: string;
        top_5_growing_skills: { 
            skill: string; 
            demand_growth_forecast: number;
            key_drivers: string;
            salary_implications: string;
            emerging_roles: string[];
        }[];
    };
    strategic_recommendations_framework: {
        narrative_summary: string;
        recommendations: { area: 'Talent' | 'Investment' | 'Strategy' | 'Geographic'; action: string; priority: 'High' | 'Medium' | 'Low' }[];
    };
    limitations_uncertainty_analysis: {
        summary: string;
        statistical_boundaries: string[];
    };
}

// --- Deep Intelligence Report ---
interface DeepAnalysisMetadata extends AnalysisMetadata {
  external_sources_integrated: number;
  statistical_models_implemented: number;
  visualizations_generated: number;
}

export interface HotSpot {
    location: string;
    type: 'Hot Spot' | 'Cold Spot';
    significance: number; // Z-score
    key_drivers: string[];
    coords: { x: number; y: number };
}

export interface TimeSeriesAnalysis {
    domain: string;
    model: string;
    summary: string;
    p_value: number;
    confidence_interval: number;
    chart_data: { year: number; value: number; forecast?: number; conf_low?: number; conf_high?: number }[];
}

export interface TechLifecycleAnalysis {
    domain: string;
    summary: string;
    median_survival_years: number;
    chart_data: { year: number; survival_rate: number }[];
}

export interface BreakthroughPrediction {
    title: string;
    probability: number;
    confidence: number;
    key_drivers: string[];
}

export interface CausalInferenceFinding {
    finding: string;
    model: 'Granger Causality' | 'Difference-in-Differences';
    p_value: number;
    confidence_interval: [number, number];
    interpretation: string;
}

export interface JobForecast {
    title: string;
    demand_growth_yoy: number;
    median_salary: number;
    key_skills: string[];
}

export interface InvestmentThesis {
    target_name: string;
    strategic_rationale: string;
    valuation_analysis: {
        summary: string;
        dcf_npv: number;
        market_based_value: number;
        strategic_premium: number;
    };
    due_diligence_framework: string;
    risk_analysis: string;
    expected_returns: string;
    recent_news?: string[];
}

// New Section for Internal-Only Analysis
export interface InternalStatisticalAnalysis {
    narrative_summary: string;
    key_findings: string[];
    time_series_analysis: TimeSeriesAnalysis[];
}
export interface InternalNetworkAnalysis {
    narrative_summary: string;
    key_findings: string[];
    top_central_nodes: { entity: string; type: string; centrality_score: number }[];
}
export interface InternalNLPAnalysis {
    narrative_summary: string;
    key_findings: string[];
    emerging_keyphrases: { phrase: string; growth: number }[];
}

export interface DeepIntelligenceReport {
    analysis_metadata: DeepAnalysisMetadata;
    // New Part 0: Internal Data Analysis
    internal_data_analysis: {
        narrative_summary: string;
        statistical_analysis: InternalStatisticalAnalysis;
        network_analysis: InternalNetworkAnalysis;
        nlp_analysis: InternalNLPAnalysis;
    };
    // Part I
    executive_strategic_intelligence: {
        narrative_summary: string;
        critical_findings: string[];
        investment_thesis: InvestmentThesis[];
        disruption_probability_analysis: {
            summary: string;
            framework: string;
            probabilities: { horizon: string; probability: number }[];
        };
        external_validation?: {
            summary: string;
            queries: { query: string; findings: string[] }[];
        };
    };
    // Part II
    comprehensive_data_intelligence: {
        statistical_analysis: {
            narrative_summary: string;
            time_series_analysis: TimeSeriesAnalysis[];
            technology_lifecycle_analysis: TechLifecycleAnalysis[];
        };
        network_analysis: {
            narrative_summary: string;
            top_central_nodes: { entity: string; type: string; centrality_score: number }[];
        };
        machine_learning_analysis: {
            narrative_summary: string;
            model_details_summary: string;
            breakthrough_predictions: BreakthroughPrediction[];
        };
        nlp_analysis: {
            narrative_summary: string;
            emerging_keyphrases: { phrase: string; growth: number }[];
        };
         bibliometric_analysis: {
            narrative_summary: string;
            main_path_summary: string;
            main_path_steps: { year: number; title: string; contribution: string }[];
            sleeping_beauties: { title: string; awakening_year: number; rationale: string }[];
        };
    };
    // Part III
    external_data_integration_validation: {
        narrative_summary: string;
        validated_sources: { category: string; count: number; examples: string[] }[];
    };
    // Part IV
    advanced_analytical_methods: {
        causal_inference: {
            narrative_summary: string;
            findings: CausalInferenceFinding[];
        };
        spatial_analysis: {
            narrative_summary: string;
            global_morans_i: { value: number; p_value: number };
            hot_spots: HotSpot[];
        };
    };
    // Part V
    skills_talent_intelligence: {
        narrative_summary: string;
        econometric_demand_summary: string;
        job_forecasting: JobForecast[];
        real_time_market_validation?: {
            summary: string;
            top_hiring_companies: string[];
            salary_data_summary: string;
        };
    };
    // Part VI
    strategic_intelligence_recommendations: {
        narrative_summary: string;
        forecasting_and_scenarios: {
            narrative_summary: string;
            scenarios: {
                name: 'Optimistic' | 'Baseline' | 'Pessimistic' | 'Disruptive';
                probability: number;
                summary: string;
            }[];
        };
        strategic_portfolio_optimization: {
            summary: string;
            efficient_frontier_data: { risk: number; return: number; label?: string }[];
        };
        strategic_action_plan: {
            immediate_actions: string[];
            medium_term_initiatives: string[];
            long_term_strategy: string[];
        };
    };
    // Part VII
    technical_appendix: {
        methodology_summary: string;
        model_diagnostics: { model: string; metric: string; value: string }[];
    };
}


// Union type for any analysis report
export type AnalysisReport = RapidScanReport | StandardAnalysisReport | DeepIntelligenceReport;