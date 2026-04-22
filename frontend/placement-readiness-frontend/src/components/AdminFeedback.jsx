import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, ThumbsUp, ThumbsDown, Filter, Clock, CheckCircle, 
  AlertCircle, X, Send, TrendingUp, Award, Eye, Edit,
  Reply, Search, Crown, Trash2
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000';

const AdminFeedback = () => {
  const [feedback, setFeedback] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('votes');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const [showResponseModal, setShowResponseModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [responseText, setResponseText] = useState('');
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const categories = ['Faculty', 'Administration', 'Communication', 'Academic', 'Other'];
  const statuses = ['Pending', 'In Progress', 'Resolved'];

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
    } catch (error) {
      console.error('Error fetching feedback:', error);
      toast.error('Failed to load feedback');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (feedbackId, status) => {
    setUpdatingStatus(true);
    try {
      await axios.put(`${API_BASE_URL}/feedback/status/${feedbackId}`, { status });
      toast.success(`Status updated to ${status}`);
      fetchFeedback();
    } catch (error) {
      toast.error('Failed to update status');
    } finally {
      setUpdatingStatus(false);
    }
  };

  const addResponse = async () => {
    if (!responseText.trim()) {
      toast.error('Please enter a response');
      return;
    }
    try {
      await axios.post(`${API_BASE_URL}/feedback/respond/${selectedFeedback.id}`, { response: responseText });
      toast.success('Response added successfully');
      setShowResponseModal(false);
      setResponseText('');
      fetchFeedback();
    } catch (error) {
      toast.error('Failed to add response');
    }
  };

  const deleteFeedback = async () => {
    if (!selectedFeedback) return;
    
    setDeleting(true);
    try {
      await axios.delete(`${API_BASE_URL}/feedback/${selectedFeedback.id}`);
      toast.success('Feedback deleted successfully');
      setShowDeleteModal(false);
      setSelectedFeedback(null);
      fetchFeedback();
    } catch (error) {
      console.error('Error deleting feedback:', error);
      toast.error('Failed to delete feedback');
    } finally {
      setDeleting(false);
    }
  };

  const filteredFeedback = feedback.filter(item =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch(status) {
      case 'Resolved': return 'bg-green-900/50 text-green-400 border-green-500/30';
      case 'In Progress': return 'bg-blue-900/50 text-blue-400 border-blue-500/30';
      default: return 'bg-yellow-900/50 text-yellow-400 border-yellow-500/30';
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
          <h2 className="text-2xl font-bold text-white">Feedback Management</h2>
          <p className="text-gray-400 text-sm mt-1">Review, respond to, and manage student concerns</p>
        </div>
      </div>

      {stats && (
        <div className="grid grid-cols-5 gap-4">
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
          <div className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
            <div className="flex items-center justify-between">
              <Award className="h-8 w-8 text-orange-400" />
              <span className="text-2xl font-bold text-white">{Object.keys(stats.categories).length}</span>
            </div>
            <p className="text-gray-400 text-sm mt-2">Categories</p>
          </div>
        </div>
      )}

      <div className="flex items-center gap-3 flex-wrap">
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

        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search feedback..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
      </div>

      <div className="space-y-3">
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-purple-500 border-t-transparent mx-auto"></div>
            <p className="text-gray-400 mt-2">Loading feedback...</p>
          </div>
        ) : filteredFeedback.length === 0 ? (
          <div className="text-center py-12 bg-gray-800/30 rounded-2xl border border-gray-700">
            <MessageSquare className="h-12 w-12 text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400">No feedback found</p>
          </div>
        ) : (
          filteredFeedback.map((item, index) => (
            <div key={item.id} className="bg-gray-800/50 rounded-xl p-5 border border-gray-700 hover:bg-gray-800 transition-all relative">
              {index === 0 && sortBy === 'votes' && filteredFeedback.length > 0 && (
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
                    <select
                      value={item.status}
                      onChange={(e) => updateStatus(item.id, e.target.value)}
                      disabled={updatingStatus}
                      className={`px-2 py-0.5 rounded-full text-xs border ${getStatusColor(item.status)} focus:outline-none cursor-pointer`}
                    >
                      {statuses.map(status => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {new Date(item.created_at).toLocaleString()}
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
                  <div className="flex items-center gap-1">
                    <ThumbsUp className="h-4 w-4 text-green-400" />
                    <span className="text-sm font-semibold text-white">{item.upvotes || 0}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <ThumbsDown className="h-4 w-4 text-red-400" />
                    <span className="text-sm font-semibold text-white">{item.downvotes || 0}</span>
                  </div>
                  <div className="mt-2 pt-2 border-t border-gray-600">
                    <span className="text-xs text-gray-400">Net: {(item.upvotes || 0) - (item.downvotes || 0)}</span>
                  </div>
                </div>
              </div>
              <div className="mt-3 flex justify-end gap-2">
                <button
                  onClick={() => {
                    setSelectedFeedback(item);
                    setResponseText(item.admin_response || '');
                    setShowResponseModal(true);
                  }}
                  className="px-3 py-1.5 bg-purple-700/50 text-purple-300 rounded-lg text-sm hover:bg-purple-700 transition-all flex items-center gap-2"
                >
                  <Reply className="h-4 w-4" />
                  Add Response
                </button>
                <button
                  onClick={() => {
                    setSelectedFeedback(item);
                    setShowDeleteModal(true);
                  }}
                  className="px-3 py-1.5 bg-red-700/50 text-red-300 rounded-lg text-sm hover:bg-red-700 transition-all flex items-center gap-2"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Response Modal */}
      {showResponseModal && selectedFeedback && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-2xl max-w-lg w-full border border-gray-700">
            <div className="p-6 border-b border-gray-700 flex justify-between items-center">
              <h3 className="text-xl font-bold text-white">Add Response</h3>
              <button onClick={() => setShowResponseModal(false)} className="p-2 hover:bg-gray-700 rounded-full">
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-gray-300 mb-4">
                <span className="font-semibold">Issue:</span> {selectedFeedback.title}
              </p>
              <textarea
                rows={4}
                value={responseText}
                onChange={(e) => setResponseText(e.target.value)}
                className="w-full px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Type your response here..."
              />
            </div>
            <div className="p-6 border-t border-gray-700 flex gap-3">
              <button
                onClick={() => setShowResponseModal(false)}
                className="flex-1 px-4 py-2 border border-gray-600 rounded-lg text-gray-300 hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={addResponse}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-700 to-indigo-700 text-white rounded-lg hover:shadow-lg"
              >
                Send Response
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedFeedback && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-2xl max-w-md w-full border border-gray-700">
            <div className="p-6 border-b border-gray-700 flex justify-between items-center">
              <h3 className="text-xl font-bold text-white">Delete Feedback</h3>
              <button onClick={() => setShowDeleteModal(false)} className="p-2 hover:bg-gray-700 rounded-full">
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-center mb-4">
                <AlertCircle className="h-16 w-16 text-red-500" />
              </div>
              <p className="text-gray-300 text-center mb-2">
                Are you sure you want to delete this feedback?
              </p>
              <p className="text-sm text-gray-500 text-center">
                "<span className="font-semibold text-white">{selectedFeedback.title}</span>"
              </p>
              <p className="text-xs text-gray-500 text-center mt-4">
                This action cannot be undone. The feedback will be permanently removed from the system.
              </p>
            </div>
            <div className="p-6 border-t border-gray-700 flex gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2 border border-gray-600 rounded-lg text-gray-300 hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={deleteFeedback}
                disabled={deleting}
                className="flex-1 px-4 py-2 bg-red-700 text-white rounded-lg hover:bg-red-800 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {deleting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminFeedback;