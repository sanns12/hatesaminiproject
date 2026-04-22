import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, ThumbsUp, ThumbsDown, Filter, Clock, CheckCircle, 
  AlertCircle, X, Send, TrendingUp, Award, Eye, ChevronUp, ChevronDown,
  Crown
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000';

const FeedbackSection = ({ studentEmail }) => {
  const [feedback, setFeedback] = useState([]);
  const [stats, setStats] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('votes');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [userVotes, setUserVotes] = useState({});
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Other'
  });
  const [submitting, setSubmitting] = useState(false);

  const categories = ['Faculty', 'Administration', 'Communication', 'Academic', 'Other'];

  useEffect(() => {
    fetchFeedback();
    const interval = setInterval(fetchFeedback, 5000);
    return () => clearInterval(interval);
  }, [sortBy, selectedCategory]);

  const fetchFeedback = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/feedback/all`, {
        params: { sort_by: sortBy, category: selectedCategory }
      });
      setFeedback(response.data.feedback);
      setStats(response.data.stats);
      
      // Load user's votes from localStorage (cached)
      const savedVotes = localStorage.getItem(`user_feedback_votes_${studentEmail}`);
      if (savedVotes) {
        setUserVotes(JSON.parse(savedVotes));
      }
    } catch (error) {
      console.error('Error fetching feedback:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description) {
      toast.error('Please fill in all fields');
      return;
    }
    
    setSubmitting(true);
    try {
      await axios.post(`${API_BASE_URL}/feedback/submit`, formData, {
        params: { student_email: studentEmail }
      });
      toast.success('Feedback submitted anonymously!');
      setFormData({ title: '', description: '', category: 'Other' });
      setShowForm(false);
      fetchFeedback();
    } catch (error) {
      toast.error('Failed to submit feedback');
    } finally {
      setSubmitting(false);
    }
  };

  const handleVote = async (feedbackId, voteType) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/feedback/vote/${feedbackId}`, { 
        vote_type: voteType,
        student_email: studentEmail 
      });
      if (response.data.success) {
        toast.success(response.data.message);
        
        const newUserVotes = { ...userVotes, [feedbackId]: response.data.vote_type };
        setUserVotes(newUserVotes);
        localStorage.setItem(`user_feedback_votes_${studentEmail}`, JSON.stringify(newUserVotes));
        
        fetchFeedback();
      }
    } catch (error) {
      if (error.response?.data?.detail) {
        toast.error(error.response.data.detail);
      } else {
        toast.error('Failed to vote');
      }
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Resolved': return 'text-green-400 bg-green-900/30 border-green-500/30';
      case 'In Progress': return 'text-blue-400 bg-blue-900/30 border-blue-500/30';
      default: return 'text-yellow-400 bg-yellow-900/30 border-yellow-500/30';
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Faculty': 'border-purple-500/30 text-purple-400 bg-purple-900/30',
      'Administration': 'border-red-500/30 text-red-400 bg-red-900/30',
      'Communication': 'border-blue-500/30 text-blue-400 bg-blue-900/30',
      'Academic': 'border-green-500/30 text-green-400 bg-green-900/30',
      'Other': 'border-gray-500/30 text-gray-400 bg-gray-800/50'
    };
    return colors[category] || colors['Other'];
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Student Feedback</h2>
          <p className="text-gray-400 text-sm mt-1">Share your concerns anonymously and vote on issues</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-5 py-2.5 bg-gradient-to-r from-purple-700 to-indigo-700 text-white rounded-xl text-sm font-medium hover:shadow-lg transition-all flex items-center gap-2"
        >
          <MessageSquare className="h-4 w-4" />
          {showForm ? 'Cancel' : 'Submit Feedback'}
        </button>
      </div>

      {stats && (
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
            <div className="flex items-center justify-between">
              <MessageSquare className="h-8 w-8 text-purple-400" />
              <span className="text-2xl font-bold text-white">{stats.total}</span>
            </div>
            <p className="text-gray-400 text-sm mt-2">Total Issues</p>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
            <div className="flex items-center justify-between">
              <AlertCircle className="h-8 w-8 text-yellow-400" />
              <span className="text-2xl font-bold text-white">{stats.pending}</span>
            </div>
            <p className="text-gray-400 text-sm mt-2">Pending</p>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
            <div className="flex items-center justify-between">
              <TrendingUp className="h-8 w-8 text-blue-400" />
              <span className="text-2xl font-bold text-white">{stats.in_progress}</span>
            </div>
            <p className="text-gray-400 text-sm mt-2">In Progress</p>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
            <div className="flex items-center justify-between">
              <CheckCircle className="h-8 w-8 text-green-400" />
              <span className="text-2xl font-bold text-white">{stats.resolved}</span>
            </div>
            <p className="text-gray-400 text-sm mt-2">Resolved</p>
          </div>
        </div>
      )}

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 bg-gray-800/50 rounded-lg p-1 border border-gray-700">
          <button
            onClick={() => setSortBy('votes')}
            className={`px-4 py-2 rounded-lg text-sm transition-all ${sortBy === 'votes' ? 'bg-purple-700 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            Most Voted
          </button>
          <button
            onClick={() => setSortBy('date')}
            className={`px-4 py-2 rounded-lg text-sm transition-all ${sortBy === 'date' ? 'bg-purple-700 text-white' : 'text-gray-400 hover:text-white'}`}
          >
            Latest
          </button>
        </div>
        
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="all">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {showForm && (
        <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-4">Submit Anonymous Feedback</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Brief summary of the issue"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Description</label>
              <textarea
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Detailed description of the issue..."
              />
            </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 border border-gray-600 rounded-lg text-gray-300 hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-4 py-2 bg-gradient-to-r from-purple-700 to-indigo-700 text-white rounded-lg hover:shadow-lg flex items-center gap-2 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                {submitting ? 'Submitting...' : 'Submit Anonymously'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-3">
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-purple-500 border-t-transparent mx-auto"></div>
            <p className="text-gray-400 mt-2">Loading feedback...</p>
          </div>
        ) : feedback.length === 0 ? (
          <div className="text-center py-12 bg-gray-800/30 rounded-2xl border border-gray-700">
            <MessageSquare className="h-12 w-12 text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400">No feedback submitted yet</p>
            <p className="text-gray-500 text-sm">Be the first to share your concerns</p>
          </div>
        ) : (
          feedback.map((item, index) => {
            const userVote = userVotes[item.id];
            return (
              <div key={item.id} className="bg-gray-800/50 rounded-xl p-5 border border-gray-700 hover:bg-gray-800 transition-all relative">
                {index === 0 && sortBy === 'votes' && feedback.length > 0 && (
                  <div className="absolute -top-2 -left-2 bg-yellow-500/20 rounded-full p-1">
                    <Crown className="h-5 w-5 text-yellow-400" />
                  </div>
                )}
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <span className={`px-2 py-0.5 rounded-full text-xs border ${getCategoryColor(item.category)}`}>
                        {item.category}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-xs border ${getStatusColor(item.status)}`}>
                        {item.status}
                      </span>
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(item.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">{item.title}</h4>
                    <p className="text-gray-300 text-sm mb-3">{item.description}</p>
                    {item.admin_response && (
                      <div className="bg-purple-900/30 rounded-lg p-3 mt-3 border border-purple-500/30">
                        <p className="text-xs text-purple-400 font-medium mb-1">Admin Response:</p>
                        <p className="text-sm text-gray-300">{item.admin_response}</p>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col items-center gap-1 ml-4">
                    <button
                      onClick={() => handleVote(item.id, 'upvote')}
                      className={`p-2 rounded-lg transition-all ${userVote === 'upvote' ? 'bg-green-900/50 text-green-400' : 'hover:bg-gray-700 text-gray-400'}`}
                    >
                      <ThumbsUp className="h-5 w-5" />
                    </button>
                    <span className="text-lg font-bold text-white">{item.upvotes || 0}</span>
                    <button
                      onClick={() => handleVote(item.id, 'downvote')}
                      className={`p-2 rounded-lg transition-all ${userVote === 'downvote' ? 'bg-red-900/50 text-red-400' : 'hover:bg-gray-700 text-gray-400'}`}
                    >
                      <ThumbsDown className="h-5 w-5" />
                    </button>
                    <span className="text-xs text-gray-500">{item.downvotes || 0}</span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default FeedbackSection;