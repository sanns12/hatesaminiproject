import React from 'react';
import { X, Clock, Calendar, Target, ChevronRight, Award, TrendingUp, CheckCircle } from 'lucide-react';

const TimelineModal = ({ isOpen, onClose, timeline, nextMilestone }) => {
  if (!isOpen) return null;

  const milestones = [
    { month: 'Month 1', tasks: ['Learn core concepts', 'Build 2 projects'], completed: true },
    { month: 'Month 2', tasks: ['Practice DSA', 'Mock interviews'], completed: false },
    { month: 'Month 3', tasks: ['Apply to companies', 'Final preparation'], completed: false },
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-auto">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-orange-600 to-amber-600 p-3 rounded-xl">
              <Clock className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Preparation Timeline</h3>
              <p className="text-sm text-gray-500">Your roadmap to placement success</p>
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
          
          {/* Current Timeline */}
          <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-5 border border-orange-200">
            <div className="flex items-center gap-3 mb-3">
              <Calendar className="h-5 w-5 text-orange-600" />
              <h4 className="font-semibold text-gray-800">Current Timeline</h4>
            </div>
            <p className="text-gray-700 text-sm mb-2">{timeline || '2-3 months of focused preparation'}</p>
          </div>

          {/* Next Milestone */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-5 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Target className="h-5 w-5" />
              <h4 className="font-semibold">Next Milestone</h4>
            </div>
            <p className="text-white/90 text-lg font-medium">{nextMilestone || 'Build 2-3 projects'}</p>
            <p className="text-white/70 text-sm mt-1">Complete by: March 2026</p>
          </div>

          {/* Detailed Timeline */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-gray-600" />
              Detailed Timeline
            </h4>
            <div className="space-y-4">
              {milestones.map((milestone, index) => (
                <div key={index} className="relative pl-8">
                  {/* Timeline line */}
                  {index < milestones.length - 1 && (
                    <div className="absolute left-3 top-6 bottom-0 w-0.5 bg-gray-200"></div>
                  )}
                  
                  {/* Timeline dot */}
                  <div className={`absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center ${
                    milestone.completed ? 'bg-green-100' : 'bg-gray-100'
                  }`}>
                    {milestone.completed ? (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    ) : (
                      <span className="text-xs font-medium text-gray-600">{index + 1}</span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="bg-white rounded-xl p-4 border border-gray-200">
                    <h5 className="font-semibold text-gray-800 mb-2">{milestone.month}</h5>
                    <ul className="space-y-1">
                      {milestone.tasks.map((task, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                          <ChevronRight className="h-3 w-3 text-gray-400 flex-shrink-0 mt-1" />
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tips */}
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
            <h4 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
              <Award className="h-4 w-4" />
              Timeline Tips
            </h4>
            <ul className="space-y-1 text-sm text-blue-700">
              <li>• Stay consistent with daily practice</li>
              <li>• Track your progress weekly</li>
              <li>• Adjust timeline based on your learning pace</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-xl text-sm font-medium hover:from-orange-700 hover:to-amber-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default TimelineModal;