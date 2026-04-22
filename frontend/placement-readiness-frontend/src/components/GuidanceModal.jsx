import React from 'react';
import { X, BookOpen, ChevronRight, Sparkles, Target, Clock, Award } from 'lucide-react';

const GuidanceModal = ({ isOpen, onClose, guidance }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-auto">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-3 rounded-xl">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Career Guidance</h3>
              <p className="text-sm text-gray-500">Personalized recommendations for your journey</p>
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
          
          {/* Main Guidance */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            <div className="flex items-start gap-3">
              <Sparkles className="h-5 w-5 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Your Current Status</h4>
                <p className="text-gray-700 text-sm">{guidance?.guidance}</p>
              </div>
            </div>
          </div>

          {/* Score Feedback */}
          <div className="bg-blue-50 rounded-xl p-5 border border-blue-200">
            <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
              <Award className="h-4 w-4 text-blue-600" />
              Score Analysis
            </h4>
            <p className="text-gray-700 text-sm">{guidance?.score_feedback}</p>
          </div>

          {/* Skill Plan */}
          <div className="bg-orange-50 rounded-xl p-5 border border-orange-200">
            <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
              <Target className="h-4 w-4 text-orange-600" />
              Skill Development Plan
            </h4>
            <p className="text-gray-700 text-sm">{guidance?.skill_plan}</p>
          </div>

          {/* Timeline */}
          <div className="bg-purple-50 rounded-xl p-5 border border-purple-200">
            <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
              <Clock className="h-4 w-4 text-purple-600" />
              Timeline
            </h4>
            <p className="text-gray-700 text-sm">{guidance?.timeline}</p>
          </div>

          {/* Next Milestone */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-5 text-white">
            <h4 className="font-semibold mb-2 flex items-center gap-2">
              <Target className="h-4 w-4" />
              Next Milestone
            </h4>
            <p className="text-white/90">{guidance?.next_milestone || 'Build 2-3 projects'}</p>
          </div>

          {/* Action Steps */}
          <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
            <h4 className="font-semibold text-gray-800 mb-3">Recommended Actions</h4>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <ChevronRight className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">Focus on mock interviews and system design</span>
              </div>
              <div className="flex items-start gap-2">
                <ChevronRight className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">Practice LeetCode problems daily</span>
              </div>
              <div className="flex items-start gap-2">
                <ChevronRight className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">Build 2-3 full-stack projects</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl text-sm font-medium hover:from-green-700 hover:to-emerald-700 transition-colors"
          >
            Got it, thanks!
          </button>
        </div>
      </div>
    </div>
  );
};

export default GuidanceModal;