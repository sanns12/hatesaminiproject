import React from 'react';
import { Briefcase, Star, TrendingUp, ChevronRight } from 'lucide-react';

const RoleRecommendations = ({ roles, roleAdvice }) => {
  // Parse the role advice string to extract match levels
  const parseRoleAdvice = (advice) => {
    if (!advice) return [];
    
    const roleMatches = advice.replace('ML-powered role recommendations: ', '').split(', ');
    return roleMatches.map(role => {
      if (role.includes('(Excellent match)')) {
        return { name: role.replace(' (Excellent match)', ''), match: 'Excellent', color: 'green' };
      } else if (role.includes('(Good match)')) {
        return { name: role.replace(' (Good match)', ''), match: 'Good', color: 'blue' };
      } else if (role.includes('(Needs preparation)')) {
        return { name: role.replace(' (Needs preparation)', ''), match: 'Needs Prep', color: 'yellow' };
      }
      return { name: role, match: 'Good', color: 'blue' };
    });
  };

  const parsedRoles = parseRoleAdvice(roleAdvice);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
        <Briefcase className="h-5 w-5 text-purple-500 mr-2" />
        Recommended Roles
      </h3>

      <div className="space-y-4">
        {parsedRoles.map((role, index) => (
          <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <div>
              <p className="font-medium text-gray-800">{role.name}</p>
              <div className="flex items-center mt-1">
                <Star className={`h-4 w-4 text-${role.color}-500 mr-1`} />
                <span className={`text-sm text-${role.color}-600 font-medium`}>
                  {role.match} Match
                </span>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-gray-400" />
          </div>
        ))}
      </div>

      {/* Market Demand */}
      <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-700">Market Demand</p>
            <p className="text-xs text-gray-500 mt-1">Based on current job market trends</p>
          </div>
          <div className="flex items-center">
            <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-sm font-semibold text-green-600">High</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleRecommendations;