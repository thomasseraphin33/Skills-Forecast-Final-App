import React from 'react';
import { AnalysisReport, DeepIntelligenceReport, StandardAnalysisReport, RapidScanReport } from '../types';
import { ChevronDown, BarChart2, Lightbulb, Users, AlertTriangle, Download, Zap, Sliders, ShieldCheck, TrendingUp, Search } from './icons/ReportIcons';
import { DeepDiveSections } from './report/DeepDiveSections';
import { StandardReportSections } from './report/StandardReportSections';
import { CheckCircle } from './icons/StatusIcons';

const SectionSummary: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <p className="mb-6 text-slate-600 italic border-l-4 border-blue-300 pl-4">{children}</p>
);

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

const AnalysisReportComponent: React.FC<{ report: AnalysisReport; onReset: () => void }> = ({ report, onReset }) => {
  const { analysis_metadata } = report;

  const handleDownload = () => {
    let htmlContent = `
      <html>
        <head>
          <title>Analysis Report - ${analysis_metadata.request_id}</title>
          <style>
            body { font-family: 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #1A1F36; margin: 2em; background-color: #fff; }
            h1, h2, h3, h4 { color: #1A1F36; font-weight: 600; }
            h1 { font-size: 24pt; }
            h2 { font-size: 18pt; border-bottom: 1px solid #E2E8F0; padding-bottom: 8px; margin-top: 2em; }
            h3 { font-size: 14pt; color: #2563EB; }
            h4 { font-size: 12pt; color: #1A1F36; }
            table { border-collapse: collapse; width: 100%; margin-bottom: 1em; font-size: 10pt; }
            th, td { border: 1px solid #E2E8F0; padding: 8px; text-align: left; }
            th { background-color: #F8F9FA; font-weight: 600; }
            tr:nth-child(even) { background-color: #F8F9FA; }
            ul { padding-left: 20px; }
            .summary { background-color: #F0F4F8; border-left: 4px solid #3B82F6; padding: 12px; margin-bottom: 1.5em; font-style: italic; color: #4A5568;}
            .stat { font-weight: bold; color: #2563EB; font-family: monospace; }
          </style>
        </head>
        <body>
          <h1>Analysis Report: ${analysis_metadata.analysis_type.replace(/_/g, ' ')}</h1>
          <p><strong>Request ID:</strong> ${analysis_metadata.request_id}</p>
          <p><strong>Completed At:</strong> ${new Date(analysis_metadata.completed_at).toLocaleString()}</p>
          ${'external_sources_integrated' in report.analysis_metadata ? `<p><strong>External Sources Integrated:</strong> ${report.analysis_metadata.external_sources_integrated}</p>`: ''}
          ${'statistical_models_implemented' in report.analysis_metadata ? `<p><strong>Models Implemented:</strong> ${report.analysis_metadata.statistical_models_implemented}</p>`: ''}
          ${'visualizations_generated' in report.analysis_metadata ? `<p><strong>Visualizations Generated:</strong> ${report.analysis_metadata.visualizations_generated}</p>`: ''}
          <hr/>`;

    const addSection = (title: string, content: string) => {
      htmlContent += `<h2>${title}</h2>${content}`;
    };

    if (report.analysis_metadata.analysis_type === 'DEEP_INTELLIGENCE') {
        const r = report as DeepIntelligenceReport;
        addSection('Part 0: Internal Data Analysis', `
            <p class="summary">${r.internal_data_analysis.narrative_summary}</p>
            <h3>Statistical Analysis (Internal)</h3><p>${r.internal_data_analysis.statistical_analysis.narrative_summary}</p>
            <h3>Network Analysis (Internal)</h3><p>${r.internal_data_analysis.network_analysis.narrative_summary}</p>
            <h3>NLP Analysis (Internal)</h3><p>${r.internal_data_analysis.nlp_analysis.narrative_summary}</p>
        `);
        
        addSection('Part I: Executive Strategic Intelligence', `
            <h3>Strategic Overview</h3><p class="summary">${r.executive_strategic_intelligence.narrative_summary}</p>
            <h3>Critical Findings</h3><ul>${r.executive_strategic_intelligence.critical_findings.map(f => `<li>${f}</li>`).join('')}</ul>
            <h3>Investment Thesis</h3>${r.executive_strategic_intelligence.investment_thesis.map(t => `<h4>Target: ${t.target_name}</h4><p>${t.strategic_rationale}</p>`).join('')}
            <h3>Disruption Probability Analysis</h3><p>${r.executive_strategic_intelligence.disruption_probability_analysis.summary}</p>
        `);
        
        addSection('Part II: Comprehensive Data Intelligence', `
            <p class="summary">${r.comprehensive_data_intelligence.statistical_analysis.narrative_summary}</p>
            <h3>Bibliometric Analysis</h3><p>${r.comprehensive_data_intelligence.bibliometric_analysis.narrative_summary}</p>...`);
        addSection('Part III: External Data Integration & Validation', `<p class="summary">${r.external_data_integration_validation.narrative_summary}</p>...`);
        addSection('Part IV: Advanced Analytical Methods', `<p class="summary">${r.advanced_analytical_methods.causal_inference.narrative_summary}</p>...`);
        addSection('Part V: Skills & Talent Intelligence', `<p class="summary">${r.skills_talent_intelligence.narrative_summary}</p>...`);
        
        addSection('Part VI: Strategic Intelligence & Recommendations', `
            <p class="summary">${r.strategic_intelligence_recommendations.narrative_summary}</p>
            <h3>Strategic Portfolio Optimization</h3><p>${r.strategic_intelligence_recommendations.strategic_portfolio_optimization.summary}</p>
            <h3>Strategic Action Plan</h3>
            <h4>Immediate Actions (0-6 Months)</h4><ul>${r.strategic_intelligence_recommendations.strategic_action_plan.immediate_actions.map(f => `<li>${f}</li>`).join('')}</ul>
            <h4>Medium-Term Initiatives (6-18 Months)</h4><ul>${r.strategic_intelligence_recommendations.strategic_action_plan.medium_term_initiatives.map(f => `<li>${f}</li>`).join('')}</ul>
            <h4>Long-Term Strategy (2-5 Years)</h4><ul>${r.strategic_intelligence_recommendations.strategic_action_plan.long_term_strategy.map(f => `<li>${f}</li>`).join('')}</ul>
        `);
         addSection('Part VII: Technical Appendix', `<p class="summary">${r.technical_appendix.methodology_summary}</p>...`);

    } else if (report.analysis_metadata.analysis_type === 'STANDARD_ANALYSIS') {
        const r = report as StandardAnalysisReport;
        addSection('Executive Intelligence Briefing', `<p class="summary">${r.executive_intelligence_briefing.narrative_summary}</p><ul>${r.executive_intelligence_briefing.key_findings.map(i => `<li>${i}</li>`).join('')}</ul>`);
        addSection('Comprehensive Taxonomy Analysis', `<p class="summary">${r.comprehensive_taxonomy_analysis.narrative_summary}</p>`);
        addSection('Advanced Trend Analysis & Forecasting', `<p class="summary">${r.advanced_trend_analysis_forecasting.narrative_summary}</p>`);
        addSection('Competitive Intelligence & Ecosystem', `<p class="summary">${r.competitive_intelligence_ecosystem.narrative_summary}</p>`);
        addSection('Comprehensive Skills Intelligence', `<p class="summary">${r.comprehensive_skills_intelligence.narrative_summary}</p>`);
        addSection('Strategic Recommendations Framework', `<p class="summary">${r.strategic_recommendations_framework.narrative_summary}</p>`);

    } else { // Rapid Scan
        const r = report as RapidScanReport;
        addSection('Executive Summary', `<p class="summary">${r.executive_summary.narrative_summary}</p><ul>${r.executive_summary.key_insights.map(i => `<li>${i}</li>`).join('')}</ul>`);
        addSection('Taxonomy Overview', `<p class="summary">${r.taxonomy_overview.narrative_summary}</p>`);
        addSection('Trend Snapshot', `<p class="summary">${r.trend_snapshot.narrative_summary}</p>`);
        addSection('Skills Quick Forecast', `<p class="summary">${r.skills_quick_forecast.narrative_summary}</p>`);
    }

    htmlContent += '</body></html>';
    
    const blob = new Blob(['\ufeff', htmlContent], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Analysis-Report-${analysis_metadata.request_id}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };
  
  const reportTitle = analysis_metadata.analysis_type.replace(/_/g, ' ');
  
  const renderReportBody = () => {
    switch(report.analysis_metadata.analysis_type) {
      case 'DEEP_INTELLIGENCE':
        return <DeepDiveSections report={report as DeepIntelligenceReport} />;
      case 'STANDARD_ANALYSIS':
        return <StandardReportSections report={report as StandardAnalysisReport} />;
      case 'RAPID_SCAN':
        const r = report as RapidScanReport;
        return (
            <div className="space-y-6">
                <ReportCard title="Executive Summary" icon={<Lightbulb className="w-6 h-6 text-blue-600" />} open={true}>
                    <SectionSummary>{r.executive_summary.narrative_summary}</SectionSummary>
                    <h4 className="font-semibold text-slate-700 mb-2">Key Insights</h4>
                    <ul className="space-y-2 text-slate-700 list-disc list-inside">
                    {r.executive_summary.key_insights.map((insight, i) => <li key={i}>{insight}</li>)}
                    </ul>
                </ReportCard>
                <ReportCard title="Taxonomy Overview" icon={<Sliders className="w-6 h-6 text-blue-600" />}>
                    <SectionSummary>{r.taxonomy_overview.narrative_summary}</SectionSummary>
                    <div className="space-y-3">
                        {r.taxonomy_overview.top_domains.map((domain, i) => (
                            <div key={i} className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                                <div className="flex justify-between items-baseline">
                                    <p className="font-semibold text-slate-700">{domain.domain}</p>
                                    <span className="font-mono text-blue-600">{domain.percentage}%</span>
                                </div>
                                <p className="text-sm text-slate-600 mt-1">{domain.description}</p>
                            </div>
                        ))}
                    </div>
                </ReportCard>
                <ReportCard title="Trend Snapshot" icon={<BarChart2 className="w-6 h-6 text-blue-600" />}>
                     <SectionSummary>{r.trend_snapshot.narrative_summary}</SectionSummary>
                     <div className="space-y-3">
                        {r.trend_snapshot.emerging_trends.map((trend, i) => (
                            <div key={i} className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                                <div className="flex justify-between items-baseline">
                                    <p className="font-semibold text-slate-700">{trend.trend}</p>
                                    <span className="text-xs font-mono px-2 py-0.5 bg-amber-100 text-amber-800 rounded">Momentum: {trend.momentum.toFixed(2)}</span>
                                </div>
                                <p className="text-sm text-slate-600 mt-1">{trend.context}</p>
                            </div>
                        ))}
                    </div>
                </ReportCard>
                <ReportCard title="Skills Quick Forecast" icon={<TrendingUp className="w-6 h-6 text-blue-600" />}>
                     <SectionSummary>{r.skills_quick_forecast.narrative_summary}</SectionSummary>
                     <div className="space-y-4">
                        {r.skills_quick_forecast.top_growing_skills.map((skill, i) => (
                            <div key={i} className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                                <div className="flex justify-between items-baseline flex-wrap gap-2">
                                    <p className="font-bold text-lg text-blue-700">{skill.skill}</p>
                                    <span className="text-xs font-mono px-2 py-1 bg-emerald-100 text-emerald-800 rounded">Growth Forecast: +{(skill.growth_forecast * 100).toFixed(0)}%</span>
                                </div>
                                <p className="text-sm text-slate-600 mt-2 mb-3">{skill.rationale}</p>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                    <div>
                                        <p className="font-semibold text-slate-500">Key Drivers</p>
                                        <ul className="list-disc list-inside text-slate-700">
                                            {skill.key_drivers.map(driver => <li key={driver}>{driver}</li>)}
                                        </ul>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-500">Salary Outlook</p>
                                        <p className="text-slate-700">{skill.salary_outlook}</p>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-500">Emerging Roles</p>
                                        <ul className="list-disc list-inside text-slate-700">
                                            {skill.emerging_roles.map(role => <li key={role}>{role}</li>)}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </ReportCard>
                <ReportCard title="Recommendations" icon={<CheckCircle className="w-6 h-6 text-emerald-600" />}>
                    <SectionSummary>{r.recommendations_quick.narrative_summary}</SectionSummary>
                    <h4 className="font-semibold text-slate-700 mb-2">Immediate Actions</h4>
                    <ul className="space-y-2 text-slate-700 list-disc list-inside">
                        {r.recommendations_quick.immediate_actions.map((action, i) => <li key={i}>{action}</li>)}
                    </ul>
                </ReportCard>
                <ReportCard title="Limitations" icon={<AlertTriangle className="w-6 h-6 text-amber-600" />}>
                    <ul className="space-y-2 text-amber-700 list-disc list-inside text-sm">
                    {r.limitations.map((limitation, i) => <li key={i}>{limitation}</li>)}
                    </ul>
                </ReportCard>
            </div>
        );
      default:
        return null;
    }
  }

  return (
    <div className="space-y-6 animate-fade-in w-full">
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-lg">
        <div className="flex justify-between items-start flex-wrap gap-4">
            <div>
                <h2 className="text-3xl font-bold text-slate-900">
                    {reportTitle} Report
                </h2>
                 <p className="text-sm text-slate-500 mt-1 font-mono">Request ID: {analysis_metadata.request_id}</p>
            </div>
            <div className="flex items-center space-x-3">
              <button onClick={handleDownload} className="flex items-center space-x-2 px-5 py-2 bg-white hover:bg-gray-100 text-slate-700 border border-slate-300 rounded-md font-semibold transition-colors">
                  <Download className="w-5 h-5" />
                  <span>Download</span>
              </button>
              <button onClick={onReset} className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-semibold transition-colors shadow-sm">
                  New Analysis
              </button>
            </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-slate-200 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 text-sm">
            <div><span className="text-slate-500 block">Completed:</span> <span className="font-mono text-slate-800 font-medium">{new Date(analysis_metadata.completed_at).toLocaleDateString()}</span></div>
            <div><span className="text-slate-500 block">Processing Time:</span> <span className="font-mono text-slate-800 font-medium">{analysis_metadata.processing_time_minutes} min</span></div>
            <div><span className="text-slate-500 block">Confidence Level:</span> <span className="font-mono text-blue-600 font-semibold">{analysis_metadata.confidence_level * 100}%</span></div>
            { analysis_metadata.analysis_mode_details === 'Perplexity Enhanced' && (
                <div className="col-span-2 lg:col-span-1"><span className="text-slate-500 block">Status:</span> 
                    <span className="inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full bg-fuchsia-100 text-fuchsia-800">
                        <Search className="w-4 h-4 mr-1.5" />
                        Perplexity Enhanced
                    </span>
                </div>
            )}
             { 'external_sources_integrated' in analysis_metadata && (
                <div><span className="text-slate-500 block">Sources Integrated:</span> <span className="font-mono text-blue-600 font-semibold">{analysis_metadata.external_sources_integrated}</span></div>
            )}
            { 'statistical_models_implemented' in analysis_metadata && (
                <div><span className="text-slate-500 block">Models Run:</span> <span className="font-mono text-blue-600 font-semibold">{analysis_metadata.statistical_models_implemented}</span></div>
            )}
            { 'visualizations_generated' in analysis_metadata && (
                <div><span className="text-slate-500 block">Visualizations:</span> <span className="font-mono text-blue-600 font-semibold">{analysis_metadata.visualizations_generated}</span></div>
            )}
        </div>
      </div>
      
      {renderReportBody()}
    </div>
  );
};

export default AnalysisReportComponent;