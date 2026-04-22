import React, { useState, useEffect } from 'react';
import { 
  Briefcase, Users, TrendingUp, Award, BarChart3, PieChart,
  X, Menu, LogOut, UserPlus, Activity, Star, Code,
  AlertCircle, RefreshCw, Trash2, School, Rocket, Medal, Trophy,
  Eye, Search, Filter, Calendar, CheckCircle, Clock, Zap,
  MessageSquare, Settings, Home, FileText, Target, BookOpen,
  Crown
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { 
  getDashboardStats, 
  getAllStudents, 
  getSkillAnalytics, 
  createStudent,
  deleteStudent,
  adminLogout
} from '../services/adminApi';
import AdminFeedback from './AdminFeedback';

const AdminDashboard = ({ onLogout, adminName = "Admin" }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState(null);
  const [skillData, setSkillData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  
  const [newStudent, setNewStudent] = useState({
    name: '',
    email: '',
    department: '',
    skills: '',
    readiness_score: 50,
    level: 'MEDIUM'
  });
  const [isAdding, setIsAdding] = useState(false);

  const departments = ['Computer Science', 'Information Technology', 'Data Science', 'Electronics', 'Mechanical', 'Civil'];

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [statsData, studentsData, skillsData] = await Promise.all([
        getDashboardStats(),
        getAllStudents({ limit: 100 }),
        getSkillAnalytics()
      ]);
      setStats(statsData);
      setStudents(studentsData.students || []);
      setSkillData(skillsData);
    } catch (error) {
      console.error('Error fetching data:', error);
      setError(error.message || 'Failed to load dashboard data');
      toast.error('Failed to load dashboard data. Please check if backend is running.');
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
      if (selectedDepartment) params.department = selectedDepartment;
      
      const data = await getAllStudents(params);
      setStudents(data.students || []);
    } catch (error) {
      console.error('Error searching:', error);
      toast.error('Error searching students');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery || selectedSkill || selectedLevel || selectedDepartment) {
        handleSearch();
      } else {
        fetchAllData();
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery, selectedSkill, selectedLevel, selectedDepartment]);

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
        newStudent.level,
        newStudent.department || 'Not Specified'
      );
      
      if (result.success) {
        toast.success('Student added successfully!');
        setShowAddModal(false);
        setNewStudent({ name: '', email: '', department: '', skills: '', readiness_score: 50, level: 'MEDIUM' });
        await fetchAllData();
      } else {
        toast.error(result.error || 'Failed to add student');
      }
    } catch (error) {
      console.error('Error adding student:', error);
      toast.error('Error adding student');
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
      case 'HIGH': return 'bg-green-900/50 text-green-400 border-green-500/30';
      case 'MEDIUM': return 'bg-orange-900/50 text-orange-400 border-orange-500/30';
      case 'LOW': return 'bg-red-900/50 text-red-400 border-red-500/30';
      default: return 'bg-gray-700 text-gray-400 border-gray-600';
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 50) return 'text-orange-400';
    return 'text-red-400';
  };

  const renderContent = () => {
    switch(activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {stats && (
              <div className="grid grid-cols-4 gap-4">
                <div className="bg-gray-800/50 rounded-xl p-5 border border-gray-700">
                  <Users className="h-6 w-6 text-blue-400 mb-2" />
                  <p className="text-3xl font-bold text-white">{stats.total_students || 0}</p>
                  <p className="text-xs text-gray-400">Total Students</p>
                </div>
                <div className="bg-gray-800/50 rounded-xl p-5 border border-gray-700">
                  <Activity className="h-6 w-6 text-green-400 mb-2" />
                  <p className="text-3xl font-bold text-white">{stats.active_this_week || 0}</p>
                  <p className="text-xs text-gray-400">Active This Week</p>
                </div>
                <div className="bg-gray-800/50 rounded-xl p-5 border border-gray-700">
                  <Trophy className="h-6 w-6 text-purple-400 mb-2" />
                  <p className="text-3xl font-bold text-white">{stats.placement_ready || 0}</p>
                  <p className="text-xs text-gray-400">Placement Ready</p>
                </div>
                <div className="bg-gray-800/50 rounded-xl p-5 border border-gray-700">
                  <TrendingUp className="h-6 w-6 text-orange-400 mb-2" />
                  <p className="text-3xl font-bold text-white">{stats.average_score || 0}%</p>
                  <p className="text-xs text-gray-400">Avg Readiness</p>
                </div>
              </div>
            )}

            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <PieChart className="h-5 w-5 text-purple-400" />
                Readiness Level Distribution
              </h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-green-900/30 rounded-xl p-4 text-center border border-green-500/30">
                  <Medal className="h-8 w-8 text-green-400 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-green-400">{stats?.level_distribution?.HIGH || 0}</p>
                  <p className="text-sm text-green-400">High Ready (80-100%)</p>
                </div>
                <div className="bg-orange-900/30 rounded-xl p-4 text-center border border-orange-500/30">
                  <Rocket className="h-8 w-8 text-orange-400 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-orange-400">{stats?.level_distribution?.MEDIUM || 0}</p>
                  <p className="text-sm text-orange-400">Medium Ready (50-79%)</p>
                </div>
                <div className="bg-red-900/30 rounded-xl p-4 text-center border border-red-500/30">
                  <AlertCircle className="h-8 w-8 text-red-400 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-red-400">{stats?.level_distribution?.LOW || 0}</p>
                  <p className="text-sm text-red-400">Low Ready (0-49%)</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-400" />
                Most Common Skills
              </h3>
              <div className="space-y-3">
                {skillData?.skills?.slice(0, 5).map((skill, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-gray-300">{skill.name}</span>
                      <span className="text-gray-400">{skill.count} students</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-purple-500 to-indigo-500 h-2 rounded-full"
                        style={{ width: `${(skill.count / (stats?.total_students || 1)) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Users className="h-5 w-5 text-purple-400" />
                Recent Students
              </h3>
              <div className="space-y-3">
                {students.slice(0, 5).map((student) => (
                  <div key={student.id} className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-900/50 rounded-lg flex items-center justify-center text-purple-400 font-bold">
                        {student.name?.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-gray-200">{student.name}</p>
                        <p className="text-xs text-gray-500">{student.email}</p>
                        <p className="text-xs text-gray-400">
                          {student.department && student.department !== 'Not Specified' 
                            ? student.department 
                            : 'Department not specified'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getLevelColor(student.level)}`}>
                        {student.level}
                      </span>
                      <span className={`text-sm font-semibold ${getScoreColor(student.readiness_score)}`}>
                        {student.readiness_score}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setShowAddModal(true)}
                className="bg-gradient-to-r from-purple-800 to-indigo-800 text-white rounded-xl p-5 text-center hover:shadow-lg transition-all border border-purple-500/30"
              >
                <UserPlus className="h-8 w-8 mx-auto mb-2 text-purple-400" />
                <p className="font-semibold">Add New Student</p>
                <p className="text-xs text-gray-400 mt-1">Manually add student record</p>
              </button>
              <div className="bg-gradient-to-r from-orange-800 to-red-800 rounded-xl p-5 text-center border border-orange-500/30">
                <School className="h-8 w-8 mx-auto mb-2 text-orange-400" />
                <p className="font-semibold text-white">Total Students</p>
                <p className="text-2xl font-bold text-white">{stats?.total_students || 0}</p>
              </div>
            </div>
          </div>
        );

      case 'students':
        return (
          <div className="bg-gray-800/50 rounded-xl border border-gray-700 overflow-hidden">
            <div className="p-6 border-b border-gray-700">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <Users className="h-5 w-5 text-purple-400" />
                  Student Directory ({students.length} students)
                </h3>
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                    <input
                      type="text"
                      placeholder="Search by name or email..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 pr-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-sm text-white w-64 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <select
                    value={selectedSkill}
                    onChange={(e) => setSelectedSkill(e.target.value)}
                    className="px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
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
                    className="px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="">All Levels</option>
                    <option value="HIGH">HIGH</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="LOW">LOW</option>
                  </select>
                  <select
                    value={selectedDepartment}
                    onChange={(e) => setSelectedDepartment(e.target.value)}
                    className="px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="">All Departments</option>
                    {departments.map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {loading ? (
              <div className="p-12 text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-2 border-purple-500 border-t-transparent mx-auto"></div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-900/50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Student</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Email</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Department</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Score</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Level</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Skills</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-700">
                    {students.map((student) => (
                      <tr key={student.id} className="hover:bg-gray-700/30 transition-all">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-purple-900/50 rounded-lg flex items-center justify-center text-purple-400 font-bold text-sm">
                              {student.name?.charAt(0)}
                            </div>
                            <span className="text-sm font-medium text-gray-200">{student.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-400">{student.email}</td>
                        <td className="px-6 py-4 text-sm text-gray-400">
                          {student.department && student.department !== 'Not Specified' 
                            ? student.department 
                            : 'Not Specified'}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <span className={`text-sm font-semibold ${getScoreColor(student.readiness_score)}`}>
                              {student.readiness_score}%
                            </span>
                            <div className="w-16 bg-gray-700 rounded-full h-1.5">
                              <div className="bg-purple-500 h-1.5 rounded-full" style={{ width: `${student.readiness_score}%` }}></div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getLevelColor(student.level)}`}>
                            {student.level}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-1">
                            {student.skills?.slice(0, 2).map((skill, idx) => (
                              <span key={idx} className="px-2 py-0.5 bg-gray-700 text-gray-300 rounded text-xs">
                                {skill}
                              </span>
                            ))}
                            {student.skills?.length > 2 && (
                              <span className="px-2 py-0.5 bg-gray-700 text-gray-500 rounded text-xs">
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
                            className="p-1 text-red-400 hover:bg-red-900/20 rounded-lg transition-all"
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
        );

      case 'skills':
        return (
          <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Code className="h-5 w-5 text-purple-400" />
              Skill Distribution Analytics
            </h3>
            <div className="space-y-4">
              {skillData?.skills?.map((skill, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-gray-300">{skill.name}</span>
                    <span className="text-gray-400">{skill.count} students ({Math.round((skill.count / (stats?.total_students || 1)) * 100)}%)</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-indigo-500 h-3 rounded-full"
                      style={{ width: `${(skill.count / (stats?.total_students || 1)) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'feedback':
        return <AdminFeedback />;

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex">
      
      <div className={`${sidebarOpen ? 'w-72' : 'w-20'} bg-gray-900/80 backdrop-blur-md shadow-xl border-r border-gray-700 transition-all duration-300 flex flex-col`}>
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-2.5 rounded-xl shadow-lg">
                <Briefcase className="h-6 w-6 text-white" />
              </div>
              {sidebarOpen && <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">FORWARD</span>}
            </div>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-gray-800 rounded-lg">
              {sidebarOpen ? <X className="h-5 w-5 text-gray-400" /> : <Menu className="h-5 w-5 text-gray-400" />}
            </button>
          </div>
        </div>

        <div className="p-5 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md">
              A
            </div>
            {sidebarOpen && (
              <div>
                <p className="font-semibold text-gray-200">{adminName}</p>
                <p className="text-xs text-gray-500">Administrator</p>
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
              { icon: MessageSquare, label: 'Feedback', id: 'feedback' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === item.id
                    ? 'bg-gradient-to-r from-purple-800 to-indigo-800 text-white shadow-md'
                    : 'text-gray-400 hover:bg-gray-800'
                }`}
              >
                <item.icon className={`h-5 w-5 ${!sidebarOpen && 'mx-auto'}`} />
                {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-gray-800">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-900/20 rounded-xl transition-all"
          >
            <LogOut className={`h-5 w-5 ${!sidebarOpen && 'mx-auto'}`} />
            {sidebarOpen && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto px-8 py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-white">Admin Dashboard</h2>
              <p className="text-gray-400 text-sm">Track student progress and placement readiness</p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-700 to-indigo-700 text-white rounded-xl hover:shadow-lg transition-colors"
            >
              <UserPlus className="h-4 w-4" />
              <span className="text-sm">Add Student</span>
            </button>
          </div>
          
          {renderContent()}
        </div>
      </div>

      {/* Add Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full border border-gray-700">
            <div className="p-6 border-b border-gray-700 flex justify-between items-center">
              <h3 className="text-xl font-bold text-white">Add New Student</h3>
              <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-gray-700 rounded-full">
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Name *</label>
                <input
                  type="text"
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
                  className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Email *</label>
                <input
                  type="email"
                  value={newStudent.email}
                  onChange={(e) => setNewStudent({...newStudent, email: e.target.value})}
                  className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Department</label>
                <select
                  value={newStudent.department}
                  onChange={(e) => setNewStudent({...newStudent, department: e.target.value})}
                  className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select Department</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Skills (comma separated)</label>
                <input
                  type="text"
                  value={newStudent.skills}
                  onChange={(e) => setNewStudent({...newStudent, skills: e.target.value})}
                  className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Python, JavaScript, React"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Readiness Score</label>
                  <input
                    type="number"
                    value={newStudent.readiness_score}
                    onChange={(e) => setNewStudent({...newStudent, readiness_score: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Level</label>
                  <select
                    value={newStudent.level}
                    onChange={(e) => setNewStudent({...newStudent, level: e.target.value})}
                    className="w-full px-3 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="HIGH">HIGH (80-100%)</option>
                    <option value="MEDIUM">MEDIUM (50-79%)</option>
                    <option value="LOW">LOW (0-49%)</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-700 flex gap-3">
              <button onClick={() => setShowAddModal(false)} className="flex-1 px-4 py-2 border border-gray-600 rounded-lg text-gray-300 hover:bg-gray-700">Cancel</button>
              <button onClick={handleAddStudent} disabled={isAdding} className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-700 to-indigo-700 text-white rounded-lg hover:shadow-lg disabled:opacity-50">
                {isAdding ? 'Adding...' : 'Add Student'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedStudent && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full border border-gray-700">
            <div className="p-6 border-b border-gray-700">
              <h3 className="text-xl font-bold text-white">Delete Student</h3>
            </div>
            <div className="p-6">
              <p className="text-gray-300">Are you sure you want to delete <span className="font-semibold text-white">{selectedStudent.name}</span>?</p>
              <p className="text-sm text-gray-500 mt-1">This action cannot be undone.</p>
            </div>
            <div className="p-6 border-t border-gray-700 flex gap-3">
              <button onClick={() => setShowDeleteModal(false)} className="flex-1 px-4 py-2 border border-gray-600 rounded-lg text-gray-300 hover:bg-gray-700">Cancel</button>
              <button onClick={handleDeleteStudent} className="flex-1 px-4 py-2 bg-red-700 text-white rounded-lg hover:bg-red-800">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;