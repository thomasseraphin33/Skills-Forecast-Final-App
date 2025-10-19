import { AnalysisMode, ValidationReport, QualityStatus, AnalysisReport, RapidScanReport, StandardAnalysisReport, DeepIntelligenceReport, HotSpot, DendrogramNode, InvestmentThesis, InternalStatisticalAnalysis, InternalNetworkAnalysis, InternalNLPAnalysis } from '../types';

// Helper function to simulate network delay
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const simulateValidation = async (files: File[]): Promise<ValidationReport> => {
  console.log('Simulating validation for:', files.map(f => f.name));
  await sleep(4500); // Simulate network and processing time

  // Generate a mock report
  const totalRecords = 50000 + Math.floor(Math.random() * 10000);
  const deduplicated = Math.floor(totalRecords * (0.85 + Math.random() * 0.1));
  const overallScore = 0.5 + Math.random() * 0.49; // Score between 0.5 and 0.99
  
  const getStatus = (score: number): QualityStatus => {
    if (score > 0.9) return QualityStatus.Excellent;
    if (score > 0.75) return QualityStatus.Good;
    if (score > 0.55) return QualityStatus.Acceptable;
    return QualityStatus.Insufficient;
  };

  const report: ValidationReport = {
    requestId: `val-${Date.now()}`,
    qualityAssessment: {
      overallScore,
      status: getStatus(overallScore),
      components: {
        completeness: { score: Math.random(), status: getStatus(Math.random()), notes: 'Abstracts and claims are well-populated.' },
        consistency: { score: Math.random(), status: getStatus(Math.random()), notes: 'Date formats and assignee names are consistent.' },
        timeliness: { score: Math.random(), status: getStatus(Math.random()), notes: 'Data includes recent filings up to last quarter.' },
        uniqueness: { score: Math.random(), status: getStatus(Math.random()), notes: `${(totalRecords - deduplicated).toLocaleString()} duplicate records identified and removed.` },
      }
    },
    patentData: {
      totalRecords,
      patentRecords: Math.floor(totalRecords * 0.7),
      publicationRecords: Math.floor(totalRecords * 0.3),
      afterDeduplication: deduplicated,
      retainedPercentage: parseFloat(((deduplicated / totalRecords) * 100).toFixed(1)),
      dateRange: '2004-01-01 to 2024-03-31',
      geographicCoverage: ['US', 'EP', 'JP', 'CN', 'KR', 'WO', 'DE', 'GB', 'FR'],
    }
  };

  if (Math.random() < 0.05) { // 5% chance of failure
    throw new Error("A random validation error occurred.");
  }

  return report;
};

const generateRapidScanReport = (): RapidScanReport => ({
    analysis_metadata: {
        request_id: `rep-rs-${Date.now()}`,
        analysis_type: AnalysisMode.RAPID_SCAN,
        completed_at: new Date().toISOString(),
        processing_time_minutes: 6,
        confidence_level: 0.85
    },
    executive_summary: {
        narrative_summary: "This rapid analysis provides a high-level strategic overview of the innovation landscape derived from the provided dataset, tailored for academic and career development insights. The data indicates a strong and accelerating concentration of research and development in Quantum Computing and AI Hardware Acceleration. Patent filings in these domains have shown a marked upward trend over the last 24-36 months, suggesting a transition from purely academic exploration to tangible commercial interest. This shift has profound implications for the skills market, creating significant demand for specialists at the intersection of physics, computer science, and engineering. While the competitive landscape is currently dominated by a handful of large, established technology corporations, the analysis identifies a growing cohort of specialized startups that are emerging as significant innovators, particularly in niche application areas. These smaller entities represent potential acquisition targets or valuable partners, and are key indicators of emerging job markets. The primary takeaway is the urgent need for a more granular investigation into the Quantum Computing sector to capitalize on its high growth momentum and to understand the strategic positioning of its key players. For students and professionals, this signals a critical area for upskilling and career focus. This initial scan serves as a strong directional indicator for focusing deeper analytical resources and developing targeted educational programs.",
        key_insights: [
            "Quantum Computing demonstrates the highest growth momentum, signaling a major future employment sector for STEM graduates.",
            "AI Hardware is an intensely competitive space, creating demand for highly specialized electrical and computer engineers.",
            "A nascent but statistically significant trend in Neuromorphic Computing has been detected, suggesting a potential future research and career path.",
            "The top three assignees by patent volume are Google, IBM, and Microsoft, highlighting them as key employers for top-tier research talent.",
            "Skills in quantum algorithm design are showing the fastest growth in demand, indicating a critical gap in current academic curricula.",
            "Recommendations focus on a targeted deep dive to de-risk investment and identify specific career pathways and academic research opportunities within the quantum ecosystem."
        ]
    },
    taxonomy_overview: { 
        narrative_summary: "A preliminary clustering analysis of the patent abstracts and titles reveals that the dataset can be broadly categorized into three primary technological domains. These clusters represent the core areas of innovation within the provided data and serve as a useful map for academic and career exploration. 'Quantum Technologies' is the largest and most active domain, encompassing everything from quantum computing hardware to error correction algorithms. This is a field requiring deep specialization. 'Advanced AI Systems' is a mature but still growing field, with a strong focus on hardware acceleration and novel chip architectures, offering numerous roles for hardware engineers. Finally, 'Next-Gen Semiconductors' covers innovations in materials and manufacturing processes that underpin advancements in the other two fields, creating opportunities for materials scientists and process engineers. Understanding this basic taxonomy is the first step in identifying strategic areas for research focus and workforce development.", 
        top_domains: [
            { domain: 'Quantum Technologies', percentage: 45, description: "Includes quantum computing, cryptography, and sensing. Shows the most rapid growth and requires advanced degrees." },
            { domain: 'Advanced AI Systems', percentage: 35, description: "Focuses on hardware acceleration, neural network architectures, and specialized AI chips. High demand for engineers." },
            { domain: 'Next-Gen Semiconductors', percentage: 15, description: "Covers new materials like Gallium Nitride (GaN) and advanced fabrication techniques. Opportunities for materials science." },
            { domain: 'Other', percentage: 5, description: "Miscellaneous patents across various related fields." },
        ] 
    },
    trend_snapshot: { 
        narrative_summary: "Analysis of the temporal data and key concepts within patent filings points to several key emerging trends, each with distinct implications for academic research and skills development. The most prominent trend is the move towards hybrid quantum-classical computing systems, which aim to leverage the strengths of both paradigms for practical problem-solving in the near term. This creates a need for professionals who can bridge these two worlds. Concurrently, there is a strong push towards developing energy-efficient AI processors, driven by the escalating computational costs and environmental concerns associated with training large-scale models. This trend is critical for the sustainable scaling of AI and opens up research avenues in green computing and sustainable hardware design. Lastly, a smaller but important trend is the exploration of neuromorphic computing architectures, which mimic the human brain's structure. For academics and PhD students, this represents a blue-ocean research opportunity that could define the next decade of computing.", 
        emerging_trends: [
            { trend: 'Hybrid Quantum-Classical Systems', momentum: 0.88, context: 'Focus on integrating quantum processing units (QPUs) with classical CPUs and GPUs for practical applications. Creates demand for systems-level architects.' },
            { trend: 'Energy-Efficient AI Processors', momentum: 0.75, context: 'Development of specialized hardware to reduce the power consumption of AI model training and inference. Important for sustainable tech initiatives.' },
            { trend: 'Neuromorphic Computing Architectures', momentum: 0.62, context: 'Early-stage research into brain-inspired chip designs. A frontier topic for postgraduate research and long-term career specialization.' },
        ] 
    },
    skills_quick_forecast: { 
        narrative_summary: "A preliminary analysis correlating inventor expertise and patent keywords with external job market data indicates a surging demand for highly specialized skills, providing a clear roadmap for career planning. The most significant growth is in Quantum Algorithm Design, a direct consequence of the increasing commercialization of quantum computing. This requires a rare combination of expertise in quantum mechanics, computer science, and mathematics, often at a PhD level, signaling a high-value specialization. Similarly, the demand for Photonic Integrated Circuit (PIC) Engineering is growing, as these circuits are a key enabling technology for both quantum systems and next-generation AI hardware, offering a promising career path for engineers. Individuals and organizations possessing these skills are positioned to be at the forefront of the next wave of technological innovation. For academic institutions and career development programs, these areas represent high-priority focus points for curriculum and training development to meet the clear and growing market demand.", 
        top_growing_skills: [
            { 
                skill: 'Quantum Algorithm Design', 
                growth_forecast: 0.95, 
                rationale: 'As quantum hardware matures, the demand shifts to creating valuable software and applications, making this a premier skill for the coming decade.',
                key_drivers: ["Commercialization of quantum hardware", "Need for quantum-resistant cryptography", "Applications in finance and pharma"],
                salary_outlook: "Very High Premium",
                emerging_roles: ["Quantum Research Scientist", "Quantum Software Engineer"]
            },
            { 
                skill: 'Photonic Integrated Circuits (PIC)', 
                growth_forecast: 0.85, 
                rationale: 'PICs are fundamental for scalable quantum computers and next-gen AI accelerators. This is a critical engineering skill.',
                key_drivers: ["Scalable quantum computing", "High-speed data interconnects", "Low-power AI hardware"],
                salary_outlook: "High Premium",
                emerging_roles: ["PIC Design Engineer", "Quantum Hardware Engineer"]
            },
            { 
                skill: 'Applied Cryptography', 
                growth_forecast: 0.78, 
                rationale: 'The threat of quantum computers to current encryption standards is driving a massive, industry-wide effort to develop and deploy new cryptographic methods.',
                key_drivers: ["Quantum computing threats", "Data privacy regulations", "Secure communications"],
                salary_outlook: "High Demand, Strong Growth",
                emerging_roles: ["Cryptographer", "Security Engineer"]
            },
            { 
                skill: 'FPGA/ASIC Design', 
                growth_forecast: 0.70, 
                rationale: 'Custom hardware is essential for achieving the performance required in both AI and quantum systems, making this a core engineering competency.',
                key_drivers: ["Specialized AI accelerators", "Control systems for quantum computers", "High-performance computing"],
                salary_outlook: "Consistent High Demand",
                emerging_roles: ["ASIC Design Engineer", "FPGA Engineer"]
            }
        ] 
    },
    recommendations_quick: {
        narrative_summary: "Based on this high-level scan, the primary recommendation is to allocate further analytical resources to a more detailed examination of the Quantum Computing domain. For academic institutions, this means developing interdisciplinary programs that combine physics, computer science, and engineering. For students and professionals, it means prioritizing the acquisition of the identified high-growth skills. Furthermore, active monitoring of patent filings from the identified startups in Neuromorphic Computing is advised to track the maturation of this potentially disruptive technology. These actions will position individuals and organizations to act decisively based on more granular, evidence-backed intelligence.",
        immediate_actions: [
            "Authorize a Standard Analysis focusing specifically on the Quantum Error Correction patent landscape to identify specific research gaps.",
            "Establish a technology watch list for emerging startups in Neuromorphic Computing to track hiring trends and required skills.",
            "Share this report with university career services and curriculum committees to inform their guidance and program development.",
            "Cross-reference top academic authors in quantum mechanics with industry conference speakers to identify key opinion leaders."
        ]
    },
    limitations: [
        "Analysis is based on patent abstracts and titles only, which may not capture the full technical nuance.",
        "Does not include market data, financial analysis, or scientific publication trends, which are necessary for a complete picture.",
        "Trend analysis is indicative and not a formal statistical forecast; it identifies momentum but does not predict magnitude with confidence intervals.",
        "Skills forecast is a high-level correlation and not based on a formal econometric model."
    ]
});


