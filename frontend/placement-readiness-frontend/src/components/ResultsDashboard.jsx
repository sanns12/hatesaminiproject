import React from 'react';
import { 
  Award, 
  Target, 
  Clock, 
  BookOpen, 
  TrendingUp,
  ChevronRight,
  Calendar,
  Lightbulb
} from 'lucide-react';
import ProgressMetrics from './ProgressMetrics';
import SkillGapAnalysis from './SkillGapAnalysis';
import RoleRecommendations from './RoleRecommendations';

const ResultsDashboard = ({ data, onReset }) => {
  const { readiness_score, level, detected_skills, personalized_feedback } = data;
  
  const getLevelColor = (level) => {
    const colors = {
      'Low': 'text-yellow-600 bg-yellow-100',
      'MEDIUM': 'text-blue-600 bg-blue-100',
      'HIGH': 'text-green-600 bg-green-100'
    };
    return colors[level] || 'text-gray-600 bg-gray-100';
  };

  const getScoreColor = (score) => {
    if (score < 30) return 'text-red-600';
    if (score < 50) return 'text-yellow-600';
    if (score < 70) return 'text-blue-600';
    return 'text-green-600';
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Your Readiness Analysis</h1>
        <button
          onClick={onReset}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Analyze Another Resume
        </button>
      </div>

      {/* Score Overview Card */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-8 mb-8 text-white">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-4 md:mb-0">
            <p className="text-blue-100 mb-2">Overall Readiness Score</p>
            <div className="flex items-baseline">
              <span className="text-5xl font-bold">{readiness_score}</span>
              <span className="text-2xl ml-1">/100</span>
            </div>
            <p className="mt-2 text-blue-100">{personalized_feedback.score_feedback}</p>
          </div>
          
          <div className="flex space-x-4">
            <div className="bg-white bg-opacity-20 rounded-lg px-6 py-3">
              <p className="text-sm text-blue-100">Level</p>
              <p className="text-xl font-semibold">{level}</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg px-6 py-3">
              <p className="text-sm text-blue-100">Skills Detected</p>
              <p className="text-xl font-semibold">{detected_skills.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content - 2 columns */}
        <div className="lg:col-span-2 space-y-8">
          {/* Progress Metrics */}
          <ProgressMetrics metrics={personalized_feedback.progress_metrics} />
          
          {/* Skill Gap Analysis */}
          <SkillGapAnalysis 
            detectedSkills={detected_skills}
            missingSkills={[]} // You might want to extract this from the response
            skillPlan={personalized_feedback.skill_plan}
          />

          {/* Guidance and Timeline */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <Lightbulb className="h-5 w-5 text-yellow-500 mr-2" />
              Preparation Guidance
            </h3>
            <p className="text-gray-600 mb-4">{personalized_feedback.guidance}</p>
            
            <div className="flex items-center p-4 bg-blue-50 rounded-lg">
              <Calendar className="h-5 w-5 text-blue-600 mr-3" />
              <div>
                <p className="text-sm font-medium text-blue-800">Timeline</p>
                <p className="text-blue-600">{personalized_feedback.timeline}</p>
              </div>
            </div>

            <div className="mt-4 p-4 bg-purple-50 rounded-lg">
              <div className="flex items-center mb-2">
                <Target className="h-5 w-5 text-purple-600 mr-2" />
                <p className="font-medium text-purple-800">Next Milestone</p>
              </div>
              <p className="text-purple-600">{personalized_feedback.next_milestone}</p>
            </div>
          </div>

          {/* Learning Path */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <BookOpen className="h-5 w-5 text-green-500 mr-2" />
              Optimized Learning Path
            </h3>
            <p className="text-gray-700 mb-4">{personalized_feedback.learning_path}</p>
            
            {/* Timeline visualization */}
            <div className="relative pt-4">
              <div className="flex items-center justify-between">
                {personalized_feedback.learning_path.split(' → ').map((step, index, array) => (
                  <React.Fragment key={index}>
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-green-600">{index + 1}</span>
                      </div>
                      <p className="mt-2 text-xs text-center text-gray-600 max-w-[100px]">{step}</p>
                    </div>
                    {index < array.length - 1 && (
                      <ChevronRight className="h-5 w-5 text-gray-400" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - 1 column */}
        <div className="space-y-8">
          {/* Role Recommendations */}
          <RoleRecommendations 
            roles={data.recommended_roles}
            roleAdvice={personalized_feedback.role_advice}
          />

          {/* Company Advice */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Company Preparation</h3>
            <p className="text-gray-600">{personalized_feedback.company_advice}</p>
          </div>

          {/* ML Improvements */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">ML Accuracy Insights</h3>
            <p className="text-sm text-gray-600 mb-3">{personalized_feedback.ml_improvements}</p>
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-500">
                Our ML model continuously improves with more data. Your analysis helps us get better!
              </p>
            </div>
          </div>

          {/* Recommended Resources */}
          {personalized_feedback.recommended_resources?.length > 0 && (
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Recommended Resources</h3>
              <ul className="space-y-2">
                {personalized_feedback.recommended_resources.map((resource, index) => (
                  <li key={index} className="text-sm text-gray-600 flex items-start">
                    <span className="text-blue-500 mr-2">•</span>
                    {resource}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResultsDashboard;