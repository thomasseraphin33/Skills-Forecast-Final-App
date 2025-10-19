import React from 'react';
import { ValidationReport, QualityStatus } from '../types';
import { CheckCircle, AlertTriangle, XCircle, ShieldCheck } from './icons/StatusIcons';

const getStatusStyle = (status: QualityStatus) => {
    switch (status) {
      case QualityStatus.Excellent:
        return {
          icon: <CheckCircle className="w-4 h-4 text-emerald-700" />,
          bgColor: 'bg-emerald-100',
          textColor: 'text-emerald-800',
        };
      case QualityStatus.Good:
        return {
          icon: <ShieldCheck className="w-4 h-4 text-blue-700" />,
          bgColor: 'bg-blue-100',
          textColor: 'text-blue-800',
        };
      case QualityStatus.Acceptable:
        return {
          icon: <AlertTriangle className="w-4 h-4 text-amber-700" />,
          bgColor: 'bg-amber-100',
          textColor: 'text-amber-800',
        };
      case QualityStatus.Insufficient:
        return {
          icon: <XCircle className="w-4 h-4 text-red-700" />,
          bgColor: 'bg-red-100',
          textColor: 'text-red-800',
        };
    }
  };

const StatusPill: React.FC<{ status: QualityStatus }> = ({ status }) => {
  const { icon, bgColor, textColor } = getStatusStyle(status);
  return (
    <div className={`inline-flex items-center space-x-2 px-2.5 py-1 rounded-full text-xs font-medium ${bgColor} ${textColor}`}>
      {icon}
      <span>{status}</span>
    </div>
  );
};

const CircularProgress: React.FC<{ score: number, status: QualityStatus }> = ({ score, status }) => {
  const radius = 56;
  const stroke = 10;
  const normalizedRadius = radius - stroke / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - score * circumference;

  const { textColor } = getStatusStyle(status);

  return (
    <div className="relative w-40 h-40">
      <svg height="160" width="160" viewBox="0 0 120 120" className="-rotate-90">
        <circle
          stroke="#e2e8f0"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke="currentColor"
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={circumference + ' ' + circumference}
          style={{ strokeDashoffset, transition: 'stroke-dashoffset 1s ease-out' }}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          className={textColor.replace('text-', 'stroke-')}
        />
      </svg>
      <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center">
        <span className={`text-4xl font-bold ${textColor}`}>{score.toFixed(2)}</span>
        <span className="text-sm text-slate-500">/ 1.00</span>
      </div>
    </div>
  );
};


const ValidationReportComponent: React.FC<{ report: ValidationReport }> = ({ report }) => {
  const { qualityAssessment, patentData, requestId } = report;

  return (
    <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-lg animate-fade-in">
      <div className="flex justify-between items-start">
        <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-1">Data Validation Report</h2>
            <p className="text-sm text-slate-500 font-mono">Request ID: {requestId}</p>
        </div>
        <StatusPill status={qualityAssessment.status} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        {/* Overall Quality */}
        <div className="lg:col-span-1 flex flex-col items-center justify-center bg-gray-50 p-6 rounded-xl border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-700 mb-4">Overall Quality Score</h3>
            <CircularProgress score={qualityAssessment.overallScore} status={qualityAssessment.status} />
             <p className="text-center text-sm text-slate-600 mt-4">
                {qualityAssessment.status === QualityStatus.Insufficient
                    ? 'Data quality is too low to proceed with analysis.'
                    : 'Data meets the quality standards required for analysis.'}
             </p>
        </div>
        
        {/* Data Inventory & Details */}
        <div className="lg:col-span-2 space-y-6">
            <div className="bg-gray-50 p-6 rounded-xl border border-slate-200">
                <h3 className="text-lg font-semibold text-slate-700 mb-4">Data Inventory</h3>
                <ul className="space-y-3 text-sm text-slate-600">
                    <li className="flex justify-between items-baseline"><span>Total Records:</span> <span className="font-mono text-slate-800 font-medium">{patentData.totalRecords.toLocaleString()}</span></li>
                    <li className="flex justify-between items-baseline text-xs pl-4"><span>- Patent Records:</span> <span className="font-mono text-slate-800 font-medium">{patentData.patentRecords.toLocaleString()}</span></li>
                    <li className="flex justify-between items-baseline text-xs pl-4"><span>- Publication Records:</span> <span className="font-mono text-slate-800 font-medium">{patentData.publicationRecords.toLocaleString()}</span></li>
                    <li className="flex justify-between items-baseline"><span>After Deduplication:</span> <span className="font-mono text-slate-800 font-medium">{patentData.afterDeduplication.toLocaleString()} ({patentData.retainedPercentage}%)</span></li>
                    <li className="flex justify-between items-baseline"><span>Date Range:</span> <span className="font-mono text-slate-800 font-medium">{patentData.dateRange}</span></li>
                    <li className="flex justify-between items-baseline"><span>Geographic Coverage:</span> <span className="font-mono text-slate-800 font-medium">{patentData.geographicCoverage.length} Countries</span></li>
                </ul>
            </div>
        </div>
      </div>
      
      {/* Quality Assessment Details */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-slate-700 mb-4">Quality Component Analysis</h3>
        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-left text-slate-600">
              <tr>
                <th className="p-3 font-semibold">Component</th>
                <th className="p-3 font-semibold">Score</th>
                <th className="p-3 font-semibold">Status</th>
                <th className="p-3 font-semibold">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {Object.keys(qualityAssessment.components).map((key) => {
                const typedKey = key as keyof typeof qualityAssessment.components;
                const component = qualityAssessment.components[typedKey];
                return (
                  <tr key={key} className="hover:bg-gray-50">
                    <td className="p-3 capitalize text-slate-700 font-medium">{key.replace(/([A-Z])/g, ' $1').trim()}</td>
                    <td className="p-3 font-mono text-slate-800">{component.score.toFixed(2)}</td>
                    <td className="p-3"><StatusPill status={component.status} /></td>
                    <td className="p-3 text-slate-600">{component.notes}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ValidationReportComponent;