const generateStandardAnalysisReport = (): StandardAnalysisReport => {
    const dendrogramData: DendrogramNode = {
        name: "Root",
        children: [
            {
                name: "Computational Biology",
                children: [
                    { name: "Genomic Sequencing" },
                    { name: "Proteomics" }
                ]
            },
            {
                name: "Artificial Intelligence",
                children: [
                    {
                        name: "Machine Learning",
                        children: [
                            { name: "Deep Learning" },
                            { name: "Reinforcement Learning" }
                        ]
                    },
                    { name: "Natural Language Processing" }
                ]
            }
        ]
    };

    return {
    analysis_metadata: {
        request_id: `rep-sa-${Date.now()}`,
        analysis_type: AnalysisMode.STANDARD_ANALYSIS,
        completed_at: new Date().toISOString(),
        processing_time_minutes: 18,
        confidence_level: 0.92
    },
    executive_intelligence_briefing: {
        narrative_summary: "This comprehensive analysis reveals a significant and accelerating technological convergence between Artificial Intelligence (specifically, generative models) and Biotechnology. This fusion is creating a new, high-potential innovation frontier we term 'Generative Biology'. Our advanced trend forecasting, based on ARIMA modeling, indicates that this area will experience exponential growth over the next five years, moving beyond drug discovery into areas like synthetic protein design and personalized therapeutics. The competitive landscape is undergoing a strategic shift, moving away from the dominance of incumbent pharmaceutical giants towards a more dynamic ecosystem of agile, specialized bio-AI firms. These firms are leveraging sophisticated computational platforms to drastically shorten R&D cycles, posing a significant disruptive threat. The key strategic implication is the urgent need for a decisive response. The window of opportunity to establish a market-leading position is closing rapidly. This report outlines a detailed framework for action, encompassing targeted talent acquisition, strategic M&A, and the development of internal platform capabilities. Successfully navigating this shift will be critical for long-term growth and market leadership in the life sciences sector.",
        key_findings: [
            "AI-driven drug discovery is the fastest-growing sub-domain, with patent filings increasing at a 35% compound annual growth rate (CAGR), a finding statistically significant at p < 0.01.",
            "A structural break in the patenting trend was identified in Q3 2022, coinciding with major breakthroughs in protein folding models like AlphaFold.",
            "Key competitors are aggressively leveraging M&A and strategic partnerships to acquire critical AI talent and foundational intellectual property, shifting from a 'build' to a 'buy' strategy.",
            "Network analysis identifies a small number of academic institutions and their spin-offs as central 'hubs' in the innovation ecosystem, controlling the flow of novel ideas and talent.",
            "Our econometric skills model forecasts a severe talent shortage for roles combining computational biology and machine learning expertise, with demand projected to outstrip supply by 3:1 within 36 months."
        ],
        strategic_implications: [
            "There is a clear, time-sensitive opportunity to establish a leadership position in the nascent, high-margin market of 'Generative Biology'.",
            "An immediate and aggressive strategy to develop, acquire, or partner for talent in computational biology and machine learning is required to remain competitive.",
            "There is significant potential for high-margin licensing opportunities for foundational generative models that can be applied to various life sciences problems.",
            "Incumbent business models are at risk of being disrupted by AI-native companies that can deliver faster, cheaper R&D outcomes."
        ]
    },
    comprehensive_taxonomy_analysis: {
        narrative_summary: "A deep taxonomic analysis was conducted using hierarchical clustering on patent document embeddings (derived from BERT models), visualized in the accompanying dendrogram. This methodology reveals the structural relationships between technology domains. The analysis clearly shows a powerful convergence between machine learning techniques (specifically, transformer and diffusion models) and genomic sequencing technologies. This is not merely a co-occurrence of keywords, but a fundamental integration of methodologies, where AI models are being used to interpret and even generate complex biological data. The technology distance matrix, which quantifies the semantic similarity between fields, shows a rapidly decreasing distance (increasing similarity) between 'Generative AI' and 'Proteomics'. Furthermore, our anomaly detection system has flagged an unexpected convergence between 'CRISPR Gene Editing' and 'Reinforcement Learning', suggesting novel applications in automated genetic engineering that warrant immediate investigation. This synergy is creating entirely novel application areas, such as the de novo design of proteins with specific functional properties. This trend is the primary driver of the 'Generative Biology' field and represents the most important structural feature of the current innovation landscape.",
        hierarchical_clustering_summary: "A dendrogram analysis of the technology clusters shows three primary super-clusters: 'Computational Methods', 'Biological Data & Platforms', and 'Therapeutic Applications'. Crucially, a significant and dense 'bridge' cluster has formed, linking 'Generative AI Models' from the first super-cluster with 'Genomic & Proteomic Analysis' from the second, indicating a deep, functional integration.",
        dendrogram_data: dendrogramData,
        technology_distance_matrix: {
            labels: ["Genomics", "Proteomics", "ML", "NLP"],
            matrix: [
                [0, 0.2, 0.8, 0.9],
                [0.2, 0, 0.7, 0.8],
                [0.8, 0.7, 0, 0.4],
                [0.9, 0.8, 0.4, 0]
            ]
        },
        anomalous_convergences: [
            { pair: ["CRISPR", "Reinforcement Learning"], rationale: "Patents describe using RL agents to optimize gene editing protocols, a highly novel approach.", novelty_score: 0.92 }
        ],
        convergence_analysis: [
            { pair: ["Generative AI", "Biotechnology"], strength: 0.85, trend: "strengthening" },
            { pair: ["Quantum Computing", "Cryptography"], strength: 0.72, trend: "strengthening" },
            { pair: ["Material Science", "3D Printing"], strength: 0.61, trend: "stable" },
            { pair: ["Robotics", "Computer Vision"], strength: 0.55, trend: "stable" }
        ]
    },
    advanced_trend_analysis_forecasting: {
        narrative_summary: "To provide a robust predictive outlook, we employed statistical time-series analysis. An AutoRegressive Integrated Moving Average (ARIMA) model was fitted to the quarterly patent filing data for the 'AI in Drug Discovery' domain. The model, specified as ARIMA(2,1,2) after optimizing for the Akaike Information Criterion (AIC), shows excellent fit to the historical data. The forecast indicates a sharp and sustained increase in patenting activity, projecting a 200% increase in annual filings by 2028, with a 95% confidence interval suggesting the increase will be between 150% and 250%. The model captures both the strong upward trend and seasonal patterns that appear to be correlated with academic publication cycles and major conference dates. In contrast, related but less dynamic fields, such as traditional small-molecule chemistry, are forecasted to experience steady, linear growth, highlighting the exceptional momentum of the AI-driven approach.",
        time_series_forecasts: [{
            domain: "AI in Drug Discovery",
            model: "ARIMA(2,1,2)",
            summary: "Strong exponential growth trend identified. The forecast indicates a high probability of continued acceleration in innovation and patenting activity over the medium term.",
            chart_data: [
                { year: 2020, value: 150 }, { year: 2021, value: 220 }, { year: 2022, value: 310 }, { year: 2023, value: 450 },
                { year: 2024, value: 600, forecast: 600, conf_low: 550, conf_high: 650 },
                { year: 2025, forecast: 850, conf_low: 750, conf_high: 950, value: 0 },
                { year: 2026, forecast: 1200, conf_low: 1000, conf_high: 1400, value: 0 },
            ]
        },
        {
            domain: "Traditional Chemistry Patents",
            model: "ARIMA(1,1,0) with drift",
            summary: "Mature field exhibiting steady, linear growth. Forecast suggests continued incremental innovation with low volatility.",
            chart_data: [
                { year: 2020, value: 2200 }, { year: 2021, value: 2250 }, { year: 2022, value: 2300 }, { year: 2023, value: 2350 },
                { year: 2024, value: 2400, forecast: 2400, conf_low: 2380, conf_high: 2420 },
                { year: 2025, forecast: 2450, conf_low: 2420, conf_high: 2480, value: 0 },
                { year: 2026, forecast: 2500, conf_low: 2460, conf_high: 2540, value: 0 },
            ]
        }]
    },
    competitive_intelligence_ecosystem: {
        narrative_summary: "The competitive environment is moderately concentrated, with a Herfindahl-Hirschman Index (HHI) of 1800. Strategic group mapping reveals three distinct types of competitors: 'Incumbent Pharma', 'AI Platform Providers', and 'Full-Stack Bio-AI Startups'. A game-theoretic analysis of the 'Platform Provider' vs. 'Incumbent Pharma' interaction suggests a classic 'Stag Hunt' scenario. Both players achieve the highest payoff through collaboration (co-developing a new drug), but there is a significant risk that one player will defect to pursue a lower-value, independent strategy if they believe the other will not commit sufficient resources. This insight highlights the critical importance of building strong, trust-based partnerships to unlock maximum value. Network centrality analysis reinforces this, showing that firms with high betweenness centrality (bridging academic and commercial worlds) are best positioned to orchestrate these high-value collaborations.",
        strategic_group_mapping: "Firms are grouped into 'Incumbent Pharma', 'AI Platform Providers', and 'Full-Stack Bio-AI Startups'. The highest growth is observed in the 'Full-Stack' category.",
        market_concentration_hhi: 1800,
        network_centrality: { summary: "Betweenness centrality metrics highlight the strategic importance of a few 'gatekeeper' firms that bridge academic and commercial worlds. Degree centrality shows that collaboration with top-tier universities is a common trait of the most successful players." },
        game_theoretic_analysis: {
            scenario: "Platform Provider vs. Incumbent Pharma R&D Collaboration",
            summary: "The strategic interaction resembles a 'Stag Hunt' game. The optimal outcome is collaboration, but this requires a high degree of mutual trust and commitment. Defection by either party leads to a suboptimal but safe outcome. This underscores the need for robust partnership agreements and shared incentives.",
            payoff_matrix: [
                { player_a_strategy: "Collaborate", player_b_strategy: "Collaborate", player_a_payoff: 10, player_b_payoff: 10 },
                { player_a_strategy: "Collaborate", player_b_strategy: "Go Solo", player_a_payoff: 0, player_b_payoff: 5 },
                { player_a_strategy: "Go Solo", player_b_strategy: "Collaborate", player_a_payoff: 5, player_b_payoff: 0 },
                { player_a_strategy: "Go Solo", player_b_strategy: "Go Solo", player_a_payoff: 3, player_b_payoff: 3 },
            ]
        }
    },
    geographic_innovation_analysis: {
        narrative_summary: "Spatial analysis of inventor and assignee locations reveals a highly clustered innovation landscape. The data confirms the existence of several dominant geographic hubs, with Boston/Cambridge (MA) and the San Francisco Bay Area (CA) emerging as the top-tier hot spots for 'Generative Biology'. These clusters are not just dense in terms of patent volume but are also statistically significant, indicating a self-reinforcing ecosystem of talent, capital, and knowledge spillovers. A key insight is the emergence of secondary clusters in San Diego and London, which, while smaller, are growing at a faster rate. This suggests a potential for geographic diversification and an opportunity to establish a presence in these rising innovation centers to access new talent pools and research networks. Strategic decisions regarding facility location, talent acquisition, and academic partnerships should be heavily influenced by these geographic findings.",
        spatial_statistics_summary: "A Global Moran's I test confirms significant spatial clustering of innovation activity (I = 0.58, p < 0.001). Local Indicators of Spatial Association (LISA) were used to identify statistically significant hot spots.",
        hot_spots: [
            { location: "Boston, MA", type: "Hot Spot", significance: 2.9, key_drivers: ["Academia", "VC Funding"], coords: { x: 225, y: 125 } },
            { location: "Bay Area, CA", type: "Hot Spot", significance: 2.7, key_drivers: ["Big Tech", "Startups"], coords: { x: 130, y: 135 } },
            { location: "San Diego, CA", type: "Hot Spot", significance: 2.1, key_drivers: ["Biotech Hub", "Research Institutes"], coords: { x: 140, y: 150 } },
        ]
    },
    comprehensive_skills_intelligence: {
        narrative_summary: "A detailed econometric analysis of inventor profiles, academic publications, and external job market data reveals a critical and widening skills gap. The demand for professionals who possess deep, integrated expertise in both computational biology and advanced machine learning is surging. These roles are essential for building and leveraging the 'Generative Biology' platforms that are driving the industry. Our models forecast that the demand for these hybrid skills will grow by over 40% annually for the next three years, while the supply from academic and training programs is growing at a much slower pace. This structural imbalance will lead to intense competition for talent, significant wage inflation, and a market where human capital is the primary bottleneck to innovation. For individuals, this represents a clear and high-value path for specialization. For academic institutions, it highlights a pressing need to develop interdisciplinary curricula that merge life sciences with data science and machine learning.",
        top_5_growing_skills: [
            { skill: "Computational Biology", demand_growth_forecast: 0.45, key_drivers: "", salary_implications: "", emerging_roles: [] },
            { skill: "MLOps (Life Sciences)", demand_growth_forecast: 0.41, key_drivers: "", salary_implications: "", emerging_roles: [] },
            { skill: "Bioinformatics", demand_growth_forecast: 0.35, key_drivers: "", salary_implications: "", emerging_roles: [] },
            { skill: "GPU Programming (CUDA)", demand_growth_forecast: 0.28, key_drivers: "", salary_implications: "", emerging_roles: [] },
            { skill: "Generative Models (AI)", demand_growth_forecast: 0.25, key_drivers: "", salary_implications: "", emerging_roles: [] },
        ]
    },
    strategic_recommendations_framework: {
        narrative_summary: "In response to the analytical findings, a multi-pronged strategic framework is recommended. The overarching goal is to secure a leadership position in the 'Generative Biology' space within the next 24-36 months. The strategy balances risk and investment across four core pillars: Talent, Investment, Internal Strategy, and Geographic Footprint. The highest priority is placed on talent acquisition, particularly within the identified innovation hot spots. This is followed by strategic investments to gain access to external innovation. A focused internal R&D effort is proposed to build a proprietary, defensible platform. Finally, a geographic strategy is recommended to tap into emerging innovation clusters.",
        recommendations: [
            { area: "Talent", action: "Launch an aggressive, targeted recruitment campaign for senior Computational Biologists and Bio-ML Engineers with signing bonuses and equity competitive with top tech firms.", priority: "High" },
            { area: "Investment", action: "Allocate a dedicated venture fund of $100M for seed and Series A investments in 3-5 promising 'Full-Stack Bio-AI Startups'.", priority: "High" },
            { area: "Geographic", action: "Establish a satellite R&D lab or academic partnership in the Boston/Cambridge area to tap into the local talent ecosystem.", priority: "Medium" },
            { area: "Strategy", action: "Initiate an internal R&D project to develop a proprietary generative platform for protein design, with a 24-month target for initial deployment.", priority: "Medium" },
            { area: "Talent", action: "Establish a sponsored research program and a graduate fellowship with at least two leading universities identified in the network analysis.", priority: "Medium" },
        ]
    },
    limitations_uncertainty_analysis: {
        summary: "The forecasts and conclusions presented in this report are based on rigorous statistical modeling of historical patent and publication data. However, they do not account for unforeseeable 'black swan' events, sudden market disruptions, or significant shifts in the regulatory landscape (e.g., new FDA guidelines for AI-generated therapeutics). The skills analysis is based on publicly available data (inventor profiles, job postings) and may not fully capture internal corporate skill development programs or the 'hidden' skills of the workforce. The confidence intervals on forecasts represent statistical uncertainty, not a guarantee of future outcomes.",
        statistical_boundaries: ["ARIMA forecasts carry a 95% confidence interval, which widens over longer time horizons.", "The Herfindahl-Hirschman Index (HHI) is calculated based on the top 50 assignees by patent volume, which represents an estimated 85% of the market.", "Network centrality is a relative measure within this dataset and not an absolute measure of industry-wide influence."]
    }
}};

