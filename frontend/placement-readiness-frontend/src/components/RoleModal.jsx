import React from 'react';
import { X, Users, Briefcase, TrendingUp, Award, ChevronRight, Star, Target } from 'lucide-react';

const RoleModal = ({ isOpen, onClose, roles, roleAdvice }) => {
  if (!isOpen) return null;

  // Parse role advice to extract match percentages
  const parseRoleMatches = () => {
    const matches = [];
    if (roleAdvice) {
      const parts = roleAdvice.split(': ');
      if (parts.length > 1) {
        const roleParts = parts[1].split(', ');
        roleParts.forEach(role => {
          if (role.includes('(Excellent match')) {
            matches.push({ name: role.replace(' (Excellent match)', ''), match: 'Excellent', color: 'green' });
          } else if (role.includes('(Good match')) {
            matches.push({ name: role.replace(' (Good match)', ''), match: 'Good', color: 'blue' });
          } else if (role.includes('(Needs preparation')) {
            matches.push({ name: role.replace(' (Needs preparation)', ''), match: 'Needs Prep', color: 'orange' });
          } else {
            matches.push({ name: role, match: 'Neutral', color: 'gray' });
          }
        });
      }
    }
    return matches;
  };

  const roleMatches = parseRoleMatches();

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[85vh] overflow-auto">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-3 rounded-xl">
              <Briefcase className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Recommended Roles</h3>
              <p className="text-sm text-gray-500">Based on your skills and market demand</p>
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
          
          {/* Role Cards */}
          <div className="grid grid-cols-2 gap-4">
            {roleMatches.map((role, index) => (
              <div key={index} className={`bg-${role.color}-50 rounded-xl p-5 border border-${role.color}-200`}>
                <div className="flex items-center justify-between mb-2">
                  <Users className={`h-5 w-5 text-${role.color}-600`} />
                  <span className={`text-xs bg-${role.color}-200 text-${role.color}-700 px-2 py-1 rounded-full`}>
                    {role.match}
                  </span>
                </div>
                <h4 className="text-lg font-semibold text-gray-800 mb-1">{role.name}</h4>
                <p className="text-xs text-gray-500 mb-3">Entry to Mid Level</p>
                
                {/* Skills required */}
                <div className="space-y-2">
                  <p className="text-xs font-medium text-gray-700">Required Skills:</p>
                  <div className="flex flex-wrap gap-1">
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-[9px]">Python</span>
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-[9px]">SQL</span>
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-[9px]">System Design</span>
                  </div>
                </div>

                {/* Match bar */}
                <div className="mt-3">
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className="text-gray-500">Match</span>
                    <span className="font-medium text-gray-700">85%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div 
                      className={`bg-${role.color}-600 h-1.5 rounded-full`}
                      style={{ width: '85%' }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Market Insights */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-5 border border-indigo-200">
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-indigo-600" />
              Market Insights
            </h4>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <ChevronRight className="h-4 w-4 text-indigo-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">High demand for Machine Learning Engineers in tech industry</span>
              </div>
              <div className="flex items-start gap-2">
                <ChevronRight className="h-4 w-4 text-indigo-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">Average salary range: $120k - $180k</span>
              </div>
              <div className="flex items-start gap-2">
                <ChevronRight className="h-4 w-4 text-indigo-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">Top hiring companies: Google, Microsoft, Amazon</span>
              </div>
            </div>
          </div>

          {/* Preparation Tips */}
          <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <Target className="h-4 w-4 text-gray-700" />
              How to prepare for these roles
            </h4>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <Star className="h-3 w-3 text-yellow-500 fill-yellow-500 flex-shrink-0 mt-1" />
                <span className="text-sm text-gray-700">Master data structures and algorithms</span>
              </div>
              <div className="flex items-start gap-2">
                <Star className="h-3 w-3 text-yellow-500 fill-yellow-500 flex-shrink-0 mt-1" />
                <span className="text-sm text-gray-700">Build 3-5 projects showcasing your skills</span>
              </div>
              <div className="flex items-start gap-2">
                <Star className="h-3 w-3 text-yellow-500 fill-yellow-500 flex-shrink-0 mt-1" />
                <span className="text-sm text-gray-700">Practice system design for senior roles</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl text-sm font-medium hover:from-purple-700 hover:to-pink-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoleModal;