import React from 'react';
import { TrendingUp, Clock, AlertTriangle, Target, BarChart3 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ProgressMetrics = ({ metrics }) => {
  const {
    current_score,
    score_percentile,
    readiness_index,
    skill_gap_severity,
    estimated_study_hours
  } = metrics;

  // Sample progress data - in real app, this would come from backend
  const progressData = [
    { month: 'Week 1', score: Math.max(0, current_score - 15) },
    { month: 'Week 2', score: Math.max(0, current_score - 10) },
    { month: 'Week 3', score: Math.max(0, current_score - 5) },
    { month: 'Week 4', score: current_score },
  ];

  const getSeverityColor = (severity) => {
    const colors = {
      'Low': 'text-green-600 bg-green-100',
      'Medium': 'text-yellow-600 bg-yellow-100',
      'High': 'text-red-600 bg-red-100'
    };
    return colors[severity] || 'text-gray-600 bg-gray-100';
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
        <BarChart3 className="h-5 w-5 text-blue-500 mr-2" />
        Progress Metrics
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="h-4 w-4 text-blue-600" />
            <span className="text-xs text-gray-500">Percentile</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{score_percentile.toFixed(1)}%</p>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <Target className="h-4 w-4 text-green-600" />
            <span className="text-xs text-gray-500">Readiness</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{readiness_index}</p>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
            <span className="text-xs text-gray-500">Gap Severity</span>
          </div>
          <span className={`inline-block px-2 py-1 text-sm font-medium rounded-full ${getSeverityColor(skill_gap_severity)}`}>
            {skill_gap_severity}
          </span>
        </div>

        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <Clock className="h-4 w-4 text-purple-600" />
            <span className="text-xs text-gray-500">Study Hours</span>
          </div>
          <p className="text-2xl font-bold text-gray-800">{estimated_study_hours}</p>
        </div>
      </div>

      {/* Progress Chart */}
      <div className="h-64 mt-4">
        <p className="text-sm text-gray-600 mb-4">Progress Trend (Simulated)</p>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={progressData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Line 
              type="monotone" 
              dataKey="score" 
              stroke="#3b82f6" 
              strokeWidth={2}
              dot={{ fill: '#3b82f6' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ProgressMetrics;