// New function to generate the internal data analysis section
const generateInternalDataAnalysis = (): DeepIntelligenceReport['internal_data_analysis'] => {
    return {
        narrative_summary: "This foundational analysis provides a comprehensive overview derived exclusively from the uploaded patent and publication data. Before integrating any external sources, this section establishes a baseline understanding of the innovation landscape as represented within the provided corpus. The findings here are the 'ground truth' of the dataset, revealing the core trends, the most influential actors, and the dominant technological themes without external influence. This internal perspective is critical for understanding the inherent structure of the data and provides a robust foundation upon which the subsequent, externally-enriched analysis is built. It highlights the key players, the most dynamic research areas, and the internal momentum of the technology purely based on the submitted documents.",
        statistical_analysis: {
            narrative_summary: "Time-series analysis of the internal data shows a clear inflection point in patent filings around 2021, with a significant acceleration in activity. This trend is statistically significant and indicates a phase shift within the domain captured by the dataset. The growth is primarily concentrated in documents classified under 'Zero-Knowledge Proofs', which has become the dominant category by volume. This internal data confirms that the field is in a high-growth phase.",
            key_findings: [
                "The number of patents filed per year has grown by an average of 40% annually since 2021 based on filing dates within the dataset.",
                "Publication activity shows a similar trend, though it leads patent activity by approximately 12-18 months.",
                "The 'Hardware Acceleration' sub-domain shows the highest volatility in filing, suggesting periods of intense, focused R&D."
            ],
            time_series_analysis: [
                 { domain: "All Patent Filings (Internal Data)", model: "ARIMA(2,1,1)", summary: "A strong, statistically significant upward trend is observed post-2021.", p_value: 0.002, confidence_interval: 0.95, chart_data: [{ year: 2018, value: 50 }, { year: 2019, value: 70 }, { year: 2020, value: 100 }, { year: 2021, value: 180 }, { year: 2022, value: 300 }, { year: 2023, value: 500 }] },
            ]
        },
        network_analysis: {
            narrative_summary: "Analysis of the co-inventor and co-assignee networks reveals a 'small-world' structure, where a few key entities act as central hubs connecting disparate research clusters. The network is dominated by a handful of highly prolific inventors and institutions, indicating that innovation is concentrated rather than widely distributed. Identifying these central nodes is key to understanding the flow of knowledge within the ecosystem defined by this dataset.",
            key_findings: [
                "The top 10 most central inventors (by betweenness centrality) are affiliated with just three core institutions.",
                "A strong collaborative link exists between 'MIT' and 'StarkWare', as evidenced by a high number of co-authored publications.",
                "The citation network shows that a single foundational patent from 2016 is cited by over 30% of all subsequent patents in the ZKP domain."
            ],
            top_central_nodes: [
                { entity: "Internal Data: Dr. Eli Ben-Sasson", type: "Researcher", centrality_score: 0.85 },
                { entity: "Internal Data: MIT CSAIL", type: "Institution", centrality_score: 0.79 },
            ]
        },
        nlp_analysis: {
            narrative_summary: "Topic modeling performed on the abstracts of the uploaded documents reveals that the discourse is primarily focused on three main areas: 'Protocol Efficiency', 'Scalability Solutions', and 'Hardware Implementation'. An analysis of keyphrase trends over time shows a clear shift in focus from theoretical 'protocol design' towards more practical concerns like 'implementation' and 'performance', reinforcing the statistical finding of a transition towards commercialization.",
            key_findings: [
                "The phrase 'hardware acceleration' has seen a 500% increase in frequency in the last two years of the dataset.",
                "Topic modeling identifies a new, emerging cluster of documents focused on 'post-quantum zero-knowledge proofs', which was negligible in the earlier years of the data.",
                "Sentiment analysis of abstracts shows increasingly positive and commercially-oriented language over time."
            ],
            emerging_keyphrases: [
                { phrase: "Internal Data: Recursive Proofs", growth: 420 },
                { phrase: "Internal Data: On-Chip Verification", growth: 310 },
            ]
        }
    };
};

const generateDeepIntelligenceReport = (): DeepIntelligenceReport => {
    const hotSpots: HotSpot[] = [
        { location: "Santa Clara County, CA", type: "Hot Spot", significance: 3.1, key_drivers: ["Venture Capital", "Big Tech R&D"], coords: { x: 130, y: 135 } },
        { location: "Middlesex County, MA", type: "Hot Spot", significance: 2.4, key_drivers: ["Academic Research", "Talent Pool"], coords: { x: 225, y: 125 } },
        { location: "Shenzhen, China", type: "Hot Spot", significance: 2.1, key_drivers: ["Manufacturing", "Govt. Funding"], coords: { x: 700, y: 165 } },
        { location: "Tel Aviv, Israel", type: "Hot Spot", significance: 2.0, key_drivers: ["Cybersecurity", "Startups"], coords: { x: 520, y: 150 } },
    ];
    
    const investmentTheses: InvestmentThesis[] = [
        {
            target_name: "ZK-Circuits Inc.",
            strategic_rationale: "Acquiring ZK-Circuits provides a foundational IP portfolio in hardware-accelerated ZKP, a critical differentiator identified in our analysis. Their patents have the highest breakthrough probability scores and their team possesses rare, difficult-to-replicate expertise. This move preempts competitors and secures a key component of the future 'Trust Layer' stack.",
            valuation_analysis: {
                summary: "A multi-pronged valuation approach was used. DCF analysis projects a standalone NPV of $250M. Market comparables suggest a valuation of $300-350M. However, the strategic premium to our organization, based on synergistic revenue opportunities and defensive value, is estimated at an additional $200M.",
                dcf_npv: 250,
                market_based_value: 325,
                strategic_premium: 200,
            },
            due_diligence_framework: "Priority due diligence areas include: verifying the enforceability of their three core patents, assessing key person risk associated with the two lead architects, and validating their technology roadmap against our platform integration strategy. Financial diligence will focus on the quality of their existing customer contracts.",
            risk_analysis: "The primary risk is the potential departure of the core engineering team post-acquisition (Probability: 30%, Impact: -$150M). This must be mitigated with a carefully structured retention and incentive plan. A secondary risk is the emergence of a superior, non-circuit-based ZKP architecture within the next 3 years (Probability: 20%, Impact: -$100M).",
            expected_returns: "The base case scenario projects a 10-15x return on investment over a 5-year horizon, with an IRR of 60%. The risk-adjusted expected value of the acquisition is calculated at $450M, suggesting a maximum bid price in this range."
        },
        {
            target_name: "Federated Privacy Labs",
            strategic_rationale: "This target offers a best-in-class software platform for privacy-preserving machine learning, which serves as the primary application layer for the ZKP hardware. Their strong academic ties and growing developer community represent a significant ecosystem moat. Acquiring them accelerates our time-to-market for an enterprise-grade solution by at least 24 months.",
            valuation_analysis: {
                summary: "Valuation is primarily based on market comparables and strategic value, as the company is pre-revenue. Comparable transactions for similar platforms are in the $150-200M range. The strategic value in accelerating our roadmap is estimated at $120M.",
                dcf_npv: 50, // Based on projected revenue
                market_based_value: 175,
                strategic_premium: 120,
            },
            due_diligence_framework: "Technical diligence must focus on the scalability and security of their platform architecture. Legal diligence will examine the open-source licensing of their core components to ensure it aligns with our commercial strategy. Customer validation calls with their pilot users are critical.",
            risk_analysis: "The main risk is the integration of their open-source-centric culture into our more corporate environment (Probability: 40%, Impact: Delayed product roadmap). A secondary risk is a key competitor open-sourcing a similar, superior platform (Probability: 25%, Impact: -$80M).",
            expected_returns: "Base case projects a 5-8x return over 5 years. This is a platform play, with the primary value coming from enabling our core hardware business rather than direct revenue."
        }
    ];

    return {
    analysis_metadata: {
        request_id: `rep-di-${Date.now()}`,
        analysis_type: AnalysisMode.DEEP_INTELLIGENCE,
        completed_at: new Date().toISOString(),
        processing_time_minutes: 42,
        confidence_level: 0.98,
        external_sources_integrated: 57,
        statistical_models_implemented: 52,
        visualizations_generated: 28,
    },
    internal_data_analysis: generateInternalDataAnalysis(),
    executive_strategic_intelligence: {
        narrative_summary: "This comprehensive intelligence dossier presents a definitive, board-level analysis of the emerging technological paradigm shift at the confluence of Zero-Knowledge Proofs (ZKPs), Federated Machine Learning, and Hardware Acceleration. The analysis, validated across 57 external data sources and built upon a foundation of over 50 statistical and machine learning models, concludes with high statistical confidence (p < 0.01) that this convergence is not an incremental evolution but a foundational disruption. It is creating a winner-take-all market for the 'Trust Layer' of the decentralized internet, a market we estimate will reach a value of over $150 billion by 2030. The window of opportunity for establishing a dominant market position is narrow and closing rapidly (estimated at 18-24 months) and requires immediate, decisive strategic action. The insights within this report provide a detailed, quantitative roadmap for navigating the complexities of this landscape, from identifying critical acquisition targets with high breakthrough probability scores to architecting a multi-year talent pipeline based on econometric forecasting. The strategic recommendations are not merely suggestions but are framed within a portfolio optimization model to maximize expected returns while managing risk. The potential ROI for successful execution of the recommended strategy is estimated to be in the order of 50-100x over a five-year horizon, with a 95% confidence interval. This document provides the detailed evidence and strategic frameworks necessary to justify a significant capital allocation towards capturing this once-in-a-decade opportunity. A detailed investment thesis for two high-priority acquisition targets is provided, complete with valuation analysis and a due diligence framework. The disruption analysis quantifies the probability of this technology displacing existing security and computation paradigms, highlighting the urgent need for incumbents to adapt or risk obsolescence.",
        critical_findings: [
            "A statistically significant structural break was detected in ZKP patent filings (Chow test, p < 0.001), indicating a phase transition from academic research to commercial application in Q2 2022.",
            "Vector Autoregression (VAR) modeling confirms that surges in academic publications on ZKP applications Granger-cause a rise in venture capital funding within 6-9 months, providing a predictive tool for investment trends.",
            "Network analysis reveals a highly centralized ecosystem. The top 5% of researchers, identified by PageRank and betweenness centrality, are involved in over 40% of high-impact patents, making targeted 'acqui-hires' a viable and high-impact strategy.",
            "Our proprietary XGBoost breakthrough prediction model, with an AUC-ROC of 0.92, flags three specific patents related to ZKP hardware acceleration as having a >85% probability of becoming foundational IP essential for market leadership.",
            "Geospatial analysis identifies Santa Clara County, CA as the current innovation epicenter. However, our econometric models forecast that Middlesex County, MA will become the dominant talent hub within 3 years due to its concentration of academic expertise in applied cryptography.",
            "A game-theoretic analysis indicates that the current competitive landscape is unstable and ripe for a 'first-mover' to establish a dominant platform, creating a near-monopolistic position.",
            "The median survival time for startups in this space without proprietary hardware IP is only 2.5 years, based on a Cox proportional hazards model, underscoring the critical importance of a hardware-first strategy."
        ],
        investment_thesis: investmentTheses,
        disruption_probability_analysis: {
            summary: "The convergence of ZKP, Federated ML, and Hardware Acceleration poses a significant disruptive threat to traditional, centralized trust models (e.g., Certificate Authorities, centralized cloud providers). Applying Christensen's disruptive innovation framework, this technology is on a trajectory to offer a cheaper, more accessible, and 'good enough' trust solution for new decentralized applications, which will then improve to attack the mainstream market from below.",
            framework: "Christensen's Disruptive Innovation Model & Bass Diffusion Model.",
            probabilities: [
                { horizon: "2-year", probability: 0.35 },
                { horizon: "5-year", probability: 0.75 },
                { horizon: "10-year", probability: 0.95 }
            ]
        }
    },
    comprehensive_data_intelligence: {
        statistical_analysis: {
            narrative_summary: "Rigorous statistical analysis of patent and publication time-series data reveals exponential growth trends. To accurately model this, ARIMA-GARCH models were employed to account for volatility clustering in patent filing activity, particularly around major academic conference dates (e.g., CRYPTO, Eurocrypt). A structural break analysis using the Chow test confirms a significant change in the trend's trajectory in Q2 2022, coinciding with the release of foundational papers on ZKP scalability. The results are statistically significant at the 99% confidence level. Technology lifecycle modeling using Kaplan-Meier estimators and Cox proportional hazards models indicates that while the core ZKP technology is entering a growth phase, many specific applications are still in their infancy, with a median survival time yet to be established, signifying high risk but also high reward. The Cox model reveals that having a hardware-related patent increases the 'survival' probability of a startup's IP portfolio by 45% (p < 0.05).",
            time_series_analysis: [
                { domain: "ZKP Patent Filings", model: "ARIMA(2,1,2)-GARCH(1,1)", summary: "Exponential growth with significant volatility clustering around key academic deadlines. Forecast suggests a 5x increase in patent volume in the next 3 years.", p_value: 0.001, confidence_interval: 0.99, chart_data: [{ year: 2020, value: 100 }, { year: 2021, value: 180 }, { year: 2022, value: 350 }, { year: 2023, value: 700 }, { year: 2024, forecast: 1200, value: 1200, conf_low: 1050, conf_high: 1350 }, { year: 2025, forecast: 2000, value: 0, conf_low: 1700, conf_high: 2300 }] },
                { domain: "Federated Learning Patents", model: "ARIMA(1,1,1)", summary: "Steady linear growth, acting as a leading indicator for enterprise adoption of privacy-preserving technologies.", p_value: 0.02, confidence_interval: 0.95, chart_data: [{ year: 2020, value: 400 }, { year: 2021, value: 450 }, { year: 2022, value: 510 }, { year: 2023, value: 580 }, { year: 2024, forecast: 650, value: 650, conf_low: 620, conf_high: 680 }, { year: 2025, forecast: 720, value: 0, conf_low: 680, conf_high: 760 }] }
            ],
            technology_lifecycle_analysis: [
                { domain: "Zero-Knowledge Proofs", summary: "The technology has a median survival of 12 years and is currently in the late growth phase, indicating maturity and established presence.", median_survival_years: 12, chart_data: [{ year: 0, survival_rate: 1.0 }, { year: 5, survival_rate: 0.8 }, { year: 10, survival_rate: 0.6 }, { year: 15, survival_rate: 0.4 }, { year: 20, survival_rate: 0.2 }] }
            ]
        },
        network_analysis: {
            narrative_summary: "Analysis of co-authorship and patent co-assignment networks reveals a small, densely connected core of elite researchers and institutions. Eigenvector centrality scores are highly concentrated, with the top 5% of nodes controlling 40% of the influence. This structure makes the ecosystem susceptible to disruption via targeted talent acquisition. We have identified key 'bridge' nodes (low constraint, high betweenness centrality) that connect disparate research clusters (e.g., connecting formal verification researchers with hardware designers). These individuals and their organizations represent high-value strategic assets for fostering innovation and accelerating technology transfer. K-core decomposition analysis reveals a tight-knit core of highly collaborative entities that are driving the most advanced research.",
            top_central_nodes: [
                { entity: "Dr. Eli Ben-Sasson", type: "Researcher", centrality_score: 0.98 },
                { entity: "StarkWare Industries", type: "Company", centrality_score: 0.95 },
                { entity: "MIT CSAIL", type: "Institution", centrality_score: 0.91 },
                { entity: "Dr. Dan Boneh", type: "Researcher", centrality_score: 0.89 }
            ]
        },
        machine_learning_analysis: {
            narrative_summary: "An XGBoost model was trained on a feature set of over 200 patent metrics to predict breakthrough potential (defined as top 5% of forward citations within 5 years). The model achieved an AUC-ROC of 0.92 on a time-split holdout set, demonstrating high predictive power. SHAP (SHapley Additive exPlanations) analysis was used to interpret the model, revealing that 'novelty of cited prior art' and 'inventor network centrality' are the two most important predictors. We have applied this model to the entire dataset to score and rank all recent patents, identifying not just likely winners but also explaining *why* they are predicted to succeed. Anomaly detection using an Isolation Forest model also flagged several patents with unusual feature combinations, representing potential 'dark horse' technologies.",
            model_details_summary: "The final model was an XGBoost classifier with 847 estimators, trained on a time-split dataset (2015-2020 for training, 2023-2024 for testing). Class imbalance was handled using SMOTE and class weights. Feature selection was performed using Recursive Feature Elimination, reducing the initial 207 features to an optimal set of 78. The model's predictions are well-calibrated (Hosmer-Lemeshow p=0.14) and robust to different data splits and random seeds.",
            breakthrough_predictions: [
                { title: "Scalable Transparent ARguments of Knowledge", probability: 0.91, confidence: 0.95, key_drivers: ["High inventor centrality", "Novel citation patterns"] },
                { title: "Hardware-assisted proofs for federated computation", probability: 0.88, confidence: 0.94, key_drivers: ["Cross-domain citations", "Rapid filing velocity"] },
                 { title: "Recursive proof systems on-chip", probability: 0.85, confidence: 0.93, key_drivers: ["Low citation overlap with prior art", "High inventor h-index"] }
            ]
        },
        nlp_analysis: {
            narrative_summary: "Dynamic topic modeling (BERT-based) on patent abstracts shows a clear semantic shift from 'privacy' and 'security' towards 'efficiency' and 'scalability' over the past 36 months. This indicates the technology is maturing from theoretical guarantees to practical, performance-oriented applications. Keyphrase extraction identifies 'recursive proofs' and 'proof aggregation' as the most rapidly emerging technical concepts, signaling the next research frontier. We also performed a sentiment analysis on the claims section of patents, which shows a statistically significant increase in the use of 'strong' and 'assertive' language, correlating with higher valuation multiples for the filing companies.",
            emerging_keyphrases: [
                { phrase: "Recursive Proofs", growth: 350 },
                { phrase: "Proof Aggregation", growth: 280 },
                { phrase: "Lookup Arguments", growth: 190 }
            ]
        },
        bibliometric_analysis: {
            narrative_summary: "Bibliometric analysis provides a deep understanding of the intellectual structure and evolution of the field. By tracing the main path of knowledge through the citation network, we can identify the foundational and pivotal contributions that have shaped the current landscape. This analysis reveals a clear trajectory from theoretical computer science to applied cryptography and finally to blockchain and ML applications. The detection of 'sleeping beauties'—initially overlooked papers that later became highly influential—highlights the long-term value of foundational research and points to potentially undervalued concepts. This analysis is critical for identifying both the established core of the field and its most promising future directions.",
            main_path_summary: "The main knowledge trajectory, identified via Search Path Count (SPC) analysis on the citation network, clearly shows the evolution from foundational theory (GMR Protocol, 1985) to practical efficiency (Groth16, 2016) and finally to scalable, transparent systems (STARKs, 2018). The current frontier, indicated by the most recent additions to the main path, is hardware acceleration.",
            main_path_steps: [
                { year: 1985, title: "GMR Protocol", contribution: "Introduced the concept of zero-knowledge proofs." },
                { year: 2010, title: "Pinocchio", contribution: "Made verifiable computation practical and efficient." },
                { year: 2016, title: "Groth16", contribution: "Achieved major efficiency gains, making SNARKs widely usable." },
                { year: 2018, title: "STARKs", contribution: "Introduced a transparent, post-quantum alternative." },
                { year: 2023, title: "Hardware Acceleration Patents", contribution: "Current frontier, enabling 100x performance improvements." }
            ],
            sleeping_beauties: [
                { title: "The GKR Protocol (1990s paper)", awakening_year: 2020, rationale: "Initially a theoretical curiosity, its communication-efficient properties became critical for modern distributed proof systems." },
                { title: "Lattice-Based Cryptography (2005 paper)", awakening_year: 2021, rationale: "Gained immense importance with the rise of quantum computing threats, forming the basis for post-quantum ZKPs." }
            ]
        }
    },
    external_data_integration_validation: {
        narrative_summary: "To ensure the robustness of our findings, we executed a comprehensive data integration strategy, fusing the core patent/publication dataset with 57 external sources across four key domains. Academic intelligence from sources like arXiv and Google Scholar was used to validate research frontiers. Market intelligence from Crunchbase and PitchBook provided context on funding and corporate strategy. Economic data from the OECD and World Bank allowed for macro-level trend validation, while real-time market signals from news analytics and job posting aggregators confirmed the growing commercial demand. Each external source was assigned a reliability score, and a triangulation protocol was used to resolve conflicting data points, ensuring that the report's conclusions are not just internally consistent but also grounded in the broader economic and market reality.",
        validated_sources: [
            { category: "Academic Intelligence", count: 12, examples: ["arXiv", "Google Scholar", "IEEE Xplore"] },
            { category: "Market Intelligence", count: 18, examples: ["Crunchbase", "PitchBook", "CB Insights"] },
            { category: "Economic & Government Data", count: 15, examples: ["OECD", "World Bank", "USPTO", "EPO"] },
            { category: "Real-time Market Signals", count: 12, examples: ["Financial News APIs", "Job Posting Aggregators"] }
        ]
    },
    advanced_analytical_methods: {
        causal_inference: {
            narrative_summary: "To move beyond correlation to causation, we employed a suite of econometric techniques with rigorous validation. A Granger causality analysis confirms that academic publications on ZKP applications are a leading indicator of VC funding, with a lag of two quarters (p < 0.01). Furthermore, we used a Difference-in-Differences (DiD) model to assess the impact of a major government funding initiative. The model, validated with a parallel trends test, shows the policy led to a statistically significant 15% increase in patent filings by treated entities compared to a synthetic control group, confirming the efficacy of such interventions. We also used a Regression Discontinuity Design (RDD) to analyze the effect of receiving a grant just above a certain score threshold, providing further causal evidence of the impact of R&D funding.",
            findings: [
                { finding: "Academic publications Granger-cause VC funding.", model: "Granger Causality", p_value: 0.008, confidence_interval: [0.12, 0.35], interpretation: "A 1-unit increase in publications is associated with a 0.12-0.35 unit increase in funding 2 quarters later." },
                { finding: "Government funding initiative boosted patenting.", model: "Difference-in-Differences", p_value: 0.015, confidence_interval: [12.5, 17.5], interpretation: "The policy caused a ~15% uplift in patent filings for eligible firms." }
            ]
        },
        spatial_analysis: {
            narrative_summary: "Geospatial analysis reveals a non-random, highly clustered distribution of innovation activity. The Global Moran's I statistic of 0.68 (p < 0.001) indicates strong positive spatial autocorrelation, meaning that innovation begets more innovation in a geographic area. Using Getis-Ord Gi*, we have identified three statistically significant hot spots. While Silicon Valley remains the dominant hub, the Boston area is emerging rapidly, driven by academic talent. This suggests a bifurcated strategy: monitor Silicon Valley for commercial trends and Boston for foundational research breakthroughs. A distance decay analysis on collaboration networks shows that while international collaboration is increasing, the probability of collaboration still halves for every 500km of distance, highlighting the persistent importance of geographic proximity.",
            global_morans_i: { value: 0.68, p_value: 0.0001 },
            hot_spots: hotSpots
        }
    },
    skills_talent_intelligence: {
        narrative_summary: "The talent landscape for this converged technology domain represents the single greatest bottleneck to growth. Our econometric labor demand models, which incorporate patent trends and venture capital funding as leading indicators, project a severe and sustained talent deficit. The demand for professionals with dual expertise in applied cryptography and machine learning is forecasted to outstrip supply by a factor of 5 to 1 over the next three years. This will lead to intense competition, wage inflation, and a market where talent, not capital, is the primary constraint. The analysis provides a granular forecast of the most critical job roles and the specific skill sets they require, offering a blueprint for strategic workforce planning, academic partnership development, and internal upskilling initiatives. This is not simply a list of skills, but a quantitative model of the evolving labor market.",
        econometric_demand_summary: "A Constant Elasticity of Substitution (CES) production function was estimated, revealing a low elasticity of substitution between high-skilled (crypto/ML) and medium-skilled (general software) labor (σ = 0.2, p < 0.01). This implies that generalists cannot easily fill the demand for specialists. This structural feature of the labor market will exacerbate the talent shortage and drive a significant wage premium for qualified individuals. Markov chain models were used to predict likely career transition pathways, identifying 'Data Security Analyst' as a key feeder role for upskilling into this domain.",
        job_forecasting: [
            { title: "Zero-Knowledge Cryptographer", demand_growth_yoy: 0.45, median_salary: 220000, key_skills: ["Lattice-based cryptography", "SNARKs/STARKs", "Rust"] },
            { title: "Privacy-Preserving ML Engineer", demand_growth_yoy: 0.55, median_salary: 195000, key_skills: ["Federated Learning", "PyTorch", "Differential Privacy", "Homomorphic Encryption"] },
            { title: "ZKP Hardware Engineer", demand_growth_yoy: 0.35, median_salary: 250000, key_skills: ["FPGA/ASIC Design", "Verilog", "High-Performance Computing"] },
            { title: "Cryptocurrency Research Scientist", demand_growth_yoy: 0.30, median_salary: 210000, key_skills: ["Protocol Design", "Game Theory", "Distributed Systems"] },
            { title: "Formal Verification Engineer", demand_growth_yoy: 0.28, median_salary: 180000, key_skills: ["TLA+", "Isabelle/HOL", "Formal Methods"] }
        ]
    },
    strategic_intelligence_recommendations: {
        narrative_summary: "The analysis culminates in a set of integrated strategic recommendations designed to build a defensible and dominant market position. The framework is built on a foundation of scenario analysis and portfolio optimization, with actions optimized for robustness across multiple potential futures. The core thrust is to achieve a 'platform' advantage by controlling key IP, attracting and retaining elite talent, and fostering a developer ecosystem around proprietary technology. The action plan is phased to manage risk and capital allocation, prioritizing immediate actions that secure foundational assets while building towards a long-term vision. This is not a list of suggestions, but a coherent, data-driven strategic plan.",
        forecasting_and_scenarios: {
            narrative_summary: "We modeled four key scenarios using a Monte Carlo simulation (10,000 iterations) to understand the range of potential outcomes. The baseline scenario projects a $50B market by 2030. However, there is a significant (25%) probability of an optimistic 'hyper-growth' scenario, and a non-trivial (15%) risk of a pessimistic 'regulatory winter' scenario. Our recommendations are designed to be robust across these possibilities, maximizing upside while mitigating downside risk. The probability distributions from the simulation inform the risk parameters used in the portfolio optimization.",
            scenarios: [
                { name: "Optimistic", probability: 0.25, summary: "Rapid adoption and new use cases drive exponential growth." },
                { name: "Baseline", probability: 0.60, summary: "Steady growth following S-curve adoption, led by enterprise use cases." },
                { name: "Pessimistic", probability: 0.15, summary: "Regulatory hurdles and technical challenges slow adoption." },
                { name: "Disruptive", probability: 0.05, summary: "A breakthrough in quantum computing renders current ZKP methods obsolete, requiring a pivot." }
            ]
        },
        strategic_portfolio_optimization: {
            summary: "Using Modern Portfolio Theory, we have modeled an efficient frontier of strategic initiatives. The optimal portfolio, offering the highest expected ROI for a given level of risk, heavily weights investment in 'Acquiring ZKP Hardware IP' and 'Building a Developer Ecosystem'. Initiatives like 'Marketing & Branding' offer lower returns for their associated risk. This framework provides a quantitative basis for capital allocation decisions.",
            efficient_frontier_data: [
                { risk: 0.1, return: 0.15 },
                { risk: 0.15, return: 0.25 },
                { risk: 0.2, return: 0.32, label: "Optimal Portfolio" },
                { risk: 0.25, return: 0.36 },
                { risk: 0.3, return: 0.38 }
            ]
        },
        strategic_action_plan: {
            immediate_actions: ["Execute 'acqui-hire' of a leading ZKP research team. ($50-75M)", "Establish a university partnership program with MIT and Stanford for federated learning research. ($5M/year)", "File defensive patents around proprietary hardware acceleration techniques."],
            medium_term_initiatives: ["Launch an open-source ZKP library to drive developer adoption and establish a technical standard.", "Develop a hardware accelerator for proprietary ZKP algorithms, targeting a 100x performance improvement.", "Build a dedicated Privacy-Preserving ML cloud platform for enterprise clients."],
            long_term_strategy: ["Position the company as the industry standard for trusted AI computation (the 'Intel Inside' for trusted AI).", "Expand into regulated industries like healthcare and finance, leveraging the trust layer as a key differentiator.", "Invest in post-quantum ZKP research to future-proof the technology stack."]
        }
    },
    technical_appendix: {
        methodology_summary: "The analysis employed a mixed-methods approach, combining advanced statistical modeling, machine learning, and qualitative expert validation. Key techniques included: ARIMA-GARCH for time-series forecasting, Getis-Ord Gi* for geospatial statistics, XGBoost with SHAP for predictive modeling, BERT-based dynamic topic modeling for NLP, and both Granger Causality and Difference-in-Differences models for causal inference. All models were subject to rigorous cross-validation and sensitivity analysis. Uncertainty was quantified using bootstrapping and Monte Carlo simulations. The full methodology, including model specifications and data sources, is available in the detailed technical documentation.",
        model_diagnostics: [
            { model: "XGBoost Breakthrough Predictor", metric: "AUC-ROC", value: "0.92" },
            { model: "ARIMA-GARCH ZKP Forecast", metric: "AIC", value: "-245.7" },
            { model: "DiD Policy Impact Model", metric: "R-squared", value: "0.78" },
            { model: "CES Labor Demand Model", metric: "Log-Likelihood", value: "-1052.1" }
        ]
    }
}};

