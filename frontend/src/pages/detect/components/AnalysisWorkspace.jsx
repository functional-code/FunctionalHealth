import React from 'react';
import { AlertCircle, FileSearch, ShieldAlert } from 'lucide-react';

export default function AnalysisWorkspace({ isAnalyzing, analysisResult }) {
  const isError = analysisResult && analysisResult.error;

  const getRiskColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'low': return '#10b981'; // emerald-500
      case 'medium': return '#f59e0b'; // amber-500
      case 'high': return '#ef4444'; // red-500
      default: return '#38bdf8'; // light blue
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-soft border border-gray-100 h-full flex flex-col">
      <div className="flex items-center gap-3 border-b border-gray-100 pb-4 mb-6">
        <div className="p-2 bg-brand-surface rounded-xl text-brand-primary">
          <FileSearch size={24} />
        </div>
        <h2 className="text-xl font-bold text-gray-800">Analysis Results</h2>
      </div>

      {isAnalyzing ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-6 text-gray-500">
          <div className="w-12 h-12 border-4 border-gray-100 border-t-brand-primary rounded-full animate-spin"></div>
          <p className="font-medium text-lg">Analyzing image with AI...</p>
        </div>
      ) : analysisResult ? (
        <div className="flex-1 flex flex-col">
          {isError ? (
            <div className="bg-red-50 text-red-700 p-4 rounded-xl border border-red-100 mb-6 font-medium">
              <strong>Error:</strong> {analysisResult.error}
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-4 mb-6">
                <h3 className="text-2xl font-bold text-gray-900">
                  {analysisResult.condition || 'Analysis Complete'}
                </h3>
                <div 
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border font-bold self-start ${
                    analysisResult.risk_level?.toLowerCase() === 'high' ? 'bg-red-50 text-red-600 border-red-200' :
                    analysisResult.risk_level?.toLowerCase() === 'medium' ? 'bg-amber-50 text-amber-600 border-amber-200' :
                    analysisResult.risk_level?.toLowerCase() === 'low' ? 'bg-green-50 text-green-600 border-green-200' :
                    'bg-brand-surface text-brand-primary border-brand-primary/20'
                  }`}
                >
                  <ShieldAlert size={18} />
                  Risk Level: {analysisResult.risk_level || 'Unknown'}
                </div>
              </div>
              
              <div className="space-y-6 flex-1 overflow-y-auto pr-2">
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Observations</h4>
                  <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {analysisResult.observations}
                  </p>
                </div>

                {analysisResult.recommendations && analysisResult.recommendations.length > 0 && (
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">Recommendations</h4>
                    <ul className="list-disc pl-5 text-gray-700 space-y-1">
                      {analysisResult.recommendations.map((rec, i) => (
                        <li key={i}>{rec}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-8 bg-amber-50 border border-amber-100 p-4 rounded-xl text-amber-800 flex gap-3 items-start text-sm font-medium shrink-0">
                <AlertCircle size={20} className="flex-shrink-0 mt-0.5 text-amber-500" />
                <div>
                  <strong className="text-amber-900 block mb-1">Important Disclaimer:</strong> 
                  {analysisResult.disclaimer}
                </div>
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
          <FileSearch size={64} className="mb-4 opacity-50" strokeWidth={1} />
          <p className="text-lg font-medium">Upload an image to see results here.</p>
        </div>
      )}
    </div>
  );
}
