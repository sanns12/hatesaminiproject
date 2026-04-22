import React, { useState, useEffect } from 'react';
import { 
  Briefcase, Users, TrendingUp, Award, BarChart3, PieChart,
  X, Menu, LogOut, UserPlus, Activity, Star, Code,
  AlertCircle, RefreshCw, Trash2, School, Rocket, Medal, Trophy,
  Eye, Search, Filter, Calendar, CheckCircle, Clock, Zap
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { 
  getDashboardStats, 
  getAllStudents, 
  getSkillAnalytics, 
  getPlacementStats,
  generateDemoData,
  createStudent,
  deleteStudent,
  adminLogout
} from '../services/adminApi';

const AdminDashboard = ({ onLogout, adminName = "Admin" }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState(null);
  const [skillData, setSkillData] = useState(null);
  const [placementData, setPlacementData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  
  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  
  // Add Student Form State
  const [newStudent, setNewStudent] = useState({
    name: '',
    email: '',
    skills: '',
    readiness_score: 50,
    level: 'MEDIUM'
  });
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [statsData, studentsData, skillsData, placementStats] = await Promise.all([
        getDashboardStats(),
        getAllStudents({ limit: 100 }),
        getSkillAnalytics(),
        getPlacementStats()
      ]);
      setStats(statsData);
      setStudents(studentsData.students || []);
      setSkillData(skillsData);
      setPlacementData(placementStats);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    setLoading(true);
    try {
      const params = {};
      if (searchQuery) params.search = searchQuery;
      if (selectedSkill) params.skill = selectedSkill;
      if (selectedLevel) params.level = selectedLevel;
      
      const data = await getAllStudents(params);
      setStudents(data.students || []);
    } catch (error) {
      console.error('Error searching:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery || selectedSkill || selectedLevel) {
        handleSearch();
      } else {
        fetchAllData();
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery, selectedSkill, selectedLevel]);

  const handleGenerateDemoData = async () => {
    try {
      const result = await generateDemoData();
      toast.success(result.message);
      await fetchAllData();
    } catch (error) {
      toast.error('Failed to generate demo data');
      console.error(error);
    }
  };

  const handleAddStudent = async () => {
    if (!newStudent.name || !newStudent.email) {
      toast.error('Please fill name and email');
      return;
    }
    
    setIsAdding(true);
    try {
      const result = await createStudent(
        newStudent.name,
        newStudent.email,
        newStudent.skills,
        newStudent.readiness_score,
        newStudent.level
      );
      if (result.success) {
        toast.success('Student added successfully!');
        setShowAddModal(false);
        setNewStudent({ name: '', email: '', skills: '', readiness_score: 50, level: 'MEDIUM' });
        await fetchAllData();
      } else {
        toast.error('Failed to add student');
      }
    } catch (error) {
      toast.error('Error adding student');
      console.error(error);
    } finally {
      setIsAdding(false);
    }
  };

  const handleDeleteStudent = async () => {
    if (!selectedStudent) return;
    
    try {
      const result = await deleteStudent(selectedStudent.id);
      if (result.success) {
        toast.success('Student deleted successfully!');
        setShowDeleteModal(false);
        setSelectedStudent(null);
        await fetchAllData();
      }
    } catch (error) {
      toast.error('Failed to delete student');
    }
  };

  const getLevelColor = (level) => {
    switch(level) {
      case 'HIGH': return 'bg-green-100 text-green-700';
      case 'MEDIUM': return 'bg-orange-100 text-orange-700';
      case 'LOW': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 50) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-72' : 'w-20'} bg-gradient-to-b from-indigo-900 to-purple-900 shadow-2xl transition-all duration-300 flex flex-col`}>
        <div className="p-6 border-b border-indigo-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white/10 p-2.5 rounded-xl">
                <Briefcase className="h-6 w-6 text-white" />
              </div>
              {sidebarOpen && (
                <div>
                  <h1 className="text-xl font-bold text-white">FORWARD</h1>
                  <p className="text-xs text-indigo-300">Admin Portal</p>
                </div>
              )}
            </div>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-white/10 rounded-xl">
              {sidebarOpen ? <X className="h-5 w-5 text-white" /> : <Menu className="h-5 w-5 text-white" />}
            </button>
          </div>
        </div>

        <div className="p-4 border-b border-indigo-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold">
              A
            </div>
            {sidebarOpen && (
              <div>
                <p className="font-semibold text-white">{adminName}</p>
                <p className="text-xs text-indigo-300">Administrator</p>
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 p-4">
          <nav className="space-y-1">
            {[
              { icon: BarChart3, label: 'Overview', id: 'overview' },
              { icon: Users, label: 'Students', id: 'students' },
              { icon: TrendingUp, label: 'Skill Analytics', id: 'skills' },
              { icon: Award, label: 'Placement Stats', id: 'placement' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === item.id
                    ? 'bg-white/20 text-white shadow-lg'
                    : 'text-indigo-200 hover:bg-white/10'
                }`}
              >
                <item.icon className={`h-5 w-5 ${!sidebarOpen && 'mx-auto'}`} />
                {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-indigo-700">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-300 hover:bg-red-500/20 rounded-xl transition-all"
          >
            <LogOut className={`h-5 w-5 ${!sidebarOpen && 'mx-auto'}`} />
            {sidebarOpen && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
          <div className="px-8 py-4 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Admin Dashboard</h2>
              <p className="text-sm text-gray-500">Track student progress and placement readiness</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleGenerateDemoData}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors"
              >
                <RefreshCw className="h-4 w-4" />
                <span className="text-sm">Demo Data</span>
              </button>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
              >
                <UserPlus className="h-4 w-4" />
                <span className="text-sm">Add Student</span>
              </button>
            </div>
          </div>
        </header>

        <div className="p-8">
          
          {/* Stats Cards */}
          {stats && (
            <div className="grid grid-cols-5 gap-4 mb-8">
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
                <Users className="h-6 w-6 text-blue-600 mb-2" />
                <p className="text-3xl font-bold text-gray-800">{stats.total_students || 0}</p>
                <p className="text-xs text-gray-500">Total Students</p>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
                <Activity className="h-6 w-6 text-green-600 mb-2" />
                <p className="text-3xl font-bold text-gray-800">{stats.active_this_week || 0}</p>
                <p className="text-xs text-gray-500">Active This Week</p>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
                <Trophy className="h-6 w-6 text-purple-600 mb-2" />
                <p className="text-3xl font-bold text-gray-800">{stats.placement_ready || 0}</p>
                <p className="text-xs text-gray-500">Placement Ready</p>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
                <TrendingUp className="h-6 w-6 text-orange-600 mb-2" />
                <p className="text-3xl font-bold text-gray-800">{stats.average_score || 0}%</p>
                <p className="text-xs text-gray-500">Avg Readiness</p>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
                <Star className="h-6 w-6 text-yellow-600 mb-2" />
                <p className="text-3xl font-bold text-gray-800">{stats.top_skills?.length || 0}</p>
                <p className="text-xs text-gray-500">Top Skills</p>
              </div>
            </div>
          )}

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <PieChart className="h-5 w-5 text-indigo-600" />
                  Readiness Level Distribution
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-green-50 rounded-xl p-4 text-center">
                    <Medal className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-green-700">{stats?.level_distribution?.HIGH || 0}</p>
                    <p className="text-sm text-green-600">High Ready (80-100%)</p>
                  </div>
                  <div className="bg-orange-50 rounded-xl p-4 text-center">
                    <Rocket className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-orange-700">{stats?.level_distribution?.MEDIUM || 0}</p>
                    <p className="text-sm text-orange-600">Medium Ready (50-79%)</p>
                  </div>
                  <div className="bg-red-50 rounded-xl p-4 text-center">
                    <AlertCircle className="h-8 w-8 text-red-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-red-700">{stats?.level_distribution?.LOW || 0}</p>
                    <p className="text-sm text-red-600">Low Ready (0-49%)</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500" />
                  Top Skills
                </h3>
                <div className="space-y-3">
                  {skillData?.skills?.slice(0, 5).map((skill, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium text-gray-700">{skill.name}</span>
                        <span className="text-gray-500">{skill.count} students</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-indigo-500 to-purple-600 h-2 rounded-full"
                          style={{ width: `${(skill.count / (stats?.total_students || 1)) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <Users className="h-5 w-5 text-purple-600" />
                    Recent Students
                  </h3>
                  <div className="space-y-3">
                    {students.slice(0, 4).map((student) => (
                      <div key={student.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 font-bold text-sm">
                            {student.name?.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-800">{student.name}</p>
                            <p className="text-xs text-gray-500">{student.email}</p>
                          </div>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(student.level)}`}>
                          {student.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <Zap className="h-5 w-5 text-yellow-500" />
                    Quick Actions
                  </h3>
                  <div className="space-y-3">
                    <button
                      onClick={() => setShowAddModal(true)}
                      className="w-full py-3 bg-indigo-50 text-indigo-700 rounded-xl text-center font-medium hover:bg-indigo-100 transition-colors"
                    >
                      + Add New Student
                    </button>
                    <button
                      onClick={handleGenerateDemoData}
                      className="w-full py-3 bg-green-50 text-green-700 rounded-xl text-center font-medium hover:bg-green-100 transition-colors"
                    >
                      Generate Demo Data
                    </button>
                  </div>
                  <div className="mt-4 p-4 bg-gray-50 rounded-xl">
                    <p className="text-sm font-medium text-gray-700 mb-1">Total Students</p>
                    <p className="text-3xl font-bold text-indigo-600">{stats?.total_students || 0}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Students Tab */}
          {activeTab === 'students' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <h3 className="text-lg font-semibold text-gray-800">Student Directory ({students.length} students)</h3>
                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm w-48"
                      />
                    </div>
                    <select
                      value={selectedSkill}
                      onChange={(e) => setSelectedSkill(e.target.value)}
                      className="px-4 py-2 border border-gray-200 rounded-lg text-sm"
                    >
                      <option value="">All Skills</option>
                      <option value="python">Python</option>
                      <option value="javascript">JavaScript</option>
                      <option value="react">React</option>
                      <option value="sql">SQL</option>
                    </select>
                    <select
                      value={selectedLevel}
                      onChange={(e) => setSelectedLevel(e.target.value)}
                      className="px-4 py-2 border border-gray-200 rounded-lg text-sm"
                    >
                      <option value="">All Levels</option>
                      <option value="HIGH">HIGH</option>
                      <option value="MEDIUM">MEDIUM</option>
                      <option value="LOW">LOW</option>
                    </select>
                  </div>
                </div>
              </div>

              {loading ? (
                <div className="p-12 text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-2 border-indigo-600 border-t-transparent mx-auto"></div>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Student</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Email</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Score</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Level</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Skills</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {students.map((student) => (
                        <tr key={student.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600 font-bold text-sm">
                                {student.name?.charAt(0)}
                              </div>
                              <span className="text-sm font-medium text-gray-800">{student.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600">{student.email}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <span className={`text-sm font-semibold ${getScoreColor(student.readiness_score)}`}>
                                {student.readiness_score}%
                              </span>
                              <div className="w-16 bg-gray-200 rounded-full h-1.5">
                                <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: `${student.readiness_score}%` }}></div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(student.level)}`}>
                              {student.level}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex flex-wrap gap-1">
                              {student.skills?.slice(0, 2).map((skill, idx) => (
                                <span key={idx} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
                                  {skill}
                                </span>
                              ))}
                              {student.skills?.length > 2 && (
                                <span className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded text-xs">
                                  +{student.skills.length - 2}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() => {
                                setSelectedStudent(student);
                                setShowDeleteModal(true);
                              }}
                              className="p-1 text-red-600 hover:bg-red-50 rounded-lg"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Skill Analytics Tab */}
          {activeTab === 'skills' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Code className="h-5 w-5 text-indigo-600" />
                Skill Distribution Analytics
              </h3>
              <div className="space-y-4">
                {skillData?.skills?.map((skill, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-gray-700">{skill.name}</span>
                      <span className="text-gray-500">{skill.count} students ({Math.round((skill.count / (stats?.total_students || 1)) * 100)}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-indigo-500 to-purple-600 h-3 rounded-full"
                        style={{ width: `${(skill.count / (stats?.total_students || 1)) * 100}%` }}
                      ></div>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {skill.students?.slice(0, 3).map((student, i) => (
                        <span key={i} className="text-xs text-gray-500">#{student}</span>
                      ))}
                      {skill.students?.length > 3 && (
                        <span className="text-xs text-gray-400">+{skill.students.length - 3} more</span>
                      )}
                    </div>
                  </div>
                ))}
                {(!skillData?.skills || skillData.skills.length === 0) && (
                  <p className="text-center text-gray-500 py-8">No skill data available. Add students to see analytics.</p>
                )}
              </div>
            </div>
          )}

          {/* Placement Stats Tab */}
          {activeTab === 'placement' && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Award className="h-5 w-5 text-purple-600" />
                Placement Statistics
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-700 mb-3">Interview Status</h4>
                  <div className="space-y-3">
                    {placementData?.interview_status && Object.entries(placementData.interview_status).map(([status, count]) => (
                      <div key={status}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">{status}</span>
                          <span className="text-gray-500">{count} students</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              status === 'Offer Received' ? 'bg-green-500' :
                              status === 'Final Round' ? 'bg-blue-500' :
                              status === 'Technical Round' ? 'bg-purple-500' :
                              status === 'Phone Screen' ? 'bg-yellow-500' : 'bg-gray-400'
                            }`}
                            style={{ width: `${(count / (stats?.total_students || 1)) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-700 mb-3">Placement Readiness</h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">High Ready</span>
                        <span className="text-gray-500">{stats?.level_distribution?.HIGH || 0} students</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: `${((stats?.level_distribution?.HIGH || 0) / (stats?.total_students || 1)) * 100}%` }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Medium Ready</span>
                        <span className="text-gray-500">{stats?.level_distribution?.MEDIUM || 0} students</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-orange-500 h-2 rounded-full" style={{ width: `${((stats?.level_distribution?.MEDIUM || 0) / (stats?.total_students || 1)) * 100}%` }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Low Ready</span>
                        <span className="text-gray-500">{stats?.level_distribution?.LOW || 0} students</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-red-500 h-2 rounded-full" style={{ width: `${((stats?.level_distribution?.LOW || 0) / (stats?.total_students || 1)) * 100}%` }}></div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 p-4 bg-indigo-50 rounded-xl">
                    <p className="text-sm font-medium text-indigo-800">Placement Success Prediction</p>
                    <p className="text-2xl font-bold text-indigo-600 mt-1">{Math.round((stats?.placement_ready || 0) / (stats?.total_students || 1) * 100)}%</p>
                    <p className="text-xs text-indigo-600">students placement ready</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-xl font-bold text-gray-800">Add New Student</h3>
              <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                <input
                  type="text"
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                <input
                  type="email"
                  value={newStudent.email}
                  onChange={(e) => setNewStudent({...newStudent, email: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Skills (comma separated)</label>
                <input
                  type="text"
                  value={newStudent.skills}
                  onChange={(e) => setNewStudent({...newStudent, skills: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg"
                  placeholder="Python, JavaScript, React"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Readiness Score</label>
                  <input
                    type="number"
                    value={newStudent.readiness_score}
                    onChange={(e) => setNewStudent({...newStudent, readiness_score: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Level</label>
                  <select
                    value={newStudent.level}
                    onChange={(e) => setNewStudent({...newStudent, level: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg"
                  >
                    <option value="HIGH">HIGH (80-100%)</option>
                    <option value="MEDIUM">MEDIUM (50-79%)</option>
                    <option value="LOW">LOW (0-49%)</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex gap-3">
              <button onClick={() => setShowAddModal(false)} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
              <button onClick={handleAddStudent} disabled={isAdding} className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                {isAdding ? 'Adding...' : 'Add Student'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedStudent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-800">Delete Student</h3>
            </div>
            <div className="p-6">
              <p className="text-gray-700">Are you sure you want to delete <span className="font-semibold">{selectedStudent.name}</span>?</p>
              <p className="text-sm text-gray-500 mt-1">This action cannot be undone.</p>
            </div>
            <div className="p-6 border-t border-gray-200 flex gap-3">
              <button onClick={() => setShowDeleteModal(false)} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg">Cancel</button>
              <button onClick={handleDeleteStudent} className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;