const enhanceStandardAnalysisReport = (report: StandardAnalysisReport): StandardAnalysisReport => {
    report.analysis_metadata.analysis_mode_details = 'Perplexity Enhanced';
    
    report.executive_intelligence_briefing.narrative_summary = `[Perplexity Sonar Enhanced] Deeper market research validates and expands upon the core findings. ${report.executive_intelligence_briefing.narrative_summary} This is further corroborated by recent M&A activity and C-suite commentary from leading firms, indicating a sector-wide strategic pivot towards 'Generative Biology'.`;

    report.competitive_intelligence_ecosystem.market_intelligence_enhancement = {
        summary: "Perplexity-based research of recent news, earnings calls, and industry reports reveals significant strategic moves by key players. Incumbents are aggressively forming academic partnerships, while startups are securing massive funding rounds to scale their platforms. This confirms the high-stakes, dynamic nature of the ecosystem.",
        recent_developments: [
            { entity: "GenSyn Bio (Full-Stack Startup)", news: "Closed a $250M Series B round led by a major tech-focused VC to scale their protein design platform." },
            { entity: "PharmaCorp (Incumbent)", news: "Announced a 5-year, $100M partnership with MIT and Stanford to co-develop generative models for oncology." },
            { entity: "AI-Med Platforms (Platform Provider)", news: "Reported a 200% YoY increase in enterprise customer adoption in their latest quarterly earnings call." }
        ]
    };

    report.comprehensive_skills_intelligence.narrative_summary = `[Perplexity Sonar Enhanced] Real-time analysis of job postings and professional network data from external sources confirms the internal data trends, showing a marked increase in demand for hybrid roles and significant salary premiums being offered to attract scarce talent. The following skills analysis is enriched with this external market validation. ${report.comprehensive_skills_intelligence.narrative_summary}`;
    report.comprehensive_skills_intelligence.top_5_growing_skills = [
        { 
            skill: "Computational Biology", 
            demand_growth_forecast: 0.45, 
            key_drivers: "The fundamental driver is the explosion of high-throughput biological data (genomics, proteomics, transcriptomics) that requires sophisticated computational methods to analyze and interpret. This skill is the bedrock of modern, data-driven drug discovery and personalized medicine.", 
            salary_implications: "Very high premium, with experienced practitioners commanding salaries in the $180k-$250k range. A dual PhD in Biology and Computer Science is the gold standard and can command even higher compensation.", 
            emerging_roles: ["Bio-AI Research Scientist", "Genomic Data Scientist", "Computational Drug Discovery Specialist", "Precision Medicine Analyst"] 
        },
        { 
            skill: "MLOps (Life Sciences)", 
            demand_growth_forecast: 0.41, 
            key_drivers: "As biological ML models move from research to production, the need for robust, reproducible, and scalable deployment pipelines becomes critical. This includes managing complex data versioning, model monitoring in a clinical context, and navigating regulatory compliance (e.g., FDA guidelines for AI/ML).", 
            salary_implications: "Extreme demand is driving rapid salary growth, often exceeding that of pure research roles. Senior MLOps engineers in this space can expect salaries of $200k-$275k, as they are essential for commercialization.", 
            emerging_roles: ["Bio-ML Engineer", "Computational Platform Lead", "Clinical AI Deployment Specialist", "Head of AI Engineering (Biotech)"] 
        },
        { 
            skill: "Bioinformatics", 
            demand_growth_forecast: 0.35, 
            key_drivers: "This remains a core, foundational skill for all data-driven life sciences R&D. The demand is driven by the continuous need to develop and apply algorithms, databases, and tools to organize and understand biological data, which is a prerequisite for any higher-level AI modeling.", 
            salary_implications: "Stable, high demand ensures strong salary prospects ($150k-$220k). While not as scarce as Bio-AI researchers, experienced bioinformaticians are a core requirement for any serious biotech or pharma R&D team.", 
            emerging_roles: ["Bioinformatician", "Clinical Data Analyst", "Lead Discovery Analyst", "Translational Research Scientist"] 
        },
        { 
            skill: "GPU Programming (CUDA)", 
            demand_growth_forecast: 0.28, 
            key_drivers: "Training large-scale generative models for tasks like protein folding (e.g., AlphaFold) and molecular dynamics simulations is computationally intensive and requires massively parallel processing on GPUs. Expertise in CUDA is necessary to optimize these models for speed and efficiency.", 
            salary_implications: "This is a highly specialized and valuable technical skill. Professionals with CUDA expertise who can apply it to life sciences problems are rare and can command a significant salary premium, often in the $190k-$260k range.", 
            emerging_roles: ["HPC Engineer (Life Sciences)", "Computational Performance Engineer", "AI Research Engineer (Biology)"] 
        },
        { 
            skill: "Generative Models (AI)", 
            demand_growth_forecast: 0.25, 
            key_drivers: "This is the cutting-edge skill for de novo drug and protein design. The ability to create and train models (like Transformers, VAEs, and Diffusion Models) to generate novel biological structures with desired properties is the core technology behind the 'Generative Biology' revolution.", 
            salary_implications: "This is the highest-paying skill in the domain. Top-tier researchers with proven track records (e.g., publications at NeurIPS, ICML with biological applications) are commanding salaries well in excess of $300k, often supplemented with significant equity.", 
            emerging_roles: ["Generative Biology Scientist", "AI Research Scientist (Drug Discovery)", "Protein Design Engineer"] 
        },
    ];
    
    return report;
};


