import React from 'react';
import { X, User, Mail, Phone, MapPin, Github, Linkedin, Twitter, Award, Calendar, Edit2 } from 'lucide-react';

const ProfileModal = ({ isOpen, onClose, user }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-xl font-bold text-gray-800">Profile</h3>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          
          {/* Profile Picture */}
          <div className="text-center mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold text-3xl mx-auto mb-3">
              {user.name.charAt(0)}
            </div>
            <h4 className="text-xl font-bold text-gray-800">{user.name}</h4>
            <p className="text-sm text-gray-500">Student • Computer Science</p>
            <button className="mt-2 text-xs text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1 mx-auto">
              <Edit2 className="h-3 w-3" /> Edit Profile
            </button>
          </div>

          {/* Contact Info */}
          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <Mail className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-700">daniel@forward.ai</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <Phone className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-700">+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <MapPin className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-700">San Francisco, CA</span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="text-center p-3 bg-indigo-50 rounded-xl">
              <Award className="h-4 w-4 text-indigo-600 mx-auto mb-1" />
              <p className="text-xs font-medium text-gray-700">78%</p>
              <p className="text-[9px] text-gray-500">Readiness</p>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-xl">
              <Calendar className="h-4 w-4 text-purple-600 mx-auto mb-1" />
              <p className="text-xs font-medium text-gray-700">8</p>
              <p className="text-[9px] text-gray-500">Skills</p>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-xl">
              <Award className="h-4 w-4 text-green-600 mx-auto mb-1" />
              <p className="text-xs font-medium text-gray-700">3</p>
              <p className="text-[9px] text-gray-500">Projects</p>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h5 className="text-sm font-semibold text-gray-700 mb-3">Connect</h5>
            <div className="flex gap-2">
              <button className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                <Github className="h-4 w-4 text-gray-700" />
              </button>
              <button className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                <Linkedin className="h-4 w-4 text-gray-700" />
              </button>
              <button className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                <Twitter className="h-4 w-4 text-gray-700" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl text-sm font-medium hover:from-indigo-700 hover:to-purple-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;