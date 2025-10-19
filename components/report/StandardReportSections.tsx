
import React from 'react';
import { StandardAnalysisReport } from '../../types';
import { ChevronDown, BarChart2, Lightbulb, Users, Sliders, TrendingUp, AlertTriangle, Zap, MapPin, Search } from '../icons/ReportIcons';
import { CheckCircle as CheckCircleIcon } from '../icons/StatusIcons';
import { LineChart, BarChart, Dendrogram, Heatmap } from '../visualizations/Charts';
import { InnovationMap } from '../visualizations/InnovationMap';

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

const SectionSummary: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <p className="mb-6 text-slate-600 italic border-l-4 border-blue-300 pl-4">{children}</p>
);

const Stat: React.FC<{ label: string; value: string | number; className?: string }> = ({ label, value, className = '' }) => (
  <div className={`text-xs inline-flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded ${className}`}>
    <span className="text-slate-500">{label}:</span>
    <span className="font-mono font-semibold text-blue-600">{value}</span>
  </div>
);

export const StandardReportSections: React.FC<{ report: StandardAnalysisReport }> = ({ report }) => {
    const {
        executive_intelligence_briefing,
        comprehensive_taxonomy_analysis,
        advanced_trend_analysis_forecasting,
        competitive_intelligence_ecosystem,
        geographic_innovation_analysis,
        comprehensive_skills_intelligence,
        strategic_recommendations_framework,
        limitations_uncertainty_analysis
    } = report;

    return (
        <div className="space-y-6">
            <ReportCard title="Executive Intelligence Briefing" icon={<Lightbulb className="w-6 h-6 text-blue-600" />} open={true}>
                <SectionSummary>{executive_intelligence_briefing.narrative_summary}</SectionSummary>
                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <h4 className="font-semibold text-slate-700 mb-2">Key Findings</h4>
                        <ul className="space-y-2 text-slate-700 list-disc list-inside text-sm">
                            {executive_intelligence_briefing.key_findings.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-slate-700 mb-2">Strategic Implications</h4>
                        <ul className="space-y-2 text-slate-700 list-disc list-inside text-sm">
                            {executive_intelligence_briefing.strategic_implications.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                    </div>
                </div>
            </ReportCard>

            <ReportCard title="Comprehensive Taxonomy Analysis" icon={<Sliders className="w-6 h-6 text-blue-600" />}>
                <SectionSummary>{comprehensive_taxonomy_analysis.narrative_summary}</SectionSummary>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                        <h4 className="font-semibold text-slate-700 mb-2">Hierarchical Clustering</h4>
                        <p className="text-sm text-slate-600 mb-3">{comprehensive_taxonomy_analysis.hierarchical_clustering_summary}</p>
                        <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
                           <Dendrogram data={comprehensive_taxonomy_analysis.dendrogram_data} />
                        </div>
                    </div>
                    <div>
                        <h4 className="font-semibold text-slate-700 mb-2">Technology Distance Matrix</h4>
                         <p className="text-sm text-slate-600 mb-3">Lower values indicate greater semantic similarity between technology domains.</p>
                         <Heatmap data={comprehensive_taxonomy_analysis.technology_distance_matrix} />
                    </div>
                </div>
                 <div className="mt-6">
                    <h4 className="font-semibold text-slate-700 mb-2">Anomalous Convergences Detected</h4>
                    <div className="space-y-2">
                        {comprehensive_taxonomy_analysis.anomalous_convergences.map((anomaly, i) => (
                            <div key={i} className="bg-amber-50 border border-amber-200 p-3 rounded-lg">
                                <div className="flex justify-between items-start">
                                    <div className="flex items-center">
                                      <Zap className="w-5 h-5 text-amber-600 mr-2" />
                                      <p className="font-semibold text-amber-800">{anomaly.pair.join(' + ')}</p>
                                    </div>
                                    <Stat label="Novelty Score" value={anomaly.novelty_score.toFixed(2)} />
                                </div>
                                <p className="text-sm text-amber-700 mt-1 pl-7">{anomaly.rationale}</p>
                            </div>
                        ))}
                    </div>
                 </div>
            </ReportCard>

            <ReportCard title="Advanced Trend Analysis & Forecasting" icon={<BarChart2 className="w-6 h-6 text-blue-600" />}>
                <SectionSummary>{advanced_trend_analysis_forecasting.narrative_summary}</SectionSummary>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {advanced_trend_analysis_forecasting.time_series_forecasts.map(ts => (
                        <div key={ts.domain} className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                            <div className="flex justify-between items-start">
                              <p className="font-bold text-slate-800">{ts.domain}</p>
                              <Stat label="Model" value={ts.model} />
                            </div>
                            <p className="text-sm text-slate-600 mb-2">{ts.summary}</p>
                            <LineChart data={ts.chart_data} />
                        </div>
                    ))}
                </div>
            </ReportCard>

            <ReportCard title="Competitive Intelligence & Ecosystem" icon={<Users className="w-6 h-6 text-blue-600" />}>
                <SectionSummary>{competitive_intelligence_ecosystem.narrative_summary}</SectionSummary>
                 <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <h4 className="font-semibold text-slate-700 mb-2">Market Concentration</h4>
                        <p className="text-sm text-slate-600 mb-3">{competitive_intelligence_ecosystem.strategic_group_mapping}</p>
                        <Stat label="Herfindahl-Hirschman Index (HHI)" value={competitive_intelligence_ecosystem.market_concentration_hhi} />
                    </div>
                     <div>
                        <h4 className="font-semibold text-slate-700 mb-2">Game-Theoretic Analysis</h4>
                        <p className="text-sm text-slate-600 mb-3">{competitive_intelligence_ecosystem.game_theoretic_analysis.summary}</p>
                         <div className="overflow-x-auto">
                            <table className="w-full text-xs text-center border border-slate-200">
                                <thead className="bg-slate-100">
                                    <tr>
                                        <th className="p-1 border-r border-slate-200"></th>
                                        <th colSpan={2} className="p-1">Player B (Incumbent)</th>
                                    </tr>
                                    <tr>
                                        <th className="p-1 border-r border-slate-200">Player A (Platform)</th>
                                        <th className="p-1 border-r border-slate-200">Collaborate</th>
                                        <th className="p-1">Go Solo</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200">
                                    <tr className="bg-white">
                                        <td className="p-1 font-semibold border-r border-slate-200">Collaborate</td>
                                        <td className="p-1 border-r border-slate-200"><span className="font-bold text-blue-600">{competitive_intelligence_ecosystem.game_theoretic_analysis.payoff_matrix[0].player_a_payoff}</span>, <span className="font-bold text-amber-600">{competitive_intelligence_ecosystem.game_theoretic_analysis.payoff_matrix[0].player_b_payoff}</span></td>
                                        <td className="p-1"><span className="font-bold text-blue-600">{competitive_intelligence_ecosystem.game_theoretic_analysis.payoff_matrix[1].player_a_payoff}</span>, <span className="font-bold text-amber-600">{competitive_intelligence_ecosystem.game_theoretic_analysis.payoff_matrix[1].player_b_payoff}</span></td>
                                    </tr>
                                    <tr className="bg-white">
                                        <td className="p-1 font-semibold border-r border-slate-200">Go Solo</td>
                                        <td className="p-1 border-r border-slate-200"><span className="font-bold text-blue-600">{competitive_intelligence_ecosystem.game_theoretic_analysis.payoff_matrix[2].player_a_payoff}</span>, <span className="font-bold text-amber-600">{competitive_intelligence_ecosystem.game_theoretic_analysis.payoff_matrix[2].player_b_payoff}</span></td>
                                        <td className="p-1"><span className="font-bold text-blue-600">{competitive_intelligence_ecosystem.game_theoretic_analysis.payoff_matrix[3].player_a_payoff}</span>, <span className="font-bold text-amber-600">{competitive_intelligence_ecosystem.game_theoretic_analysis.payoff_matrix[3].player_b_payoff}</span></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
                {competitive_intelligence_ecosystem.market_intelligence_enhancement && (
                    <div className="mt-6 pt-6 border-t border-slate-200">
                        <h4 className="font-semibold text-slate-700 mb-2 flex items-center">
                            <Search className="w-5 h-5 text-fuchsia-600 mr-2" />
                            Market Intelligence Enhancement (via Perplexity)
                        </h4>
                        <p className="text-sm text-fuchsia-800 italic bg-fuchsia-50 p-3 rounded-lg border border-fuchsia-200">{competitive_intelligence_ecosystem.market_intelligence_enhancement.summary}</p>
                        <div className="mt-3 space-y-2">
                            {competitive_intelligence_ecosystem.market_intelligence_enhancement.recent_developments.map((dev, i) => (
                                <div key={i} className="text-sm bg-slate-50 p-3 rounded-lg border border-slate-200">
                                    <p className="font-semibold text-slate-700">{dev.entity}</p>
                                    <p className="text-slate-600">{dev.news}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </ReportCard>

            <ReportCard title="Geographic Innovation Analysis" icon={<MapPin className="w-6 h-6 text-blue-600" />}>
                <SectionSummary>{geographic_innovation_analysis.narrative_summary}</SectionSummary>
                <div className="grid md:grid-cols-2 gap-6 items-center">
                    <div>
                        <h4 className="font-semibold text-slate-700 mb-2">Spatial Statistics</h4>
                        <p className="text-sm text-slate-600 mb-3">{geographic_innovation_analysis.spatial_statistics_summary}</p>
                    </div>
                    <div>
                        <InnovationMap hotSpots={geographic_innovation_analysis.hot_spots} />
                    </div>
                </div>
            </ReportCard>

            <ReportCard title="Comprehensive Skills Intelligence" icon={<TrendingUp className="w-6 h-6 text-blue-600" />}>
                <SectionSummary>{comprehensive_skills_intelligence.narrative_summary}</SectionSummary>
                <h4 className="font-semibold text-slate-700 mb-2">Top 5 Growing Skills Forecast</h4>
                <div className="space-y-4">
                {comprehensive_skills_intelligence.top_5_growing_skills.map((s, i) => (
                    <div key={i} className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                        <div className="flex justify-between items-baseline flex-wrap gap-2">
                            <p className="font-bold text-lg text-blue-700">{s.skill}</p>
                            <Stat label="Demand Growth" value={`+${(s.demand_growth_forecast * 100).toFixed(0)}%`} />
                        </div>
                        <div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                            <div>
                                <p className="font-semibold text-slate-500">Key Drivers</p>
                                <p className="text-slate-700">{s.key_drivers}</p>
                            </div>
                            <div>
                                <p className="font-semibold text-slate-500">Salary Implications</p>
                                <p className="text-slate-700">{s.salary_implications}</p>
                            </div>
                            <div>
                                <p className="font-semibold text-slate-500">Emerging Roles</p>
                                <ul className="list-disc list-inside text-slate-700">
                                    {s.emerging_roles.map(role => <li key={role}>{role}</li>)}
                                </ul>
                            </div>
                        </div>
                    </div>
                ))}
                </div>
            </ReportCard>
            
            <ReportCard title="Strategic Recommendations Framework" icon={<CheckCircleIcon className="w-6 h-6 text-emerald-600" />} open={true}>
                <SectionSummary>{strategic_recommendations_framework.narrative_summary}</SectionSummary>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                 {['Talent', 'Investment', 'Strategy', 'Geographic'].map(area => (
                     <div key={area}>
                        <h4 className="font-semibold text-slate-700 mb-2">{area}</h4>
                         <ul className="space-y-2 text-sm text-slate-600 list-disc list-inside">
                             {strategic_recommendations_framework.recommendations.filter(r => r.area === area).map((rec, i) => (
                                <li key={i}>{rec.action} <span className={rec.priority === 'High' ? 'font-bold text-amber-600' : 'text-slate-500'}>({rec.priority})</span></li>
                             ))}
                         </ul>
                     </div>
                 ))}
                 </div>
            </ReportCard>

            <ReportCard title="Limitations & Uncertainty Analysis" icon={<AlertTriangle className="w-6 h-6 text-amber-600" />}>
                <SectionSummary>{limitations_uncertainty_analysis.summary}</SectionSummary>
                <ul className="space-y-2 text-amber-700 list-disc list-inside text-sm">
                    {limitations_uncertainty_analysis.statistical_boundaries.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
            </ReportCard>
        </div>
    );
};