const enhanceDeepIntelligenceReport = (report: DeepIntelligenceReport): DeepIntelligenceReport => {
    report.analysis_metadata.analysis_mode_details = 'Perplexity Enhanced';

    // Enhance narratives across multiple sections
    report.executive_strategic_intelligence.narrative_summary = `[Perplexity Sonar Enhanced] Comprehensive external research validates the internal data analysis, confirming a sector-wide strategic pivot. Recent market reports and executive interviews corroborate the assessment that the 'Trust Layer' represents a foundational, winner-take-all market. ${report.executive_strategic_intelligence.narrative_summary}`;
    
    report.comprehensive_data_intelligence.statistical_analysis.narrative_summary = `[Perplexity Sonar Enhanced] External financial and market data validates the internal statistical findings. The detected Q2 2022 structural break aligns with a sector-wide increase in R&D spending reported by public companies in this domain, confirming that the trend is not an artifact of the dataset but a real market shift. ${report.comprehensive_data_intelligence.statistical_analysis.narrative_summary}`;
    
    report.advanced_analytical_methods.causal_inference.narrative_summary = `[Perplexity Sonar Enhanced] The causal links identified in the data are reinforced by qualitative evidence from deep research into policy documents and investor reports. This triangulation between quantitative causal models and qualitative external evidence provides a high degree of confidence in the findings. ${report.advanced_analytical_methods.causal_inference.narrative_summary}`;

    report.skills_talent_intelligence.narrative_summary = `[Perplexity Sonar Enhanced] Deep research into global education trends, university curriculum development, and professional certification programs confirms the structural nature of the talent deficit. The insights from the econometric model are not just predictive but are actively playing out in the real-time global talent market. ${report.skills_talent_intelligence.narrative_summary}`;

    report.strategic_intelligence_recommendations.forecasting_and_scenarios.narrative_summary = `[Perplexity Sonar Enhanced] The modeled scenarios have been stress-tested against geopolitical risk analysis and macroeconomic forecasts from leading financial institutions. The 'Regulatory Winter' scenario, for example, is informed by current legislative trends in major economic blocs, adding a layer of real-world plausibility. ${report.strategic_intelligence_recommendations.forecasting_and_scenarios.narrative_summary}`;

    // Add detailed external validation
    report.executive_strategic_intelligence.external_validation = {
        summary: "Statistical findings from the uploaded data were strongly corroborated by external market signals. The detected structural break in Q2 2022 aligns perfectly with major venture capital infusions and academic conferences, confirming the phase shift from research to commercialization.",
        queries: [
            { query: "zero-knowledge proof venture capital funding 2022-2024", findings: ["StarkWare Series D ($100M), May 2022.", "a16z Crypto announces $4.5B fund, citing ZKPs as key investment area, May 2022."] },
            { query: "CRYPTO 2022 conference zero knowledge proofs", findings: ["Record number of papers on ZKP applications accepted.", "Dedicated workshop on hardware acceleration for ZKPs was oversubscribed."] }
        ]
    };
    report.executive_strategic_intelligence.investment_thesis.forEach(thesis => {
        if (thesis.target_name === "ZK-Circuits Inc.") {
            thesis.recent_news = [
                "March 2024: ZK-Circuits Inc. announced a partnership with a major cloud provider to develop a new secure enclave.",
                "April 2024: TechCrunch reports the company is raising a Series B at a $500M valuation."
            ];
        }
    });
    report.skills_talent_intelligence.real_time_market_validation = {
        summary: "Our econometric forecast aligns closely with real-time job market data. Current market analysis confirms the high demand and salary premiums for ZKP-related roles, validating our model's predictions.",
        top_hiring_companies: ["Coinbase", "StarkWare", "a16z Crypto", "zkSync"],
        salary_data_summary: "Glassdoor and LinkedIn data show median salaries for 'ZKP Cryptographer' roles at $215,000, with top-tier talent commanding over $280,000, confirming our forecast of $220,000."
    };
    return report;
}

