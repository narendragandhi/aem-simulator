import React from 'react';
import { AnalysisResult } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { AlertCircle, CheckCircle } from 'lucide-react';

interface Props {
  analysis: AnalysisResult | null;
  loading: boolean;
}

const AnalysisPanel: React.FC<Props> = ({ analysis, loading }) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500 animate-pulse flex-col gap-4">
        <div className="w-12 h-12 border-4 border-adobe-blue border-t-transparent rounded-full animate-spin"></div>
        <p>Architect AI is analyzing your stack...</p>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400 italic">
        Select a configuration to view analysis.
      </div>
    );
  }

  const radarData = [
    { subject: 'Scalability', A: analysis.scalability, fullMark: 100 },
    { subject: 'Complexity', A: analysis.complexity, fullMark: 100 },
    { subject: 'Modernity', A: analysis.modernity, fullMark: 100 },
    { subject: 'Overall', A: analysis.architectureScore, fullMark: 100 },
  ];

  return (
    <div className="p-6 h-full overflow-y-auto space-y-6">
      
      {/* Score Header */}
      <div className="flex items-center justify-between bg-gradient-to-r from-gray-900 to-gray-800 text-white p-6 rounded-xl shadow-lg">
        <div>
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Architecture Score</h2>
          <div className="text-4xl font-bold mt-1 text-white">{analysis.architectureScore}/100</div>
        </div>
        <div className="h-16 w-16">
            <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                    <PolarGrid stroke="#4B5563" />
                    <PolarAngleAxis dataKey="subject" tick={{fontSize: 0}} />
                    <Radar name="Score" dataKey="A" stroke="#1473E6" fill="#1473E6" fillOpacity={0.6} />
                </RadarChart>
            </ResponsiveContainer>
        </div>
      </div>

      {/* Summary */}
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-adobe-blue" />
            AI Architect Summary
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">
            {analysis.summary}
        </p>
      </div>

      {/* Recommendations */}
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            Recommendations
        </h3>
        <ul className="space-y-3">
            {analysis.recommendations.map((rec, i) => (
                <li key={i} className="flex gap-3 text-sm text-gray-600">
                    <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5"></span>
                    {rec}
                </li>
            ))}
        </ul>
      </div>

      {/* Metrics Chart */}
      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm h-64">
         <h3 className="font-semibold text-gray-800 mb-4 text-xs uppercase">Projected Metrics</h3>
         <ResponsiveContainer width="100%" height="100%">
            <BarChart data={radarData} layout="vertical" margin={{top: 5, right: 30, left: 40, bottom: 5}}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} hide />
              <YAxis dataKey="subject" type="category" width={80} tick={{fontSize: 12}} />
              <Tooltip cursor={{fill: 'transparent'}} />
              <Bar dataKey="A" fill="#1473E6" barSize={20} radius={[0, 4, 4, 0]} />
            </BarChart>
         </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AnalysisPanel;