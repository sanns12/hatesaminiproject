import React from 'react';
import { X, BookOpen, ExternalLink, Zap, ChevronRight, Star, Target, Award } from 'lucide-react';

const ResourcesModal = ({ isOpen, onClose, resources, quickWins }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[85vh] overflow-auto">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-3 rounded-xl">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Learning Resources</h3>
              <p className="text-sm text-gray-500">Curated courses and materials for you</p>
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
          
          {/* Quick Wins */}
          {quickWins && quickWins.length > 0 && (
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-5 border border-green-200">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="h-5 w-5 text-green-600" />
                <h4 className="font-semibold text-gray-800">Quick Wins</h4>
              </div>
              <div className="space-y-2">
                {quickWins.map((win, index) => (
                  <div key={index} className="flex items-start gap-2 text-sm text-gray-700">
                    <ChevronRight className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                    {win}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Learning Path */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-5 border border-indigo-200">
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <Target className="h-4 w-4 text-indigo-600" />
              Recommended Learning Path
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xs font-bold">1</div>
                <span className="text-sm text-gray-700">Master machine learning fundamentals</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xs font-bold">2</div>
                <span className="text-sm text-gray-700">Learn TensorFlow for deep learning</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xs font-bold">3</div>
                <span className="text-sm text-gray-700">Practice with pandas for data manipulation</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xs font-bold">4</div>
                <span className="text-sm text-gray-700">Build end-to-end ML projects</span>
              </div>
            </div>
          </div>

          {/* Resource Cards */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">Recommended Courses</h4>
            <div className="grid grid-cols-2 gap-4">
              {resources.map((resource, index) => (
                <div key={index} className="bg-white rounded-xl p-5 border border-gray-200 hover:shadow-lg transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`p-2 rounded-lg ${
                      index === 0 ? 'bg-purple-100' :
                      index === 1 ? 'bg-blue-100' :
                      index === 2 ? 'bg-green-100' : 'bg-orange-100'
                    }`}>
                      <BookOpen className={`h-4 w-4 ${
                        index === 0 ? 'text-purple-600' :
                        index === 1 ? 'text-blue-600' :
                        index === 2 ? 'text-green-600' : 'text-orange-600'
                      }`} />
                    </div>
                    <ExternalLink className="h-4 w-4 text-gray-400 hover:text-gray-600 cursor-pointer" />
                  </div>
                  <h5 className="font-semibold text-gray-800 mb-1 capitalize">{resource.skill}</h5>
                  <p className="text-xs text-gray-500 mb-2">{resource.platform}</p>
                  <p className="text-xs font-medium text-gray-700">{resource.course}</p>
                  <button className="mt-3 text-xs text-blue-600 hover:text-blue-800 font-medium">
                    Start Learning →
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Platform Recommendations */}
          <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
            <h4 className="font-semibold text-gray-800 mb-3">Recommended Platforms</h4>
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-2">
                <img src="https://coursera.org/favicon.ico" alt="Coursera" className="w-6 h-6 mx-auto mb-1" />
                <p className="text-xs font-medium">Coursera</p>
              </div>
              <div className="text-center p-2">
                <img src="https://udemy.com/favicon.ico" alt="Udemy" className="w-6 h-6 mx-auto mb-1" />
                <p className="text-xs font-medium">Udemy</p>
              </div>
              <div className="text-center p-2">
                <img src="https://edx.org/favicon.ico" alt="edX" className="w-6 h-6 mx-auto mb-1" />
                <p className="text-xs font-medium">edX</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl text-sm font-medium hover:from-blue-700 hover:to-cyan-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResourcesModal;