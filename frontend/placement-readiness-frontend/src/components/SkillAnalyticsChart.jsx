import React, { useState, useEffect } from 'react';
import { TrendingUp, Users, Search, X } from 'lucide-react';
import { getSkillAnalytics, getStudentsBySkill } from '../services/adminApi';

const SkillAnalyticsChart = () => {
  const [skillData, setSkillData] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [skillStudents, setSkillStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSkillData();
  }, []);

  const fetchSkillData = async () => {
    try {
      const data = await getSkillAnalytics();
      setSkillData(data);
    } catch (error) {
      console.error('Error fetching skill data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSkillClick = async (skillName) => {
    try {
      const data = await getStudentsBySkill(skillName);
      setSelectedSkill(skillName);
      setSkillStudents(data.students);
    } catch (error) {
      console.error('Error fetching students by skill:', error);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl p-6 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-indigo-600 border-t-transparent mx-auto"></div>
        <p className="text-gray-500 mt-2">Loading skill data...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-indigo-600" />
          Skill Analytics
        </h3>
        <p className="text-sm text-gray-500">Distribution of skills across students</p>
      </div>

      <div className="p-6">
        {selectedSkill ? (
          <>
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-gray-800">Students with {selectedSkill}</h4>
              <button
                onClick={() => {
                  setSelectedSkill(null);
                  setSkillStudents([]);
                }}
                className="p-1 hover:bg-gray-100 rounded-full"
              >
                <X className="h-4 w-4 text-gray-500" />
              </button>
            </div>
            <div className="space-y-2 max-h-64 overflow-auto">
              {skillStudents.map((student, idx) => (
                <div key={idx} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 font-bold text-sm">
                    {student.name?.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{student.name}</p>
                    <p className="text-xs text-gray-500">Score: {student.readiness_score}%</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="space-y-3">
            {skillData?.skills?.slice(0, 10).map((skill, idx) => (
              <div
                key={idx}
                onClick={() => handleSkillClick(skill.name)}
                className="group cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
              >
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-700 group-hover:text-indigo-600">
                    {skill.name}
                  </span>
                  <span className="text-gray-500">{skill.count} students</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-indigo-500 to-purple-600 h-2 rounded-full transition-all"
                    style={{ width: `${(skill.count / skillData.total_unique_skills) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="p-4 bg-gray-50 border-t border-gray-200">
        <p className="text-xs text-gray-500 flex items-center gap-1">
          <Users className="h-3 w-3" />
          Total unique skills: {skillData?.total_unique_skills}
        </p>
      </div>
    </div>
  );
};

export default SkillAnalyticsChart;