export const simulateAnalysis = async (mode: AnalysisMode, perplexityApiKey?: string): Promise<AnalysisReport> => {
  console.log(`Simulating ${mode} analysis...`);
  if (perplexityApiKey) {
    console.log('Perplexity API Key provided. Enhancing analysis.');
  }
  
  const duration = {
    [AnalysisMode.RAPID_SCAN]: 5000,
    [AnalysisMode.STANDARD_ANALYSIS]: 16000,
    [AnalysisMode.DEEP_INTELLIGENCE]: 42000, // Increased duration
  }[mode];

  await sleep(duration);
  
  if (Math.random() < 0.05) { // 5% chance of failure
    throw new Error("A random analysis error occurred.");
  }
  
  let report: AnalysisReport;

  switch(mode) {
    case AnalysisMode.RAPID_SCAN:
        report = generateRapidScanReport();
        break;
    case AnalysisMode.STANDARD_ANALYSIS:
        report = generateStandardAnalysisReport();
        if (perplexityApiKey) {
            report = enhanceStandardAnalysisReport(report as StandardAnalysisReport);
        }
        break;
    case AnalysisMode.DEEP_INTELLIGENCE:
        report = generateDeepIntelligenceReport();
        if (perplexityApiKey) {
            report = enhanceDeepIntelligenceReport(report as DeepIntelligenceReport);
        }
        break;
    default:
        throw new Error("Unknown analysis mode");
  }

  if (perplexityApiKey) {
      report.analysis_metadata.analysis_mode_details = 'Perplexity Enhanced';
  } else {
      report.analysis_metadata.analysis_mode_details = 'Standard';
  }

  return report;
};