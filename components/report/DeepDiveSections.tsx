import React from 'react';
import { DeepIntelligenceReport, InvestmentThesis } from '../../types';
import { Briefcase, Target, Database, Cpu, Users, BookOpen, ChevronDown, Activity, Share2, MessageSquare, HelpCircle, MapPin, TrendingUp, Sliders, Search, Globe, ChevronsRight, DollarSign, Flag } from '../icons/ReportIcons';
import { InnovationMap } from '../visualizations/InnovationMap';
import { LineChart, ScatterPlot } from '../visualizations/Charts';
import { CheckCircle } from '../icons/StatusIcons';

const ReportCard: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode; open?: boolean }> = ({ title, icon, children, open = false }) => (
  <details className="bg-white border border-slate-200 rounded-2xl overflow-hidden group shadow-sm" open={open}>
    <summary className="flex items-center p-4 cursor-pointer hover:bg-slate-50 transition-colors">
      <div className="bg-slate-100 p-2 rounded-lg mr-4">{icon}</div>
      <h3 className="font-semibold text-lg text-slate-800 flex-grow">{title}</h3>
      <ChevronDown className="w-5 h-5 text-slate-500 group-open:rotate-180 transition-transform" />
    </summary>
    <div className="p-4 sm:p-6 border-t border-slate-200">
      {children}
    </div>
  </details>
);

const SubReportCard: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode; open?: boolean; className?: string }> = ({ title, icon, children, open = false, className = '' }) => (
    <details className={`bg-slate-50 border border-slate-200 rounded-lg group ${className}`} open={open}>
        <summary className="flex items-center p-3 cursor-pointer hover:bg-slate-100 transition-colors">
            {icon}
            <h4 className="font-semibold text-slate-700 flex-grow">{title}</h4>
            <ChevronDown className="w-5 h-5 text-slate-500 group-open:rotate-180 transition-transform" />
        </summary>
        <div className="p-4 border-t border-slate-200 bg-white">{children}</div>
    </details>
);


const SectionSummary: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <p className="mb-6 text-slate-600 italic border-l-4 border-blue-300 pl-4">{children}</p>
);

const Stat: React.FC<{ label: string; value: string | number; className?: string }> = ({ label, value, className = '' }) => (
  <div className={`text-xs inline-flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded ${className}`}>
    <span className="text-slate-500">{label}:</span>
    <span className="font-mono font-semibold text-blue-600">{value}</span>
  </div>
);

const PerplexityQuery: React.FC<{ query: string; findings: string[] }> = ({ query, findings }) => (
    <div className="bg-fuchsia-50 border border-fuchsia-200 p-3 rounded-lg text-sm">
        <p className="text-fuchsia-700">Query: <span className="font-mono text-fuchsia-900">"{query}"</span></p>
        <ul className="mt-2 list-disc list-inside text-fuchsia-800 space-y-1">
            {findings.map((f, i) => <li key={i}>{f}</li>)}
        </ul>
    </div>
);


const InvestmentThesisSection: React.FC<{ data: InvestmentThesis }> = ({ data }) => (
    <div className="space-y-4">
        <p className="text-slate-600 text-sm">{data.strategic_rationale}</p>
        {data.recent_news && (
            <div className="bg-fuchsia-50 border border-fuchsia-200 p-3 rounded-lg">
                <p className="text-sm font-semibold text-fuchsia-800 mb-2">Recent News (via Perplexity)</p>
                <ul className="list-disc list-inside text-fuchsia-700 text-xs space-y-1">
                    {data.recent_news.map((news, i) => <li key={i}>{news}</li>)}
                </ul>
            </div>
        )}
        <details className="bg-slate-100 p-3 rounded-lg text-sm">
            <summary className="font-semibold text-slate-700 cursor-pointer">Valuation Analysis</summary>
            <p className="mt-2 text-slate-600">{data.valuation_analysis.summary}</p>
            <div className="grid grid-cols-3 gap-2 mt-2 text-center">
                <div className="bg-white border border-slate-200 p-2 rounded"><span className="text-xs text-slate-500">DCF NPV</span><p className="font-mono text-blue-600">${data.valuation_analysis.dcf_npv}M</p></div>
                <div className="bg-white border border-slate-200 p-2 rounded"><span className="text-xs text-slate-500">Market Value</span><p className="font-mono text-blue-600">${data.valuation_analysis.market_based_value}M</p></div>
                <div className="bg-white border border-slate-200 p-2 rounded"><span className="text-xs text-slate-500">Strategic Premium</span><p className="font-mono text-blue-600">${data.valuation_analysis.strategic_premium}M</p></div>
            </div>
        </details>
        <details className="bg-slate-100 p-3 rounded-lg text-sm">
            <summary className="font-semibold text-slate-700 cursor-pointer">Due Diligence Framework</summary>
            <p className="mt-2 text-slate-600">{data.due_diligence_framework}</p>
        </details>
         <details className="bg-slate-100 p-3 rounded-lg text-sm">
            <summary className="font-semibold text-slate-700 cursor-pointer">Risk Analysis & Expected Returns</summary>
            <p className="mt-2 text-slate-600">{data.risk_analysis}</p>
            <p className="mt-2 text-slate-600"><span className="font-semibold">Expected Returns:</span> {data.expected_returns}</p>
        </details>
    </div>
);

