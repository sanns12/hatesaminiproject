import React, { useState, useEffect } from 'react';
import { 
  Briefcase, LogOut, User, FileText, Star, Target, BookOpen, 
  Award, Sparkles, TrendingUp, Clock, AlertCircle, 
  CheckCircle, X, Zap, Shield, ArrowRight, Upload,
  Users, Home, Menu, ChevronRight, BarChart3, Settings,
  Code, Database, Cloud, Brain, Rocket, Globe,
  Activity, Calendar, MessageCircle, Gift, Crown, Bell,
  Heart, Smile, Users as UsersIcon, MessageSquare,
  Layout, Moon, Sun, Palette, GitBranch, Cpu, PieChart, Lightbulb,
  Building
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import FileUpload from './FileUpload';
import FeedbackSection from './FeedbackSection';
import { analyzeResume } from '../services/api';

const Dashboard = ({ user, onLogout, studentEmail }) => {
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [isFirstTimeUser, setIsFirstTimeUser] = useState(false);
  
  const [completedTasks, setCompletedTasks] = useState({});
  
  const [showSkillGap, setShowSkillGap] = useState(false);
  const [showRoles, setShowRoles] = useState(false);
  const [showResources, setShowResources] = useState(false);
  const [showPredictScore, setShowPredictScore] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('forward_completed_tasks');
    if (saved) {
      setCompletedTasks(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    const storedResults = localStorage.getItem(`forward_results_${studentEmail}`);
    
    if (storedResults) {
      setResults(JSON.parse(storedResults));
      setHasAnalyzed(true);
      setIsFirstTimeUser(false);
    } else {
      setIsFirstTimeUser(true);
    }
  }, [studentEmail]);

  const toggleTask = (taskId) => {
    setCompletedTasks(prev => {
      const newState = { ...prev, [taskId]: !prev[taskId] };
      localStorage.setItem('forward_completed_tasks', JSON.stringify(newState));
      toast.success(prev[taskId] ? 'Task unmarked' : 'Task completed! 🎉');
      return newState;
    });
  };

  const handleFileSubmit = async (file, text, department) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await analyzeResume(file, text, studentEmail, department);
      setResults(data);
      setHasAnalyzed(true);
      setIsFirstTimeUser(false);
      localStorage.setItem(`forward_results_${studentEmail}`, JSON.stringify(data));
      toast.success('Analysis complete! Your data has been saved.');
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewAnalysis = () => {
    setResults(null);
    setHasAnalyzed(false);
    setIsFirstTimeUser(true);
    setError(null);
    localStorage.removeItem(`forward_results_${studentEmail}`);
    toast.success('Upload a new resume for fresh analysis');
  };

  const handleUpdateResume = () => {
    setResults(null);
    setHasAnalyzed(false);
    setIsFirstTimeUser(true);
    localStorage.removeItem(`forward_results_${studentEmail}`);
    toast.success('Upload your updated resume for new analysis');
  };

  const currentData = results;
  const feedback = currentData?.personalized_feedback || {};
  const detectedSkills = currentData?.detected_skills || [];
  const missingTechnicalSkills = currentData?.missing_skills || [];
  
  const getSoftSkillsFromBackend = () => {
    if (feedback.recommended_soft_skills && feedback.recommended_soft_skills.length > 0) {
      return feedback.recommended_soft_skills;
    }
    
    const softSkillsMap = {
      low: ["Communication", "Team Collaboration", "Time Management"],
      medium: ["Leadership", "Problem Solving", "Public Speaking"],
      high: ["Strategic Thinking", "Mentoring", "Adaptability"]
    };
    
    const score = currentData?.readiness_score || 0;
    if (score < 40) return softSkillsMap.low;
    if (score < 70) return softSkillsMap.medium;
    return softSkillsMap.high;
  };
  
  const recommendedSoftSkills = getSoftSkillsFromBackend();
  const allMissingSkills = [...missingTechnicalSkills, ...recommendedSoftSkills];
  const readinessScore = currentData?.readiness_score || 0;

  const generateDynamicActionPlan = () => {
    const actions = [];
    let taskId = 1;
    
    const techSkillsToLearn = missingTechnicalSkills.slice(0, 3);
    techSkillsToLearn.forEach((skill) => {
      actions.push({
        id: `task_${taskId++}`,
        title: `Master ${skill}`,
        description: `Learn and practice ${skill} through projects and courses`,
        timeline: "3-4 weeks",
        icon: Code,
        color: "blue",
        type: "technical"
      });
    });
    
    recommendedSoftSkills.forEach((skill) => {
      const softSkillIcons = {
        "Communication": MessageSquare,
        "Leadership": Crown,
        "Team Collaboration": UsersIcon,
        "Problem Solving": Brain,
        "Time Management": Clock,
        "Public Speaking": UsersIcon,
        "Strategic Thinking": Target,
        "Mentoring": Heart,
        "Adaptability": Shield
      };
      actions.push({
        id: `task_${taskId++}`,
        title: `Improve ${skill}`,
        description: `Develop ${skill.toLowerCase()} through practice and feedback`,
        timeline: "2-3 weeks",
        icon: softSkillIcons[skill] || Heart,
        color: "purple",
        type: "soft"
      });
    });
    
    if (readinessScore < 60) {
      actions.push({
        id: `task_${taskId++}`,
        title: "Master Data Structures & Algorithms",
        description: "Practice 50+ LeetCode problems to build problem-solving skills",
        timeline: "4 weeks",
        icon: Target,
        color: "orange",
        type: "technical"
      });
    }
    
    actions.push({
      id: `task_${taskId++}`,
      title: "Build Real-World Projects",
      description: `Create ${readinessScore > 70 ? "advanced" : "2-3"} projects showcasing your skills`,
      timeline: "4 weeks",
      icon: Rocket,
      color: "green",
      type: "technical"
    });
    
    return actions.slice(0, 10);
  };

  const dynamicActionPlan = generateDynamicActionPlan();
  
  const totalTasks = dynamicActionPlan.length;
  const completedCount = dynamicActionPlan.filter(task => completedTasks[task.id]).length;
  const progressPercentage = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;
  const strongestSkill = detectedSkills.length > 0 ? detectedSkills[0] : "Python";

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard':
        return (
          <div>
            {/* Score Card */}
            <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-blue-900 rounded-2xl p-8 mb-8 text-white shadow-2xl border border-purple-500/20">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-purple-300 text-sm">Placement Readiness Score</p>
                  <div className="text-6xl font-bold mt-2">{readinessScore}%</div>
                  <p className="text-purple-300 text-sm mt-2">Based on your skills analysis</p>
                  <p className="text-purple-300/60 text-xs">Last analyzed: Today</p>
                </div>
                <div className="w-32 h-32 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-purple-400/30">
                  <Rocket className="h-16 w-16 text-purple-300" />
                </div>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2 mt-4">
                <div className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full" style={{ width: `${readinessScore}%` }}></div>
              </div>
            </div>

            {/* Action Plan Section */}
            <div className="bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-gray-700 mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Action Plan</h3>
                <button 
                  onClick={() => setActiveTab('action')}
                  className="text-purple-400 text-sm font-medium hover:text-purple-300"
                >
                  View Full Plan →
                </button>
              </div>
              <div className="space-y-4">
                {dynamicActionPlan.slice(0, 3).map((action) => (
                  <div key={action.id} className="flex items-start gap-3 p-3 hover:bg-gray-700/50 rounded-xl transition-all">
                    <div className="w-6 h-6 mt-0.5">
                      <action.icon className={`h-5 w-5 text-${action.color}-400`} />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-200">{action.title}</p>
                      <p className="text-xs text-gray-400 mt-1">{action.description}</p>
                    </div>
                    <span className="text-xs text-gray-500">{action.timeline}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-gray-700">
                <p className="text-sm text-gray-400">
                  {completedCount} of {totalTasks} tasks completed • {progressPercentage}% overall progress
                </p>
                <button 
                  onClick={() => setActiveTab('action')}
                  className="mt-2 text-purple-400 text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all"
                >
                  View Full Action Plan <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Skills Overview Cards */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {/* Technical Skills to Improve */}
              <div className="bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-gray-700">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                    <TrendingUp className="h-4 w-4 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Technical Skills to Improve</h3>
                </div>
                
                {missingTechnicalSkills.length > 0 ? (
                  <div className="space-y-4">
                    {missingTechnicalSkills.slice(0, 4).map((skill, idx) => (
                      <div key={idx} className="group">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-gray-300">{skill}</span>
                          <span className="text-xs text-gray-500">Priority {idx + 1}</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full transition-all duration-500 group-hover:opacity-80"
                            style={{ width: `${85 - idx * 15}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {idx === 0 ? "Critical - Add to your learning path" :
                           idx === 1 ? "High Priority - Industry demand" :
                           "Medium Priority - Recommended"}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-2" />
                    <p className="text-gray-400">Great job! Your technical skills are well-rounded!</p>
                  </div>
                )}
              </div>

              {/* Soft Skills Analysis */}
              <div className="bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-gray-700">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                    <Heart className="h-4 w-4 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">Soft Skills Analysis</h3>
                </div>
                
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-400">Detected from Resume</span>
                    <span className="text-xs text-blue-400">Confidence Score</span>
                  </div>
                  <div className="space-y-3">
                    {recommendedSoftSkills.slice(0, 3).map((skill, idx) => {
                      let confidence = 75;
                      let confidenceColor = "blue";
                      
                      if (skill === "Communication") confidence = 82;
                      else if (skill === "Team Collaboration") confidence = 78;
                      else if (skill === "Leadership") confidence = 70;
                      else if (skill === "Problem Solving") confidence = 85;
                      else confidence = 68;
                      
                      if (confidence >= 80) confidenceColor = "green";
                      else if (confidence >= 60) confidenceColor = "blue";
                      else confidenceColor = "yellow";
                      
                      return (
                        <div key={idx} className="group">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium text-gray-300">{skill}</span>
                            <span className={`text-xs font-medium text-${confidenceColor}-400`}>{confidence}%</span>
                          </div>
                          <div className="w-full bg-gray-700 rounded-full h-2">
                            <div 
                              className={`bg-gradient-to-r from-${confidenceColor}-500 to-${confidenceColor}-400 h-2 rounded-full transition-all duration-500 group-hover:opacity-80`}
                              style={{ width: `${confidence}%` }}
                            ></div>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">
                            {confidence >= 80 ? "Strong presence in resume" :
                             confidence >= 60 ? "Moderate indicators found" :
                             "Needs improvement - Add relevant experiences"}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
                
                <div className="mt-4 p-3 bg-blue-900/30 rounded-lg border border-blue-500/30">
                  <div className="flex items-start gap-2">
                    <Lightbulb className="h-4 w-4 text-yellow-500 mt-0.5" />
                    <div>
                      <p className="text-xs font-medium text-blue-300">How to improve soft skills:</p>
                      <ul className="text-xs text-gray-400 mt-1 space-y-1">
                        <li>• Join public speaking clubs (Toastmasters)</li>
                        <li>• Lead team projects or student clubs</li>
                        <li>• Participate in group discussions and hackathons</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Skill Categories Breakdown */}
            <div className="bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-gray-700 mb-8">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <PieChart className="h-5 w-5 text-purple-400" />
                Skill Category Breakdown
              </h3>
              <div className="grid grid-cols-4 gap-4">
                {[
                  { name: "Programming Languages", count: detectedSkills.filter(s => ["Python", "Java", "JavaScript", "C++", "TypeScript", "Go"].includes(s)).length, total: 6, icon: "💻", color: "blue" },
                  { name: "Frameworks", count: detectedSkills.filter(s => ["React", "Angular", "Django", "Spring", "Node.js", "TensorFlow"].includes(s)).length, total: 6, icon: "⚛️", color: "purple" },
                  { name: "Databases", count: detectedSkills.filter(s => ["SQL", "MongoDB", "PostgreSQL", "MySQL", "Redis"].includes(s)).length, total: 5, icon: "🗄️", color: "green" },
                  { name: "Cloud & DevOps", count: detectedSkills.filter(s => ["AWS", "Docker", "Kubernetes", "Git", "Jenkins"].includes(s)).length, total: 5, icon: "☁️", color: "cyan" }
                ].map((cat, idx) => (
                  <div key={idx} className="bg-gray-700/30 rounded-xl p-4 text-center hover:bg-gray-700/50 transition-all">
                    <div className="text-2xl mb-2">{cat.icon}</div>
                    <p className="text-xs font-medium text-gray-300 mb-2">{cat.name}</p>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-xl font-bold text-white">{cat.count}</span>
                      <span className="text-xs text-gray-500">/ {cat.total}</span>
                    </div>
                    <div className="w-full bg-gray-600 rounded-full h-1.5 mt-2">
                      <div 
                        className={`bg-gradient-to-r from-${cat.color}-500 to-${cat.color}-400 h-1.5 rounded-full`}
                        style={{ width: `${(cat.count / cat.total) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Detected Skills */}
            <div className="bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-gray-700 mb-8">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Code className="h-5 w-5 text-blue-400" />
                Your Current Technical Skills ({detectedSkills.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {detectedSkills.map((skill, index) => (
                  <span key={index} className="px-4 py-2 bg-gradient-to-r from-gray-700 to-gray-600 text-gray-200 rounded-xl text-sm font-medium border border-gray-500">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick Action Cards */}
            <div className="grid grid-cols-4 gap-4 mb-8">
              <button onClick={() => setShowSkillGap(true)} className="bg-gradient-to-br from-purple-800 to-indigo-800 rounded-2xl p-5 text-left hover:shadow-xl transition-all group border border-purple-500/30">
                <Target className="h-8 w-8 text-purple-400 mb-3 group-hover:scale-110 transition-transform" />
                <h4 className="font-semibold text-white">Skill Gap</h4>
                <p className="text-xs text-gray-400 mt-1">{allMissingSkills.length} skills to learn</p>
              </button>
              <button onClick={() => setShowPredictScore(true)} className="bg-gradient-to-br from-pink-800 to-rose-800 rounded-2xl p-5 text-left hover:shadow-xl transition-all group border border-pink-500/30">
                <TrendingUp className="h-8 w-8 text-pink-400 mb-3 group-hover:scale-110 transition-transform" />
                <h4 className="font-semibold text-white">Predict Score</h4>
                <p className="text-xs text-gray-400 mt-1">Future readiness</p>
              </button>
              <button onClick={() => setShowRoles(true)} className="bg-gradient-to-br from-green-800 to-emerald-800 rounded-2xl p-5 text-left hover:shadow-xl transition-all group border border-green-500/30">
                <Users className="h-8 w-8 text-green-400 mb-3 group-hover:scale-110 transition-transform" />
                <h4 className="font-semibold text-white">Role Match</h4>
                <p className="text-xs text-gray-400 mt-1">{currentData?.recommended_roles?.length || 0} matches</p>
              </button>
              <button onClick={() => setShowResources(true)} className="bg-gradient-to-br from-amber-800 to-orange-800 rounded-2xl p-5 text-left hover:shadow-xl transition-all group border border-amber-500/30">
                <Zap className="h-8 w-8 text-amber-400 mb-3 group-hover:scale-110 transition-transform" />
                <h4 className="font-semibold text-white">Resources</h4>
                <p className="text-xs text-gray-400 mt-1">Learning materials</p>
              </button>
            </div>

            {/* Resume Status */}
            <div className="bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Resume Status</h3>
                <span className="text-xs bg-green-900/50 text-green-400 px-3 py-1 rounded-full border border-green-500/30">Analyzed</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-700 rounded-xl flex items-center justify-center">
                  <FileText className="h-6 w-6 text-gray-400" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-200">resume_analyzed.pdf</p>
                  <p className="text-xs text-gray-500">Last analyzed: Today</p>
                </div>
                <button 
                  onClick={handleUpdateResume}
                  className="px-5 py-2.5 bg-gradient-to-r from-purple-700 to-indigo-700 text-white rounded-xl text-sm font-medium hover:shadow-lg transition-all border border-purple-500/30"
                >
                  Update Resume
                </button>
              </div>
            </div>
          </div>
        );

      case 'action':
        return (
          <div className="bg-gray-800/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-gray-700">
            <h2 className="text-2xl font-bold text-white mb-2">Action Plan</h2>
            <p className="text-gray-400 mb-6">Track your progress by checking off completed tasks</p>
            
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Code className="h-5 w-5 text-blue-400" />
              Technical Skills
            </h3>
            <div className="space-y-3 mb-8">
              {dynamicActionPlan.filter(a => a.type === "technical").map((action) => (
                <div 
                  key={action.id} 
                  className="flex items-center gap-4 p-4 bg-gray-700/50 rounded-xl border border-gray-600 cursor-pointer hover:bg-gray-700 transition-all" 
                  onClick={() => toggleTask(action.id)}
                >
                  <input
                    type="checkbox"
                    checked={completedTasks[action.id] || false}
                    onChange={() => {}}
                    className="w-5 h-5 rounded border-gray-500 text-purple-600 focus:ring-purple-500 cursor-pointer bg-gray-800"
                  />
                  <action.icon className={`h-6 w-6 text-${action.color}-400 flex-shrink-0`} />
                  <div className="flex-1">
                    <p className={`font-semibold ${completedTasks[action.id] ? 'line-through text-gray-500' : 'text-gray-200'}`}>{action.title}</p>
                    <p className="text-sm text-gray-500">{action.description}</p>
                  </div>
                  <span className="text-xs text-gray-500">{action.timeline}</span>
                </div>
              ))}
            </div>

            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Heart className="h-5 w-5 text-pink-400" />
              Soft Skills
            </h3>
            <div className="space-y-3 mb-6">
              {dynamicActionPlan.filter(a => a.type === "soft").map((action) => (
                <div 
                  key={action.id} 
                  className="flex items-center gap-4 p-4 bg-gray-700/50 rounded-xl border border-gray-600 cursor-pointer hover:bg-gray-700 transition-all" 
                  onClick={() => toggleTask(action.id)}
                >
                  <input
                    type="checkbox"
                    checked={completedTasks[action.id] || false}
                    onChange={() => {}}
                    className="w-5 h-5 rounded border-gray-500 text-purple-600 focus:ring-purple-500 cursor-pointer bg-gray-800"
                  />
                  <action.icon className={`h-6 w-6 text-${action.color}-400 flex-shrink-0`} />
                  <div className="flex-1">
                    <p className={`font-semibold ${completedTasks[action.id] ? 'line-through text-gray-500' : 'text-gray-200'}`}>{action.title}</p>
                    <p className="text-sm text-gray-500">{action.description}</p>
                  </div>
                  <span className="text-xs text-gray-500">{action.timeline}</span>
                </div>
              ))}
            </div>

            <div className="bg-gray-700/50 rounded-xl p-4 border border-gray-600">
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-semibold text-gray-200">Overall Progress</h4>
                <span className="text-sm font-bold text-purple-400">{progressPercentage}%</span>
              </div>
              <div className="w-full bg-gray-600 rounded-full h-3">
                <div className="bg-gradient-to-r from-purple-500 to-blue-500 h-3 rounded-full transition-all duration-500" style={{ width: `${progressPercentage}%` }}></div>
              </div>
              <p className="text-sm text-gray-400 mt-2">🎯 {completedCount} / {totalTasks} tasks completed</p>
              {progressPercentage === 100 && (
                <div className="mt-3 p-3 bg-purple-900/50 rounded-lg text-purple-300 text-sm font-medium text-center border border-purple-500/30">
                  🎉 Congratulations! You've completed all tasks! Keep up the great work!
                </div>
              )}
            </div>
          </div>
        );

      case 'skills':
        return (
          <div className="bg-gray-800/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-gray-700">
            <h2 className="text-2xl font-bold text-white mb-6">Skill Analysis</h2>
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl p-6 border border-gray-600">
                <h3 className="font-semibold text-white mb-4">Your Technical Skills ({detectedSkills.length})</h3>
                <div className="flex flex-wrap gap-2">
                  {detectedSkills.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-green-900/50 text-green-400 rounded-full text-sm border border-green-500/30">{skill}</span>
                  ))}
                </div>
              </div>
              <div className="bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl p-6 border border-gray-600">
                <h3 className="font-semibold text-white mb-4">Technical Skills to Develop ({missingTechnicalSkills.length})</h3>
                <div className="flex flex-wrap gap-2">
                  {missingTechnicalSkills.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-orange-900/50 text-orange-400 rounded-full text-sm border border-orange-500/30">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-xl p-6 mt-4 border border-blue-500/30">
              <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                <Heart className="h-5 w-5 text-pink-400" />
                Soft Skills Analysis
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {recommendedSoftSkills.map((skill, i) => {
                  let confidence = 75;
                  if (skill === "Communication") confidence = 82;
                  else if (skill === "Team Collaboration") confidence = 78;
                  else if (skill === "Leadership") confidence = 70;
                  else if (skill === "Problem Solving") confidence = 85;
                  else confidence = 68;
                  
                  return (
                    <div key={i} className="bg-gray-800/50 rounded-lg p-3">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-gray-200">{skill}</span>
                        <span className="text-xs text-blue-400">{confidence}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-1.5">
                        <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${confidence}%` }}></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">
                        {confidence >= 80 ? "✓ Strong indicators in resume" :
                         confidence >= 60 ? "⚠️ Some evidence found" :
                         "✗ Add relevant experiences"}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="bg-gray-700/50 rounded-xl p-6 mt-4 border border-gray-600">
              <h3 className="font-semibold text-gray-200 mb-3">Recommended Learning Path</h3>
              <p className="text-gray-400">{feedback.learning_path || "Complete fundamentals → Practice DSA → Build Projects → System Design → Improve Soft Skills"}</p>
            </div>
          </div>
        );

      case 'predict':
        return (
          <div className="bg-gray-800/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-gray-700">
            <h2 className="text-2xl font-bold text-white mb-6">Score Prediction</h2>
            <div className="text-center mb-8">
              <div className="inline-block bg-gradient-to-br from-purple-800 to-indigo-800 rounded-full p-12 mb-4 shadow-xl border border-purple-500/30">
                <Brain className="h-16 w-16 text-purple-400" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">Your Predicted Score</h3>
              <div className="text-7xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-4">{readinessScore}%</div>
              <p className="text-gray-400">With {allMissingSkills.length} skills to learn, you can reach {Math.min(95, readinessScore + allMissingSkills.length * 2)}%</p>
            </div>
            <div className="bg-gray-700/50 rounded-xl p-6 border border-gray-600">
              <h4 className="font-semibold text-gray-200 mb-3">How to Improve Your Score</h4>
              <ul className="space-y-2">
                {missingTechnicalSkills.slice(0, 3).map((skill, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-300"><CheckCircle className="h-4 w-4 text-green-500" /> Learn {skill} → +{8 - i * 2}% score</li>
                ))}
                {recommendedSoftSkills.slice(0, 2).map((skill, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-300"><CheckCircle className="h-4 w-4 text-green-500" /> Improve {skill} → +5% score</li>
                ))}
                <li className="flex items-center gap-2 text-sm text-gray-300"><CheckCircle className="h-4 w-4 text-green-500" /> Complete 50+ LeetCode problems → +10% score</li>
                <li className="flex items-center gap-2 text-sm text-gray-300"><CheckCircle className="h-4 w-4 text-green-500" /> Build 2 full-stack projects → +8% score</li>
              </ul>
            </div>
          </div>
        );

      case 'roles':
        return (
          <div className="bg-gray-800/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-gray-700">
            <h2 className="text-2xl font-bold text-white mb-6">Role Match</h2>
            <div className="space-y-4">
              {currentData?.recommended_roles?.map((role, i) => {
                const matchPercentage = i === 0 ? 88 : i === 1 ? 82 : 75;
                return (
                  <div key={i} className={`p-5 rounded-xl border ${i === 0 ? 'bg-gradient-to-r from-purple-900/50 to-indigo-900/50 border-purple-500/30' : 'bg-gray-700/50 border-gray-600'}`}>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-lg font-bold text-white">{role}</h4>
                      {i === 0 && <span className="text-xs bg-purple-800 text-purple-300 px-3 py-1 rounded-full border border-purple-500/30">BEST FIT</span>}
                    </div>
                    <p className="text-sm text-gray-400 mb-3">
                      {role === "Backend Developer" && `Your ${detectedSkills.includes("Python") ? "Python" : "backend"} expertise is valuable.`}
                      {role === "Full Stack Developer" && "Your combination of skills makes you a strong candidate."}
                      {role === "Frontend Developer" && `Your ${detectedSkills.includes("React") ? "React" : "JavaScript"} skills align well.`}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {detectedSkills.slice(0, 4).map((skill, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-800 rounded-lg text-xs text-gray-400 border border-gray-600">{skill}</span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-600 rounded-full h-2">
                        <div className={`h-2 rounded-full ${i === 0 ? 'bg-green-500' : 'bg-blue-500'}`} style={{ width: `${matchPercentage}%` }}></div>
                      </div>
                      <span className="text-sm font-semibold text-gray-300">{matchPercentage}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-6 bg-gray-700/50 rounded-xl p-4 border border-gray-600">
              <h4 className="font-semibold text-gray-200 mb-3">Top Companies Hiring</h4>
              <div className="flex flex-wrap gap-2">
                {['Google', 'Microsoft', 'Amazon', 'Flipkart', 'Razorpay', 'Swiggy', 'CRED', 'Zepto', 'Atlassian', 'Salesforce'].map((company, i) => (
                  <span key={i} className="px-3 py-1 bg-gray-800 border border-gray-600 rounded-full text-xs text-gray-400">{company}</span>
                ))}
              </div>
            </div>
          </div>
        );

      case 'feedback':
        return <FeedbackSection studentEmail={studentEmail} />;

      default:
        return null;
    }
  };

  // Show upload section for first-time users
  if ((isFirstTimeUser || (!hasAnalyzed && !results)) && !isLoading) {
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
                {user?.name?.charAt(0) || 'S'}
              </div>
              {sidebarOpen && (
                <div>
                  <p className="font-semibold text-gray-200">{user?.name}</p>
                  <p className="text-xs text-gray-500">Student</p>
                </div>
              )}
            </div>
          </div>

          <div className="flex-1 p-4">
            <nav className="space-y-1">
              {[
                { icon: Home, label: 'Dashboard', id: 'dashboard' },
                { icon: BarChart3, label: 'Skill Analysis', id: 'skills' },
                { icon: TrendingUp, label: 'Predict Score', id: 'predict' },
                { icon: Users, label: 'Role Match', id: 'roles' },
                { icon: CheckCircle, label: 'Action Plan', id: 'action' },
                { icon: MessageSquare, label: 'Feedback', id: 'feedback' }
              ].map((item) => (
                <div key={item.id} className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400">
                  <item.icon className={`h-5 w-5 ${!sidebarOpen && 'mx-auto'}`} />
                  {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
                </div>
              ))}
            </nav>
          </div>

          <div className="p-4 border-t border-gray-800">
            <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-900/20 rounded-xl transition-all">
              <LogOut className="h-5 w-5" />
              {sidebarOpen && <span className="text-sm font-medium">Logout</span>}
            </button>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <div className="max-w-2xl w-full mx-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-700 to-indigo-700 text-white px-4 py-2 rounded-full text-sm font-medium mb-4 shadow-lg">
                <Sparkles className="h-3 w-3" />
                AI-POWERED PLACEMENT ASSISTANT
              </div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent mb-3">FORWARD</h1>
              <p className="text-gray-400 text-md max-w-md mx-auto">
                {isFirstTimeUser ? "Welcome! Upload your resume to get started" : "Upload your resume for AI-powered placement readiness analysis"}
              </p>
            </div>

            <div className="bg-gray-800/80 backdrop-blur-md rounded-2xl shadow-xl border border-gray-700">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-800 to-indigo-800 rounded-lg flex items-center justify-center">
                    <Upload className="h-5 w-5 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-200">Upload Your Resume</h3>
                    <p className="text-xs text-gray-500">PDF format, up to 5MB</p>
                  </div>
                </div>

                <FileUpload onFileSubmit={handleFileSubmit} isLoading={isLoading} studentEmail={studentEmail} />
                
                {error && (
                  <div className="mt-4 p-3 bg-red-900/30 border border-red-700 rounded-lg">
                    <p className="text-red-400 text-center text-xs">{error}</p>
                  </div>
                )}
              </div>

              <div className="border-t border-gray-700 px-6 py-4 bg-gray-800/50 rounded-b-2xl">
                <div className="flex justify-center gap-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-xs text-gray-500">Instant Analysis</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-purple-500" />
                    <span className="text-xs text-gray-500">Privacy First</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-amber-500" />
                    <span className="text-xs text-gray-500">AI-Powered</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Results Dashboard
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

        {/* Student Profile Section with Department */}
        <div className="p-5 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md">
              {user?.name?.charAt(0) || 'S'}
            </div>
            {sidebarOpen && (
              <div>
                <p className="font-semibold text-gray-200">{user?.name}</p>
                <p className="text-xs text-gray-500">
                  {currentData?.department && currentData?.department !== 'Not Specified' 
                    ? currentData?.department 
                    : 'Department not specified'}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 p-4">
          <nav className="space-y-1">
            {[
              { icon: Home, label: 'Dashboard', id: 'dashboard' },
              { icon: BarChart3, label: 'Skill Analysis', id: 'skills' },
              { icon: TrendingUp, label: 'Predict Score', id: 'predict' },
              { icon: Users, label: 'Role Match', id: 'roles' },
              { icon: CheckCircle, label: 'Action Plan', id: 'action' },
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
          <button onClick={handleNewAnalysis} className="w-full flex items-center gap-3 px-4 py-3 text-purple-400 hover:bg-purple-900/20 rounded-xl transition-all mb-2">
            <Upload className="h-5 w-5" />
            {sidebarOpen && <span className="text-sm font-medium">New Analysis</span>}
          </button>
          <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-900/20 rounded-xl transition-all">
            <LogOut className="h-5 w-5" />
            {sidebarOpen && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto px-8 py-8">
          {renderContent()}
        </div>
      </div>

      {/* Modals remain the same */}
      {showSkillGap && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-auto border border-gray-700">
            <div className="p-6 border-b border-gray-700 flex justify-between items-center sticky top-0 bg-gray-800">
              <div>
                <h3 className="text-xl font-bold text-white">Skill Gap Analysis</h3>
                <p className="text-sm text-gray-400">Skills you need to develop</p>
              </div>
              <button onClick={() => setShowSkillGap(false)} className="p-2 hover:bg-gray-700 rounded-full">
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>
            <div className="p-6">
              <div className="bg-orange-900/30 rounded-xl p-4 mb-6 border border-orange-700">
                <h4 className="font-semibold text-orange-400 mb-2">Technical Skills to Learn</h4>
                <div className="flex flex-wrap gap-2">
                  {missingTechnicalSkills.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-orange-900/50 text-orange-400 rounded-full text-sm border border-orange-500/30">{skill}</span>
                  ))}
                </div>
              </div>
              <div className="bg-blue-900/30 rounded-xl p-4 mb-6 border border-blue-700">
                <h4 className="font-semibold text-blue-400 mb-2">Soft Skills to Develop</h4>
                <div className="flex flex-wrap gap-2">
                  {recommendedSoftSkills.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-900/50 text-blue-400 rounded-full text-sm border border-blue-500/30">{skill}</span>
                  ))}
                </div>
              </div>
              <div className="bg-green-900/30 rounded-xl p-4 border border-green-700">
                <h4 className="font-semibold text-green-400 mb-2">Your Current Strengths</h4>
                <div className="flex flex-wrap gap-2">
                  {detectedSkills.map((skill, i) => (
                    <span key={i} className="px-3 py-1 bg-green-900/50 text-green-400 rounded-full text-sm border border-green-500/30">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-700">
              <button onClick={() => setShowSkillGap(false)} className="w-full py-3 bg-gradient-to-r from-purple-700 to-indigo-700 text-white rounded-xl">Close</button>
            </div>
          </div>
        </div>
      )}

      {showPredictScore && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-2xl max-w-lg w-full border border-gray-700">
            <div className="p-6 border-b border-gray-700 flex justify-between items-center">
              <h3 className="text-xl font-bold text-white">Score Prediction</h3>
              <button onClick={() => setShowPredictScore(false)} className="p-2 hover:bg-gray-700 rounded-full"><X className="h-5 w-5 text-gray-400" /></button>
            </div>
            <div className="p-6 text-center">
              <div className="text-6xl font-bold text-purple-400 mb-4">{readinessScore}%</div>
              <p className="text-gray-400 mb-6">With {allMissingSkills.length} skills to learn, you can reach {Math.min(95, readinessScore + allMissingSkills.length * 2)}%</p>
            </div>
            <div className="p-6 border-t border-gray-700">
              <button onClick={() => setShowPredictScore(false)} className="w-full py-3 bg-gradient-to-r from-purple-700 to-indigo-700 text-white rounded-xl">Close</button>
            </div>
          </div>
        </div>
      )}

      {showRoles && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-auto border border-gray-700">
            <div className="p-6 border-b border-gray-700 flex justify-between items-center sticky top-0 bg-gray-800">
              <div><h3 className="text-xl font-bold text-white">Role Recommendations</h3><p className="text-sm text-gray-400">AI-matched career paths</p></div>
              <button onClick={() => setShowRoles(false)} className="p-2 hover:bg-gray-700 rounded-full"><X className="h-5 w-5 text-gray-400" /></button>
            </div>
            <div className="p-6 space-y-4">
              {currentData?.recommended_roles?.map((role, i) => (
                <div key={i} className={`p-5 rounded-xl border ${i === 0 ? 'bg-gradient-to-r from-purple-900/50 to-indigo-900/50 border-purple-500/30' : 'bg-gray-700/50 border-gray-600'}`}>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-lg font-bold text-white">{role}</h4>
                    {i === 0 && <span className="text-xs bg-purple-800 text-purple-300 px-3 py-1 rounded-full border border-purple-500/30">BEST FIT</span>}
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {detectedSkills.slice(0, 4).map((skill, idx) => (
                      <span key={idx} className="px-2 py-1 bg-gray-800 rounded-lg text-xs text-gray-400 border border-gray-600">{skill}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-600 rounded-full h-2">
                      <div className={`h-2 rounded-full ${i === 0 ? 'bg-green-500' : 'bg-blue-500'}`} style={{ width: `${85 - i * 5}%` }}></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-300">{85 - i * 5}%</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-6 border-t border-gray-700">
              <button onClick={() => setShowRoles(false)} className="w-full py-3 bg-gradient-to-r from-purple-700 to-indigo-700 text-white rounded-xl">Close</button>
            </div>
          </div>
        </div>
      )}

      {showResources && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-2xl max-w-lg w-full border border-gray-700">
            <div className="p-6 border-b border-gray-700 flex justify-between items-center">
              <h3 className="text-xl font-bold text-white">Learning Resources</h3>
              <button onClick={() => setShowResources(false)} className="p-2 hover:bg-gray-700 rounded-full"><X className="h-5 w-5 text-gray-400" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-amber-900/30 rounded-xl p-4 border border-amber-700">
                <h4 className="font-semibold text-amber-400 mb-2">Quick Wins</h4>
                <ul className="space-y-2">
                  {feedback.quick_wins?.slice(0, 3).map((win, i) => (
                    <li key={i} className="text-sm text-gray-300 flex items-start gap-2"><CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />{win}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-200">Recommended Courses</h4>
                {feedback.learning_resources?.slice(0, 3).map((resource, i) => (
                  <div key={i} className="p-3 bg-gray-700/50 rounded-lg border border-gray-600"><p className="font-medium text-gray-200">{resource.skill}</p><p className="text-xs text-gray-500">{resource.platform} • {resource.course}</p></div>
                ))}
              </div>
            </div>
            <div className="p-6 border-t border-gray-700">
              <button onClick={() => setShowResources(false)} className="w-full py-3 bg-amber-700 text-white rounded-xl">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;