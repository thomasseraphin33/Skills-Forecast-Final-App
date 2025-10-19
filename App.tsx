import React, { useState, useCallback, useEffect } from 'react';
import FileUpload from './components/FileUpload';
import ValidationReportComponent from './components/ValidationReport';
import AnalysisReportComponent from './components/AnalysisReport';
import ProgressBar from './components/ProgressBar';
import { AnalysisMode, AppState, ValidationReport, AnalysisReport } from './types';
import { simulateValidation, simulateAnalysis } from './services/mockApiService';
import { ANALYSIS_MODES, AnalysisModeInfo, DEEP_INTELLIGENCE_STEPS } from './constants';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [files, setFiles] = useState<File[] | null>(null);
  const [validationReport, setValidationReport] = useState<ValidationReport | null>(null);
  const [analysisReport, setAnalysisReport] = useState<AnalysisReport | null>(null);
  const [selectedMode, setSelectedMode] = useState<AnalysisMode>(AnalysisMode.DEEP_INTELLIGENCE);
  const [progress, setProgress] = useState({ value: 0, text: '' });
  const [error, setError] = useState<string | null>(null);
  const [perplexityApiKey, setPerplexityApiKey] = useState<string>('');

  useEffect(() => {
    let timer: number;
    const timeouts: number[] = [];

    if (appState === AppState.VALIDATING) {
        const duration = 4500;
        const textPrefix = 'Performing quality checks...';
        setProgress({ value: 0, text: 'Initiating validation...' });
        let value = 0;
        const intervalTime = duration / 50;
        timer = window.setInterval(() => {
            value += 2;
            if (value <= 100) {
                setProgress({ value, text: `${textPrefix} ${value}%` });
            } else {
                clearInterval(timer);
            }
        }, intervalTime);
    } else if (appState === AppState.ANALYZING) {
        if (selectedMode === AnalysisMode.DEEP_INTELLIGENCE) {
            const totalDuration = 42000;
            const stepDurations = DEEP_INTELLIGENCE_STEPS.map(step => step.duration);
            const totalStepDuration = stepDurations.reduce((a, b) => a + b, 0);

            let accumulatedDuration = 0;

            const updateProgress = (index: number) => {
                const step = DEEP_INTELLIGENCE_STEPS[index];
                let currentLabel = step.label;
                if (perplexityApiKey && step.label.includes('external sources')) {
                    currentLabel = "Phase 3: Enriching with Perplexity API...";
                }
                const value = Math.round(((index + 1) / DEEP_INTELLIGENCE_STEPS.length) * 100);
                setProgress({ value, text: currentLabel });
            };
            
            DEEP_INTELLIGENCE_STEPS.forEach((step, index) => {
                const timeout = window.setTimeout(() => {
                    updateProgress(index);
                }, accumulatedDuration);
                timeouts.push(timeout);
                accumulatedDuration += (step.duration / totalStepDuration) * totalDuration;
            });

        } else { // Rapid and Standard modes
            const duration = {
                [AnalysisMode.RAPID_SCAN]: 14000,
                [AnalysisMode.STANDARD_ANALYSIS]: 16000,
            }[selectedMode];
            const textPrefix = perplexityApiKey ? 'Running Perplexity-Enhanced analysis...' : 'Running statistical models...';
            setProgress({ value: 0, text: 'Starting analysis...' });
            
            let value = 0;
            const intervalTime = duration / 50;
            timer = window.setInterval(() => {
                value += 2;
                if (value <= 100) {
                    setProgress({ value, text: `${textPrefix} ${value}%` });
                } else {
                    clearInterval(timer);
                }
            }, intervalTime);
        }
    }
     // Cleanup function for timeouts and intervals
    return () => {
        clearInterval(timer);
        timeouts.forEach(clearTimeout);
    };
}, [appState, selectedMode, perplexityApiKey]);

  const handleFileSelect = useCallback(async (selectedFiles: File[]) => {
    setFiles(selectedFiles);
    setAppState(AppState.VALIDATING);
    setError(null);
    setValidationReport(null);
    setAnalysisReport(null);
    try {
      const report = await simulateValidation(selectedFiles);
      setValidationReport(report);
      if (report.qualityAssessment.overallScore < 0.55) {
        setAppState(AppState.IDLE);
        setError("Data quality insufficient (<0.55). Cannot proceed with analysis.");
      } else {
        setAppState(AppState.CONFIGURING);
      }
    } catch (e) {
      setError('An error occurred during validation.');
      setAppState(AppState.IDLE);
    }
  }, []);

  const handleStartAnalysis = useCallback(async () => {
    if (!validationReport) return;
    setAppState(AppState.ANALYZING);
    setError(null);
    try {
      const report = await simulateAnalysis(selectedMode, perplexityApiKey);
      setAnalysisReport(report);
      setAppState(AppState.REPORT_READY);
    } catch (e) {
      setError('An error occurred during analysis.');
      setAppState(AppState.CONFIGURING);
    }
  }, [selectedMode, validationReport, perplexityApiKey]);

  const handleReset = () => {
    setAppState(AppState.IDLE);
    setFiles(null);
    setValidationReport(null);
    setAnalysisReport(null);
    setError(null);
    setProgress({ value: 0, text: '' });
    setPerplexityApiKey('');
  };
  
  const renderContent = () => {
    switch (appState) {
      case AppState.IDLE:
        return <FileUpload onFileSelect={handleFileSelect} error={error} />;
      case AppState.VALIDATING:
      case AppState.ANALYZING:
        return <ProgressBar value={progress.value} text={progress.text} />;
      case AppState.CONFIGURING:
        return (
          <div className="w-full max-w-5xl mx-auto space-y-8">
            {validationReport && <ValidationReportComponent report={validationReport} />}
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-lg">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Select Analysis Depth</h2>
              <div className="space-y-4">
                {Object.values(ANALYSIS_MODES).map((mode: AnalysisModeInfo) => (
                  <label key={mode.id} className={`flex items-start p-4 border rounded-xl cursor-pointer transition-all ${selectedMode === mode.id ? 'bg-blue-50 border-blue-500 shadow-sm' : 'border-slate-300 hover:border-slate-400'}`}>
                    <input
                      type="radio"
                      name="analysis-mode"
                      value={mode.id}
                      checked={selectedMode === mode.id}
                      onChange={() => setSelectedMode(mode.id)}
                      className="h-5 w-5 mt-0.5 text-blue-600 border-slate-400 focus:ring-blue-500"
                    />
                    <div className="ml-4">
                      <p className="font-semibold text-slate-800">{mode.name}</p>
                      <p className="text-sm text-slate-600 mt-1">{mode.description}</p>
                    </div>
                  </label>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-slate-200">
                  <label htmlFor="perplexity-key" className="block text-sm font-medium text-slate-700">Perplexity API Key (Optional)</label>
                  <div className="mt-2">
                      <input
                          type="password"
                          name="perplexity-key"
                          id="perplexity-key"
                          className="block w-full border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-2 font-mono"
                          placeholder="pplx-..."
                          value={perplexityApiKey}
                          onChange={(e) => setPerplexityApiKey(e.target.value)}
                      />
                  </div>
                  <p className="mt-2 text-xs text-slate-500">Enhance analysis with real-time market intelligence and external validation.</p>
              </div>

              <div className="mt-8 flex justify-end space-x-4">
                 <button onClick={handleReset} className="px-6 py-2 bg-white hover:bg-gray-100 text-slate-700 border border-slate-300 rounded-md font-semibold transition-colors">
                  Start Over
                </button>
                <button onClick={handleStartAnalysis} className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-semibold transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed">
                  Start Analysis
                </button>
              </div>
            </div>
          </div>
        );
      case AppState.REPORT_READY:
        return (
          <div className="w-full max-w-7xl mx-auto">
             {analysisReport && <AnalysisReportComponent report={analysisReport} onReset={handleReset} />}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen font-sans p-4 sm:p-8 flex flex-col items-center bg-gray-50">
       <header className="w-full max-w-7xl mx-auto text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900">
          Technical Innovation Intelligence System
        </h1>
        <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
          Transforming patent and publication data into strategic intelligence.
        </p>
      </header>
      <main className="w-full flex-grow flex items-start justify-center">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;