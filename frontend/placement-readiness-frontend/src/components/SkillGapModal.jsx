import React from 'react';
import { X, Target, AlertCircle, CheckCircle, TrendingUp, BookOpen, Zap, Award, ChevronRight } from 'lucide-react';

const SkillGapModal = ({ isOpen, onClose, detectedSkills, personalizedFeedback }) => {
  if (!isOpen) return null;

  const progressMetrics = personalizedFeedback?.progress_metrics || {};
  const skillGapScore = progressMetrics.skill_gap_score || 46.7;
  const categoryCoverage = progressMetrics.category_coverage || {};
  
  const quickWins = personalizedFeedback?.quick_wins || [
    "Learn git - high demand, beginner friendly",
    "Learn docker - high demand, beginner friendly",
    "Learn rest api - high demand, beginner friendly"
  ];

  const missingSkills = [
    { skill: "machine learning", priority: "Critical", category: "data_science" },
    { skill: "tensorflow", priority: "Critical", category: "frameworks" },
    { skill: "pandas", priority: "High", category: "data_science" },
    { skill: "java", priority: "Medium", category: "programming_languages" },
    { skill: "rest api", priority: "High", category: "core_concepts" },
  ];

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'Critical': return 'bg-red-100 text-red-700 border-red-200';
      case 'High': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default: return 'bg-blue-100 text-blue-700 border-blue-200';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[85vh] overflow-auto">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-3 rounded-xl">
              <Target className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Skill Gap Analysis</h3>
              <p className="text-sm text-gray-500">Identify skills you need to develop</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">

          {/* Overall Gap Score */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-5 border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Award className="h-4 w-4 text-blue-600" />
                Overall Skill Gap Score
              </span>
              <span className="text-2xl font-bold text-blue-600">{skillGapScore}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-2.5 rounded-full transition-all duration-500"
                style={{ width: `${skillGapScore}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              {skillGapScore >= 70 ? 'Great alignment with industry requirements!' :
               skillGapScore >= 50 ? 'Good foundation, but there are key skills to add.' :
               'Significant gaps identified. Focus on priority skills.'}
            </p>
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-2 gap-4">

            {/* Missing Skills by Priority */}
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-orange-500" />
                Missing Skills by Priority
              </h4>
              <div className="space-y-3">
                {['Critical', 'High', 'Medium'].map(priority => {
                  const skillsInPriority = missingSkills.filter(s => s.priority === priority);
                  if (skillsInPriority.length === 0) return null;
                  return (
                    <div key={priority}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-gray-600">{priority}</span>
                        <span className="text-xs text-gray-400">{skillsInPriority.length} skills</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {skillsInPriority.map((item, idx) => (
                          <span 
                            key={idx}
                            className={`px-2 py-1 rounded-md text-[10px] font-medium border ${getPriorityColor(item.priority)}`}
                          >
                            {item.skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Category Coverage */}
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-green-500" />
                Category Coverage
              </h4>
              <div className="space-y-2">
                {Object.keys(categoryCoverage).length > 0 ? (
                  Object.entries(categoryCoverage).slice(0, 5).map(([category, percentage]) => (
                    <div key={category}>
                      <div className="flex items-center justify-between text-[10px] mb-0.5">
                        <span className="text-gray-600 capitalize">{category.replace('_', ' ')}</span>
                        <span className="font-medium text-gray-700">{percentage}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div 
                          className="bg-gradient-to-r from-green-500 to-blue-500 h-1.5 rounded-full"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-500">No category data available</p>
                )}
              </div>
            </div>
          </div>

          {/* Quick Wins */}
          {quickWins.length > 0 && (
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
              <h4 className="text-sm font-semibold text-green-800 mb-2 flex items-center gap-2">
                <Zap className="h-4 w-4 text-green-600" />
                Quick Wins
              </h4>
              <ul className="space-y-1.5">
                {quickWins.map((win, index) => (
                  <li key={index} className="text-xs text-green-700 flex items-start gap-2">
                    <span className="text-green-600">•</span>
                    {win}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Learning Path */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-200">
            <h4 className="text-sm font-semibold text-blue-800 mb-2 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-blue-600" />
              Recommended Learning Path
            </h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs">
                <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-white text-[10px] font-bold">1</div>
                <span className="text-gray-700">Master machine learning fundamentals</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-white text-[10px] font-bold">2</div>
                <span className="text-gray-700">Learn TensorFlow for deep learning</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center text-white text-[10px] font-bold">3</div>
                <span className="text-gray-700">Practice with pandas for data manipulation</span>
              </div>
            </div>
          </div>

          {/* Detected Skills */}
          <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
            <h4 className="text-sm font-semibold text-gray-800 mb-2 flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              Your Current Skills ({detectedSkills.length})
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {detectedSkills.map((skill, index) => (
                <span 
                  key={index}
                  className="px-2 py-1 bg-green-100 text-green-700 rounded-md text-[10px] font-medium border border-green-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl text-sm font-medium hover:from-indigo-700 hover:to-purple-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default SkillGapModal;