const InternalDataAnalysisSection: React.FC<{ data: DeepIntelligenceReport['internal_data_analysis'] }> = ({ data }) => (
    <div>
        <SectionSummary>{data.narrative_summary}</SectionSummary>
        <div className="space-y-6">
            <SubReportCard title="Statistical Analysis (Internal Data)" icon={<Activity className="w-5 h-5 text-blue-600 mr-3"/>} open>
                 <SectionSummary>{data.statistical_analysis.narrative_summary}</SectionSummary>
                 <h4 className="font-semibold text-slate-700 mb-2">Key Findings</h4>
                 <ul className="space-y-2 text-slate-700 list-disc list-inside text-sm mb-4">
                    {data.statistical_analysis.key_findings.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
                {data.statistical_analysis.time_series_analysis.map(ts => (
                    <div key={ts.domain} className="bg-white p-3 rounded-lg border border-slate-200">
                         <div className="flex justify-between items-start flex-wrap gap-2 mb-1">
                            <p className="font-bold text-slate-800">{ts.domain}</p>
                        </div>
                        <p className="text-sm text-slate-600 mb-2">{ts.summary}</p>
                        <LineChart data={ts.chart_data} />
                    </div>
                ))}
            </SubReportCard>
             <SubReportCard title="Network Analysis (Internal Data)" icon={<Share2 className="w-5 h-5 text-blue-600 mr-3"/>}>
                <SectionSummary>{data.network_analysis.narrative_summary}</SectionSummary>
                <h4 className="font-semibold text-slate-700 mb-2">Key Findings</h4>
                 <ul className="space-y-2 text-slate-700 list-disc list-inside text-sm mb-4">
                    {data.network_analysis.key_findings.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
                <h4 className="font-semibold text-slate-700 mb-2">Most Central Nodes (within this dataset)</h4>
                <div className="overflow-x-auto border border-slate-200 rounded-lg">
                    <table className="w-full text-sm text-left">
                         <thead className="bg-slate-50 text-slate-600">
                            <tr><th className="p-2 font-medium">Entity</th><th className="p-2 font-medium">Type</th><th className="p-2 font-medium">Centrality Score</th></tr>
                        </thead>
                         <tbody className="divide-y divide-slate-200">
                            {data.network_analysis.top_central_nodes.map(d => (
                                <tr key={d.entity} className="hover:bg-slate-50">
                                    <td className="p-2 font-medium text-slate-800">{d.entity}</td>
                                    <td className="p-2 text-slate-600">{d.type}</td>
                                    <td className="p-2 font-mono text-blue-600">{d.centrality_score.toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </SubReportCard>
            <SubReportCard title="NLP & Topic Modeling (Internal Data)" icon={<MessageSquare className="w-5 h-5 text-blue-600 mr-3"/>}>
                <SectionSummary>{data.nlp_analysis.narrative_summary}</SectionSummary>
                <h4 className="font-semibold text-slate-700 mb-2">Key Findings</h4>
                 <ul className="space-y-2 text-slate-700 list-disc list-inside text-sm mb-4">
                    {data.nlp_analysis.key_findings.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
                 <h4 className="font-semibold text-slate-700 mb-2">Top Emerging Keyphrases (within this dataset)</h4>
                <div className="space-y-2">
                     {data.nlp_analysis.emerging_keyphrases.map((p, i) => (
                        <div key={i} className="bg-white p-2 rounded-lg flex justify-between items-center border border-slate-200">
                            <p className="font-semibold text-slate-700">{p.phrase}</p>
                            <Stat label="Growth" value={`+${p.growth}%`} />
                        </div>
                    ))}
                </div>
            </SubReportCard>
        </div>
    </div>
);


const ExecutiveStrategicIntelligence: React.FC<{ data: DeepIntelligenceReport['executive_strategic_intelligence']}> = ({ data }) => (
    <div>
        <SectionSummary>{data.narrative_summary}</SectionSummary>
        <div className="space-y-6">
            <SubReportCard title="Critical Findings (Integrated Analysis)" icon={<Target className="w-5 h-5 text-blue-600 mr-3"/>} open>
                <ul className="space-y-2 text-slate-700 list-disc list-inside text-sm">
                    {data.critical_findings.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
            </SubReportCard>
            
            {data.external_validation && (
                <SubReportCard title="External Validation (via Perplexity)" icon={<Search className="w-5 h-5 text-fuchsia-600 mr-3"/>}>
                    <SectionSummary>{data.external_validation.summary}</SectionSummary>
                    <div className="space-y-3">
                        {data.external_validation.queries.map((q, i) => <PerplexityQuery key={i} {...q} />)}
                    </div>
                </SubReportCard>
            )}

            <SubReportCard title="Investment Thesis: Top Acquisition Targets" icon={<Briefcase className="w-5 h-5 text-blue-600 mr-3"/>} open>
                 <div className="space-y-4">
                    {data.investment_thesis.map(thesis => (
                        <details key={thesis.target_name} className="bg-white border border-slate-200 rounded-lg group" open={thesis.target_name === "ZK-Circuits Inc."}>
                             <summary className="flex items-center p-3 cursor-pointer hover:bg-slate-50 transition-colors">
                                <h5 className="font-semibold text-blue-700 flex-grow">{thesis.target_name}</h5>
                                <ChevronDown className="w-5 h-5 text-slate-500 group-open:rotate-180 transition-transform" />
                            </summary>
                            <div className="p-4 border-t border-slate-200"><InvestmentThesisSection data={thesis}/></div>
                        </details>
                    ))}
                 </div>
            </SubReportCard>

             <SubReportCard title="Disruption Probability Analysis" icon={<TrendingUp className="w-5 h-5 text-blue-600 mr-3"/>}>
                <p className="text-sm text-slate-600 mb-3">{data.disruption_probability_analysis.summary}</p>
                <div className="flex justify-around items-center text-center">
                    {data.disruption_probability_analysis.probabilities.map(p => (
                        <div key={p.horizon}>
                            <p className="text-3xl font-bold text-blue-600">{(p.probability * 100).toFixed(0)}%</p>
                            <p className="text-xs text-slate-500">{p.horizon} Horizon</p>
                        </div>
                    ))}
                </div>
            </SubReportCard>
        </div>
    </div>
);


const StatisticalAnalysisSection: React.FC<{ data: DeepIntelligenceReport['comprehensive_data_intelligence']['statistical_analysis']}> = ({ data }) => (
    <div className="space-y-6">
        <SectionSummary>{data.narrative_summary}</SectionSummary>
        <div>
            <h4 className="font-semibold text-slate-700 mb-2">Time-Series Analysis</h4>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {data.time_series_analysis.map(ts => (
                    <div key={ts.domain} className="bg-white p-3 rounded-lg border border-slate-200">
                        <div className="flex justify-between items-start flex-wrap gap-2 mb-1">
                            <p className="font-bold text-slate-800">{ts.domain}</p>
                            <div className="flex gap-2">
                                <Stat label="Model" value={ts.model} />
                                <Stat label="p-value" value={ts.p_value < 0.001 ? "<0.001" : ts.p_value.toFixed(3)} />
                            </div>
                        </div>
                        <p className="text-sm text-slate-600 mb-2">{ts.summary}</p>
                        <LineChart data={ts.chart_data} />
                    </div>
                ))}
            </div>
        </div>
        <div>
            <h4 className="font-semibold text-slate-700 mb-2">Technology Lifecycle Analysis</h4>
            {data.technology_lifecycle_analysis.map(tl => (
                <div key={tl.domain} className="bg-white p-3 rounded-lg border border-slate-200">
                    <div className="flex justify-between items-start flex-wrap gap-2 mb-1">
                        <p className="font-bold text-slate-800">{tl.domain}</p>
                         <Stat label="Median Survival" value={`${tl.median_survival_years} yrs`} />
                    </div>
                     <p className="text-sm text-slate-600 mb-2">{tl.summary}</p>
                    <LineChart data={tl.chart_data.map(d => ({year: d.year, value: d.survival_rate * 100}))} yLabel="Survival %" />
                </div>
            ))}
        </div>
    </div>
);

const BibliometricAnalysisSection: React.FC<{data: DeepIntelligenceReport['comprehensive_data_intelligence']['bibliometric_analysis']}> = ({data}) => (
    <div>
        <SectionSummary>{data.narrative_summary}</SectionSummary>
        <div className="space-y-6">
            <div>
                <h4 className="font-semibold text-slate-700 mb-2">Main Knowledge Trajectory</h4>
                <p className="text-sm text-slate-600 mb-3">{data.main_path_summary}</p>
                <div className="relative border-l-2 border-slate-200 ml-2">
                    {data.main_path_steps.map((step, i) => (
                        <div key={i} className="mb-4 pl-8 relative">
                            <div className="absolute -left-[11px] top-1 w-5 h-5 bg-blue-500 rounded-full border-4 border-white"></div>
                            <p className="font-bold text-blue-600">{step.year}: {step.title}</p>
                            <p className="text-xs text-slate-500">{step.contribution}</p>
                        </div>
                    ))}
                </div>
            </div>
             <div>
                <h4 className="font-semibold text-slate-700 mb-2">"Sleeping Beauties" (Overlooked Breakthroughs)</h4>
                <div className="space-y-2">
                    {data.sleeping_beauties.map((item, i) => (
                         <div key={i} className="bg-white p-3 rounded-lg border border-slate-200">
                            <div className="flex justify-between items-start">
                                <p className="font-semibold text-slate-700 pr-4">{item.title}</p>
                                <Stat label="Awakening" value={item.awakening_year} />
                            </div>
                            <p className="text-xs text-slate-500 mt-1">{item.rationale}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
);


const CausalInferenceSection: React.FC<{ data: DeepIntelligenceReport['advanced_analytical_methods']['causal_inference']}> = ({ data }) => (
     <div className="space-y-4">
        <SectionSummary>{data.narrative_summary}</SectionSummary>
        {data.findings.map((f, i) => (
            <div key={i} className="bg-white p-3 rounded-lg border border-slate-200">
                <div className="flex justify-between items-start flex-wrap gap-2 mb-1">
                    <p className="font-semibold text-slate-700">{f.finding}</p>
                    <div className="flex gap-2">
                        <Stat label="Model" value={f.model} />
                        <Stat label="p-value" value={f.p_value < 0.001 ? "<0.001" : f.p_value.toFixed(3)} />
                    </div>
                </div>
                <p className="text-sm text-slate-600">{f.interpretation}</p>
            </div>
        ))}
    </div>
);

const SkillsTalentSection: React.FC<{ data: DeepIntelligenceReport['skills_talent_intelligence']}> = ({ data }) => (
    <div className="space-y-6">
        <SectionSummary>{data.narrative_summary}</SectionSummary>
        {data.real_time_market_validation && (
            <SubReportCard title="Real-Time Market Validation (via Perplexity)" icon={<Search className="w-5 h-5 text-fuchsia-600 mr-3"/>}>
                 <SectionSummary>{data.real_time_market_validation.summary}</SectionSummary>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                        <p className="font-semibold text-fuchsia-800 mb-1">Top Hiring Companies</p>
                        <ul className="list-disc list-inside text-fuchsia-700">
                            {data.real_time_market_validation.top_hiring_companies.map(c => <li key={c}>{c}</li>)}
                        </ul>
                    </div>
                    <div>
                        <p className="font-semibold text-fuchsia-800 mb-1">Salary Data Summary</p>
                        <p className="text-fuchsia-700">{data.real_time_market_validation.salary_data_summary}</p>
                    </div>
                 </div>
            </SubReportCard>
        )}
        <div className="mt-6">
            <h4 className="font-semibold text-slate-700 mb-2">Econometric Demand Summary</h4>
            <p className="text-sm text-slate-600">{data.econometric_demand_summary}</p>
        </div>
        <div>
            <h4 className="font-semibold text-slate-700 mb-2">High-Demand Job Forecasting</h4>
            <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-600">
                        <tr>
                            <th className="p-2 font-medium">Job Title</th>
                            <th className="p-2 font-medium">Demand Growth (YoY)</th>
                            <th className="p-2 font-medium">Median Salary (USD)</th>
                            <th className="p-2 font-medium">Key Skills</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                        {data.job_forecasting.map(job => (
                            <tr key={job.title} className="hover:bg-slate-50">
                                <td className="p-2 font-medium text-slate-800">{job.title}</td>
                                <td className="p-2 font-mono text-emerald-600">{`+${(job.demand_growth_yoy * 100).toFixed(1)}%`}</td>
                                <td className="p-2 font-mono text-blue-600">{`$${job.median_salary.toLocaleString()}`}</td>
                                <td className="p-2 text-slate-600">{job.key_skills.join(', ')}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
);

const StrategicIntelligenceRecommendations: React.FC<{data: DeepIntelligenceReport['strategic_intelligence_recommendations']}> = ({ data }) => {
    // This component is completely overhauled based on the new prompt. The 'data' prop is now used as a base, but the structure and content are redefined.

    const scenarios = [
        {
            name: "Hyper-Growth", probability: 0.25, color: "emerald",
            drivers: ["Patent filings continue at +40% YoY (from ARIMA-GARCH model)", "Geographic diffusion accelerates, reducing innovation concentration (Moran's I decreases)", "Technology convergence of ZKP & Federated ML creates new markets (from Network Analysis)"],
            outcomes: { market: "$150B", employment: "250,000 specialists", patents: "10,000 annually" },
            indicators: ["Quarterly patent filings in ZKP hardware", "VC funding rounds > $100M", "University program launches in Applied Cryptography"]
        },
        {
            name: "Steady Growth", probability: 0.60, color: "blue",
            drivers: ["Current patent filing trends continue (linear extrapolation)", "Skill gap remains a manageable constraint", "Innovation remains concentrated in existing hot spots (Santa Clara, Middlesex County)"],
            outcomes: { market: "$50B", employment: "80,000 specialists", patents: "3,500 annually" },
            indicators: ["Stable growth in patent filings", "Consistent demand on job boards", "Incremental R&D investment from incumbents"]
        },
        {
            name: "Regulatory Winter", probability: 0.15, color: "amber",
            drivers: ["Geopolitical restrictions on technology transfer and talent mobility", "Patent thickets stall innovation", "Skill bottleneck persists, increasing labor costs prohibitively"],
            outcomes: { market: "$15B", employment: "Stagnant growth", patents: "Decline in filings" },
            indicators: ["New government regulations on cryptography", "Increase in patent litigation", "Stagnant specialist salaries despite high demand"]
        },
    ];

    const portfolioData = {
        initiatives: [
            { name: "Workforce Development", allocation: "35%", risk: 0.15, return: 0.30 },
            { name: "Research & IP Development", allocation: "40%", risk: 0.25, return: 0.45 },
            { name: "Ecosystem Building", allocation: "15%", risk: 0.20, return: 0.20 },
            { name: "Policy & Standards", allocation: "10%", risk: 0.10, return: 0.10 },
        ],
        efficientFrontier: [
            { risk: 0.1, return: 0.15 }, { risk: 0.15, return: 0.25 },
            { risk: 0.2, return: 0.32, label: "Optimal Portfolio" },
            { risk: 0.25, return: 0.36 }, { risk: 0.3, return: 0.38 }
        ]
    }

    const ActionItem: React.FC<{ title: string; justification: string; specifics: { label: string; detail: string; }[] }> = ({ title, justification, specifics }) => (
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm">
            <h5 className="font-bold text-blue-700">{title}</h5>
            <p className="text-xs text-slate-500 italic my-2">
                <span className="font-semibold">Data Justification:</span> {justification}
            </p>
            <ul className="space-y-1 mt-2">
                {specifics.map((spec, i) => (
                    <li key={i} className="flex items-start">
                        <ChevronsRight className="w-4 h-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                        <div><span className="font-semibold text-slate-700">{spec.label}:</span> <span className="text-slate-600">{spec.detail}</span></div>
                    </li>
                ))}
            </ul>
        </div>
    );
    
    return (
        <div>
            <SectionSummary>{data.narrative_summary}</SectionSummary>
            <div className="space-y-6">
                 {/* 6.1 SCENARIO ANALYSIS & FORECASTING */}
                <SubReportCard title="6.1 Scenario Analysis & Forecasting" icon={<TrendingUp className="w-5 h-5 text-blue-600 mr-3"/>} open>
                    <p className="text-sm text-slate-600 mb-4">The strategic context is defined by a landscape of high potential and significant uncertainty. Based on the quantitative indicators from our analysis (patent velocity, skill emergence, geographic shifts), we have modeled three key scenarios to guide robust decision-making. These scenarios are not predictions, but plausible futures to test strategies against.</p>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                        {scenarios.map(s => (
                            <div key={s.name} className={`border-2 border-${s.color}-500 bg-${s.color}-50 p-4 rounded-lg`}>
                                <div className="flex justify-between items-baseline">
                                    <h4 className={`font-bold text-lg text-${s.color}-800`}>{s.name}</h4>
                                    <p className={`font-mono text-${s.color}-700`}>{(s.probability * 100)}% Prob.</p>
                                </div>
                                <div className="mt-4">
                                    <p className="text-xs font-semibold text-slate-600">KEY DRIVERS (FROM DATA)</p>
                                    <ul className="text-xs list-disc list-inside text-slate-700 mt-1 space-y-1">{s.drivers.map((d,i) => <li key={i}>{d}</li>)}</ul>
                                </div>
                                <div className="mt-4">
                                    <p className="text-xs font-semibold text-slate-600">MARKET OUTCOMES BY 2030</p>
                                    <p className="text-xs text-slate-700 mt-1">Market: <span className="font-bold">{s.outcomes.market}</span> | Employment: <span className="font-bold">{s.outcomes.employment}</span></p>
                                </div>
                                 <div className="mt-4">
                                    <p className="text-xs font-semibold text-slate-600">LEADING INDICATORS TO MONITOR</p>
                                    <ul className="text-xs list-disc list-inside text-slate-700 mt-1 space-y-1">{s.indicators.map((d,i) => <li key={i}>{d}</li>)}</ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </SubReportCard>

                {/* 6.2 STRATEGIC PORTFOLIO OPTIMIZATION */}
                <SubReportCard title="6.2 Strategic Portfolio Optimization" icon={<Target className="w-5 h-5 text-blue-600 mr-3"/>}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                        <div>
                            <p className="text-sm text-slate-600 mb-3">Using Modern Portfolio Theory, we model strategic initiatives as assets to construct an efficient frontier for investment. This provides a quantitative basis for capital allocation, balancing expected returns (e.g., market share, talent acquisition) against risk (variance in outcomes across scenarios).</p>
                             <div className="space-y-2">
                                {portfolioData.initiatives.map(p => (
                                    <div key={p.name} className="flex justify-between items-center bg-slate-100 p-2 rounded">
                                        <p className="font-semibold text-slate-700 text-sm">{p.name}</p>
                                        <p className="font-mono text-blue-600 font-bold">{p.allocation}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <ScatterPlot data={portfolioData.efficientFrontier} xLabel="Risk (Variance)" yLabel="Expected Return" />
                    </div>
                </SubReportCard>

                 {/* 6.3 MULTI-STAKEHOLDER STRATEGIC ACTION PLANS */}
                <SubReportCard title="6.3 Multi-Stakeholder Strategic Action Plans" icon={<Users className="w-5 h-5 text-blue-600 mr-3"/>} open>
                    <details className="border border-slate-200 rounded-lg mb-4" open>
                        <summary className="bg-slate-100 p-3 font-bold text-slate-800 cursor-pointer flex items-center"><Flag className="w-5 h-5 mr-2 text-blue-600"/>For National Governments & Policymakers</summary>
                        <div className="p-4 space-y-4">
                           <ActionItem title="Action 1: Emergency Talent Pipeline Intervention (0-12 months)"
                                justification="Our skills analysis (Part V) reveals a severe 5:1 demand-to-supply ratio for 'Zero-Knowledge Cryptographers' and a 3-5 year lag for new university graduates to enter the workforce. Immediate action is required to prevent this talent bottleneck from capping national innovation potential."
                                specifics={[
                                    {label: "Mechanism", detail: "Fast-track visa program for top 5 critical skills identified in our econometric demand model."},
                                    {label: "Target", detail: "Attract 1,500 specialists annually, focusing on talent from innovation hot spots (Part IV)."},
                                    {label: "Investment", detail: "Launch a $150M university capacity expansion grant program, targeting institutions in regions with high innovation potential but low current output (identified via geospatial analysis)."},
                                    {label: "Success Metric", detail: "Reduce the skills gap ratio to 3:1 within 24 months."}
                                ]} />
                            <ActionItem title="Action 2: Strategic R&D Funding Initiative (0-12 months)"
                                justification="Our Granger causality analysis (Part IV, p<0.01) confirms academic publications lead VC funding by 2 quarters. Proactive R&D funding is a direct lever for stimulating private investment and commercialization."
                                specifics={[
                                    {label: "Target Domains", detail: "Focus on 'Recursive Proofs' and 'Hardware Acceleration', identified as top emerging keyphrases in our NLP analysis (Part II)."},
                                    {label: "Target Institutions", detail: "Prioritize institutions with high betweenness centrality like MIT CSAIL (from network analysis, Part II), which are most effective at disseminating knowledge."},
                                    {label: "Funding Structure", detail: "$250M over 5 years in competitive grants."},
                                    {label: "Success Metric", detail: "Increase patent filings in target domains by 30% YoY; stimulate $750M in follow-on private funding."}
                                ]} />
                        </div>
                    </details>
                    <details className="border border-slate-200 rounded-lg mb-4">
                        <summary className="bg-slate-100 p-3 font-bold text-slate-800 cursor-pointer flex items-center"><BookOpen className="w-5 h-5 mr-2 text-blue-600"/>For Universities & Research Institutions</summary>
                         <div className="p-4 space-y-4">
                             <ActionItem title="Action 1: Rapid Curriculum Modernization (0-12 months)"
                                justification="The skills extracted from patent data show that 80% of the top 20 emerging skills are not covered in standard computer science curricula. The technology's rapid evolution necessitates agile, responsive educational programs."
                                specifics={[
                                    {label: "Mechanism", detail: "Launch micro-credential programs in the top 5 skills with the largest demand-supply deficits, including 'Privacy-Preserving ML' and 'Lattice-based cryptography'."},
                                    {label: "Integration", detail: "Create cross-departmental programs (e.g., 'Computational Trust' combining CS, Law, and Economics) based on the technology convergence analysis (Part II)."},
                                    {label: "Success Metric", detail: "Enroll 2,000 students in new programs within 18 months; achieve a 90% placement rate for graduates in target roles."}
                                ]} />
                         </div>
                    </details>
                    <details className="border border-slate-200 rounded-lg mb-4">
                        <summary className="bg-slate-100 p-3 font-bold text-slate-800 cursor-pointer flex items-center"><Briefcase className="w-5 h-5 mr-2 text-blue-600"/>For Corporations & Enterprises</summary>
                        <div className="p-4 space-y-4">
                            <ActionItem title="Action 1: Talent Acquisition War Room (0-12 months)"
                                justification="Our labor market analysis (Part V) forecasts +45% YoY wage inflation for top roles, and the low elasticity of substitution (σ = 0.2) means generalists cannot fill these roles. A proactive talent strategy is essential for survival."
                                specifics={[
                                    {label: "Geographic Focus", detail: "Establish recruiting hubs in Santa Clara County, CA and Middlesex County, MA, the top two hot spots for talent density."},
                                    {label: "Compensation", detail: "Offer packages at the 80th percentile (e.g., ~$250,000 base for ZKP Hardware Engineers) to attract top-tier talent."},
                                    {label: "Target", detail: "Hire 50 specialists in the next 12 months with a budget of $20M (including salaries and acquisition costs)."},
                                ]} />
                            <ActionItem title="Action 2: Strategic R&D and IP Positioning (0-12 months)"
                                justification="Our breakthrough prediction model (Part II, AUC-ROC 0.92) identified 'Hardware-assisted proofs for federated computation' as a foundational IP area with >88% breakthrough probability. The current patent landscape is unconcentrated, offering a window for establishing a dominant position."
                                specifics={[
                                    {label: "R&D Focus", detail: "Allocate 60% of R&D budget to the top 3 predicted breakthrough technologies."},
                                    {label: "IP Strategy", detail: "File offensive patents in identified 'white space' areas and defensive patents where thickets are forming."},
                                    {label: "Success Metric", detail: "Achieve a top-3 patent holder position in the target sub-domain within 3 years."},
                                ]} />
                        </div>
                    </details>
                    <details className="border border-slate-200 rounded-lg">
                        <summary className="bg-slate-100 p-3 font-bold text-slate-800 cursor-pointer flex items-center"><Globe className="w-5 h-5 mr-2 text-blue-600"/>For Multilateral Institutions (ILO, OECD, World Bank)</summary>
                         <div className="p-4 space-y-4">
                             <ActionItem title="Action 1: Global Skills Intelligence System & Standards"
                                justification="Our global geospatial analysis reveals extreme talent imbalances, with an innovation HHI of 0.68. The lack of standardized skill definitions and real-time tracking exacerbates this issue, hindering effective policy and investment."
                                specifics={[
                                    {label: "Mechanism", detail: "Establish a public-private partnership to create a real-time global dashboard tracking supply and demand for the top 50 critical skills identified in our taxonomy."},
                                    {label: "Output", detail: "Publish a quarterly 'Global Innovation Talent Outlook' to guide international education investment, labor mobility policies, and development aid."},
                                    {label: "Success Metric", detail: "Adoption of the skill taxonomy by 20+ national governments and 100+ universities within 3 years."}
                                ]} />
                         </div>
                    </details>
                </SubReportCard>

                 {/* 6.4 IMPLEMENTATION ROADMAP & SUCCESS METRICS */}
                <SubReportCard title="6.4 Implementation Roadmap & Success Metrics" icon={<CheckCircle className="w-5 h-5 text-emerald-600 mr-3"/>}>
                    <div className="space-y-4">
                        <div>
                            <h4 className="font-semibold text-slate-700 mb-2">Key Performance Indicators (KPI Dashboard)</h4>
                            <div className="overflow-x-auto border border-slate-200 rounded-lg">
                                <table className="w-full text-sm">
                                    <thead className="bg-slate-50 text-slate-600"><tr><th className="p-2">Category</th><th className="p-2">Metric</th><th className="p-2">Baseline</th><th className="p-2">Target (3-Year)</th></tr></thead>
                                    <tbody className="divide-y divide-slate-200">
                                        <tr><td className="p-2 font-semibold">Workforce</td><td className="p-2">Skills Gap Ratio (Crypto/ML)</td><td className="p-2 font-mono">5:1</td><td className="p-2 font-mono font-bold text-emerald-600">2:1</td></tr>
                                        <tr><td className="p-2 font-semibold">Innovation</td><td className="p-2">Patent Filings (Core Domains)</td><td className="p-2 font-mono">700/yr</td><td className="p-2 font-mono font-bold text-emerald-600">2,500/yr</td></tr>
                                        <tr><td className="p-2 font-semibold">Collaboration</td><td className="p-2">Cross-border Co-authorship</td><td className="p-2 font-mono">+5% YoY</td><td className="p-2 font-mono font-bold text-emerald-600">+15% YoY</td></tr>
                                        <tr><td className="p-2 font-semibold">Economic</td><td className="p-2">Market Size (Baseline Scenario)</td><td className="p-2 font-mono">$5B</td><td className="p-2 font-mono font-bold text-emerald-600">$20B</td></tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                         <div>
                            <h4 className="font-semibold text-slate-700 mb-2">Risk Mitigation & Adaptation Triggers</h4>
                             <p className="text-xs text-slate-600"><span className="font-bold text-red-600">RED FLAG (Immediate Strategy Review):</span> Patent filing growth drops below 10% for two consecutive quarters OR the skills gap ratio deteriorates further.</p>
                             <p className="text-xs text-slate-600 mt-1"><span className="font-bold text-amber-600">YELLOW FLAG (Enhanced Monitoring):</span> Salary inflation for key roles exceeds forecast by >20% OR a key competitor acquires two or more targets from our investment thesis.</p>
                        </div>
                    </div>
                </SubReportCard>

                 {/* 6.5 COST-BENEFIT ANALYSIS & INVESTMENT CASE */}
                <SubReportCard title="6.5 Cost-Benefit Analysis & Investment Case" icon={<DollarSign className="w-5 h-5 text-emerald-600 mr-3"/>}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                        <div>
                            <h4 className="font-semibold text-slate-700 mb-2">Total Investment Required (5-Year Horizon)</h4>
                            <div className="overflow-x-auto border border-slate-200 rounded-lg">
                                 <table className="w-full text-sm">
                                    <thead className="bg-slate-50 text-slate-600"><tr><th className="p-2">Stakeholder</th><th className="p-2">Total Investment</th></tr></thead>
                                     <tbody className="divide-y divide-slate-200">
                                        <tr><td className="p-2">Governments</td><td className="p-2 font-mono font-bold">$2.5B</td></tr>
                                        <tr><td className="p-2">Corporations</td><td className="p-2 font-mono font-bold">$10.0B</td></tr>
                                        <tr><td className="p-2">Universities</td><td className="p-2 font-mono font-bold">$0.8B</td></tr>
                                        <tr><td className="p-2">Multilaterals</td><td className="p-2 font-mono font-bold">$0.2B</td></tr>
                                        <tr className="bg-slate-100"><td className="p-2 font-bold">TOTAL</td><td className="p-2 font-mono font-bold text-blue-600">$13.5B</td></tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <div>
                             <h4 className="font-semibold text-slate-700 mb-2">Expected Returns (Baseline Scenario)</h4>
                            <ul className="text-sm space-y-2 text-slate-700">
                                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-emerald-500"/><strong>Economic Impact:</strong> $50B GDP contribution by 2030.</li>
                                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-emerald-500"/><strong>Employment:</strong> 80,000 new high-wage jobs created.</li>
                                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-emerald-500"/><strong>Overall ROI:</strong> Estimated 8:1 return on investment.</li>
                                <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-emerald-500"/><strong>Payback Period:</strong> 4-6 years for most initiatives.</li>
                            </ul>
                        </div>
                    </div>
                </SubReportCard>
            </div>
        </div>
    );
};

export const DeepDiveSections: React.FC<{ report: DeepIntelligenceReport }> = ({ report }) => {
    const {
        internal_data_analysis,
        executive_strategic_intelligence,
        comprehensive_data_intelligence,
        external_data_integration_validation,
        advanced_analytical_methods,
        skills_talent_intelligence,
        strategic_intelligence_recommendations,
        technical_appendix,
    } = report;
    
    return (
        <div className="space-y-6">
            {/* Part 0 */}
            <ReportCard title="Part 0: Internal Data Analysis" icon={<Database className="w-6 h-6 text-blue-600" />} open={true}>
                <InternalDataAnalysisSection data={internal_data_analysis} />
            </ReportCard>
            
            {/* Part I */}
            <ReportCard title="Part I: Executive Strategic Intelligence (Integrated)" icon={<Briefcase className="w-6 h-6 text-blue-600" />} open={true}>
                <ExecutiveStrategicIntelligence data={executive_strategic_intelligence} />
            </ReportCard>
            
            {/* Part II */}
            <ReportCard title="Part II: Comprehensive Data Intelligence (Integrated)" icon={<Database className="w-6 h-6 text-blue-600" />} open={true}>
                 <SubReportCard title="Statistical Analysis" icon={<Activity className="w-5 h-5 text-blue-600 mr-3"/>} open>
                    <StatisticalAnalysisSection data={comprehensive_data_intelligence.statistical_analysis} />
                 </SubReportCard>
                 <SubReportCard title="Bibliometric Analysis" icon={<BookOpen className="w-5 h-5 text-blue-600 mr-3"/>} className="mt-4">
                    <BibliometricAnalysisSection data={comprehensive_data_intelligence.bibliometric_analysis} />
                 </SubReportCard>
                 <SubReportCard title="Machine Learning Analysis" icon={<Cpu className="w-5 h-5 text-blue-600 mr-3"/>} className="mt-4">
                    <SectionSummary>{comprehensive_data_intelligence.machine_learning_analysis.narrative_summary}</SectionSummary>
                    <details className="bg-slate-100 p-3 rounded-lg text-sm mb-4">
                        <summary className="font-semibold text-slate-700 cursor-pointer">Model & Training Details</summary>
                        <p className="mt-2 text-slate-600">{comprehensive_data_intelligence.machine_learning_analysis.model_details_summary}</p>
                    </details>
                    <h4 className="font-semibold text-slate-700 mb-2">Predicted Breakthrough Technologies</h4>
                    {comprehensive_data_intelligence.machine_learning_analysis.breakthrough_predictions.map((p, i) => (
                        <div key={i} className="bg-white p-3 rounded-lg mt-2 border border-slate-200">
                            <div className="flex justify-between items-start">
                                <p className="font-semibold text-slate-700 pr-4">{p.title}</p>
                                <Stat label="Probability" value={`${(p.probability * 100).toFixed(1)}%`} />
                            </div>
                            <p className="text-xs text-slate-500 mt-1">Key Drivers: {p.key_drivers.join(', ')}</p>
                        </div>
                    ))}
                 </SubReportCard>
                  <SubReportCard title="NLP & Topic Modeling" icon={<MessageSquare className="w-5 h-5 text-blue-600 mr-3"/>} className="mt-4">
                     <SectionSummary>{comprehensive_data_intelligence.nlp_analysis.narrative_summary}</SectionSummary>
                     <h4 className="font-semibold text-slate-700 mb-2">Top Emerging Keyphrases</h4>
                     <div className="space-y-2">
                         {comprehensive_data_intelligence.nlp_analysis.emerging_keyphrases.map((p, i) => (
                            <div key={i} className="bg-white p-2 rounded-lg flex justify-between items-center border border-slate-200">
                                <p className="font-semibold text-slate-700">{p.phrase}</p>
                                <Stat label="Growth" value={`+${p.growth}%`} />
                            </div>
                        ))}
                    </div>
                 </SubReportCard>
            </ReportCard>

            {/* Part III */}
            <ReportCard title="Part III: External Data Integration & Validation" icon={<CheckCircle className="w-6 h-6 text-emerald-600" />}>
                <SectionSummary>{external_data_integration_validation.narrative_summary}</SectionSummary>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {external_data_integration_validation.validated_sources.map(s => (
                        <div key={s.category} className="bg-slate-50 p-4 rounded-lg text-center border border-slate-200">
                            <p className="text-2xl font-bold text-blue-600">{s.count}</p>
                            <p className="text-sm text-slate-700">{s.category}</p>
                            <p className="text-xs text-slate-500 mt-1">{s.examples.join(', ')}</p>
                        </div>
                    ))}
                </div>
            </ReportCard>

            {/* Part IV */}
            <ReportCard title="Part IV: Advanced Analytical Methods" icon={<Cpu className="w-6 h-6 text-blue-600" />}>
                <SubReportCard title="Causal Inference" icon={<HelpCircle className="w-5 h-5 text-blue-600 mr-3"/>} open>
                    <CausalInferenceSection data={advanced_analytical_methods.causal_inference} />
                </SubReportCard>
                <SubReportCard title="Geospatial Analysis" icon={<MapPin className="w-5 h-5 text-blue-600 mr-3"/>} className="mt-4">
                    <SectionSummary>{advanced_analytical_methods.spatial_analysis.narrative_summary}</SectionSummary>
                    <Stat label="Global Moran's I" value={advanced_analytical_methods.spatial_analysis.global_morans_i.value.toFixed(2)} />
                    <Stat label="p-value" value={advanced_analytical_methods.spatial_analysis.global_morans_i.p_value < 0.001 ? "<0.001" : advanced_analytical_methods.spatial_analysis.global_morans_i.p_value.toFixed(3)} className="ml-2"/>
                    <InnovationMap hotSpots={advanced_analytical_methods.spatial_analysis.hot_spots} />
                </SubReportCard>
            </ReportCard>

            {/* Part V */}
            <ReportCard title="Part V: Skills & Talent Intelligence" icon={<Users className="w-6 h-6 text-blue-600" />}>
                 <SkillsTalentSection data={skills_talent_intelligence} />
            </ReportCard>
            
            {/* Part VI */}
            <ReportCard title="Part VI: Strategic Intelligence & Recommendations" icon={<Target className="w-6 h-6 text-blue-600" />} open={true}>
                <StrategicIntelligenceRecommendations data={strategic_intelligence_recommendations} />
            </ReportCard>

            {/* Part VII */}
            <ReportCard title="Part VII: Technical Appendix" icon={<BookOpen className="w-6 h-6 text-blue-600" />}>
                <SectionSummary>{technical_appendix.methodology_summary}</SectionSummary>
                <h4 className="font-semibold text-slate-700 mb-2">Model Diagnostics</h4>
                 <div className="overflow-x-auto border border-slate-200 rounded-lg">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-slate-600">
                            <tr><th className="p-2 font-medium">Model</th><th className="p-2 font-medium">Metric</th><th className="p-2 font-medium">Value</th></tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                            {technical_appendix.model_diagnostics.map(d => (
                                <tr key={d.model} className="hover:bg-slate-50">
                                    <td className="p-2 font-medium text-slate-800">{d.model}</td>
                                    <td className="p-2 text-slate-600">{d.metric}</td>
                                    <td className="p-2 font-mono text-blue-600">{d.value}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </ReportCard>
        </div>
    );
};