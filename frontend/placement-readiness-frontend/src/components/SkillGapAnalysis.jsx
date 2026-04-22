import React from 'react';
import { CheckCircle, XCircle, BookOpen, ChevronRight } from 'lucide-react';

const SkillGapAnalysis = ({ detectedSkills, missingSkills, skillPlan }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Skill Gap Analysis</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Detected Skills */}
        <div>
          <div className="flex items-center mb-3">
            <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
            <h4 className="font-medium text-gray-700">Detected Skills ({detectedSkills.length})</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {detectedSkills.map((skill, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Missing Skills - You might want to extract these from the response */}
        <div>
          <div className="flex items-center mb-3">
            <XCircle className="h-5 w-5 text-red-500 mr-2" />
            <h4 className="font-medium text-gray-700">Skills to Develop</h4>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-gray-600">{skillPlan}</p>
          </div>
        </div>
      </div>

      {/* Learning Resources Preview */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <BookOpen className="h-5 w-5 text-blue-600 mr-2" />
            <span className="text-sm font-medium text-blue-800">Ready to start learning?</span>
          </div>
          <button className="text-sm text-blue-600 hover:text-blue-800 font-medium flex items-center">
            View Resources <ChevronRight className="h-4 w-4 ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SkillGapAnalysis;