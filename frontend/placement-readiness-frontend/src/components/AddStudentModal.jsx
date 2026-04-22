import React, { useState } from 'react';
import { X, User, Mail, Phone, MapPin, GraduationCap, Code, Briefcase, Award, Plus, XCircle } from 'lucide-react';
import { createStudent } from '../services/adminApi';

const AddStudentModal = ({ isOpen, onClose, onStudentAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    department: '',
    year: '4th Year',
    skills: [],
    weak_skills: [],
    projects: 0,
    internships: 0,
    applied_companies: [],
    interview_status: 'Not Started',
    readiness_score: 50,
    level: 'MEDIUM'
  });

  const [skillInput, setSkillInput] = useState('');
  const [weakSkillInput, setWeakSkillInput] = useState('');
  const [companyInput, setCompanyInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const addSkill = () => {
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, skillInput.trim()]
      }));
      setSkillInput('');
    }
  };

  const removeSkill = (skill) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skill)
    }));
  };

  const addWeakSkill = () => {
    if (weakSkillInput.trim() && !formData.weak_skills.includes(weakSkillInput.trim())) {
      setFormData(prev => ({
        ...prev,
        weak_skills: [...prev.weak_skills, weakSkillInput.trim()]
      }));
      setWeakSkillInput('');
    }
  };

  const removeWeakSkill = (skill) => {
    setFormData(prev => ({
      ...prev,
      weak_skills: prev.weak_skills.filter(s => s !== skill)
    }));
  };

  const addCompany = () => {
    if (companyInput.trim() && !formData.applied_companies.includes(companyInput.trim())) {
      setFormData(prev => ({
        ...prev,
        applied_companies: [...prev.applied_companies, companyInput.trim()]
      }));
      setCompanyInput('');
    }
  };

  const removeCompany = (company) => {
    setFormData(prev => ({
      ...prev,
      applied_companies: prev.applied_companies.filter(c => c !== company)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const result = await createStudent(formData);
      if (result.success) {
        onStudentAdded();
        onClose();
        resetForm();
      } else {
        setError('Failed to add student');
      }
    } catch (err) {
      setError(err.detail || 'Error adding student');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      location: '',
      department: '',
      year: '4th Year',
      skills: [],
      weak_skills: [],
      projects: 0,
      internships: 0,
      applied_companies: [],
      interview_status: 'Not Started',
      readiness_score: 50,
      level: 'MEDIUM'
    });
    setSkillInput('');
    setWeakSkillInput('');
    setCompanyInput('');
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[85vh] overflow-auto">
        
        {/* Header */}
        <div className="p-6 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-3 rounded-xl">
              <User className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Add New Student</h3>
              <p className="text-sm text-gray-500">Enter student details to add to the system</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          
          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-600 text-sm">
              {error}
            </div>
          )}

          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="John Doe"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="john@example.com"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="San Francisco, CA"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
              <div className="relative">
                <GraduationCap className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Computer Science"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
              <select
                name="year"
                value={formData.year}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option>1st Year</option>
                <option>2nd Year</option>
                <option>3rd Year</option>
                <option>4th Year</option>
              </select>
            </div>
          </div>

          {/* Skills Section */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Skills</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter skill (e.g., Python, React)"
              />
              <button
                type="button"
                onClick={addSkill}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.skills.map((skill, idx) => (
                <span key={idx} className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-sm flex items-center gap-1">
                  {skill}
                  <button type="button" onClick={() => removeSkill(skill)} className="hover:text-red-600">
                    <XCircle className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Weak Skills Section */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Skills to Improve</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={weakSkillInput}
                onChange={(e) => setWeakSkillInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addWeakSkill()}
                className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter skill gap"
              />
              <button
                type="button"
                onClick={addWeakSkill}
                className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.weak_skills.map((skill, idx) => (
                <span key={idx} className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-sm flex items-center gap-1">
                  {skill}
                  <button type="button" onClick={() => removeWeakSkill(skill)} className="hover:text-red-600">
                    <XCircle className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Projects</label>
              <input
                type="number"
                name="projects"
                value={formData.projects}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Internships</label>
              <input
                type="number"
                name="internships"
                value={formData.internships}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Readiness Score</label>
              <input
                type="number"
                name="readiness_score"
                value={formData.readiness_score}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg"
              />
            </div>
          </div>

          {/* Level and Status */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Level</label>
              <select
                name="level"
                value={formData.level}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg"
              >
                <option value="HIGH">HIGH</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="LOW">LOW</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Interview Status</label>
              <select
                name="interview_status"
                value={formData.interview_status}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg"
              >
                <option>Not Started</option>
                <option>Phone Screen</option>
                <option>Technical Round</option>
                <option>Final Round</option>
                <option>Offer Received</option>
              </select>
            </div>
          </div>

          {/* Applied Companies */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Applied Companies</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={companyInput}
                onChange={(e) => setCompanyInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addCompany()}
                className="flex-1 px-3 py-2 border border-gray-200 rounded-lg"
                placeholder="Enter company name"
              />
              <button
                type="button"
                onClick={addCompany}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.applied_companies.map((company, idx) => (
                <span key={idx} className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-sm flex items-center gap-1">
                  {company}
                  <button type="button" onClick={() => removeCompany(company)} className="hover:text-red-600">
                    <XCircle className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 disabled:opacity-50"
            >
              {isSubmitting ? 'Adding...' : 'Add Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStudentModal;