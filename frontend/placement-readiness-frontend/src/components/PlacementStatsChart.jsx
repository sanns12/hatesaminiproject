import React, { useState, useEffect } from 'react';
import { Briefcase, Award, TrendingUp, PieChart } from 'lucide-react';
import { getPlacementStats } from '../services/adminApi';

const PlacementStatsChart = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const data = await getPlacementStats();
      setStats(data);
    } catch (error) {
      console.error('Error fetching placement stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl p-6 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-indigo-600 border-t-transparent mx-auto"></div>
        <p className="text-gray-500 mt-2">Loading placement data...</p>
      </div>
    );
  }

  const statusColors = {
    'Offer Received': 'bg-green-500',
    'Final Round': 'bg-blue-500',
    'Technical Round': 'bg-purple-500',
    'Phone Screen': 'bg-yellow-500',
    'Not Started': 'bg-gray-400'
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <Briefcase className="h-5 w-5 text-indigo-600" />
          Placement Statistics
        </h3>
        <p className="text-sm text-gray-500">Interview status and company applications</p>
      </div>

      <div className="p-6 space-y-6">
        {/* Interview Status Distribution */}
        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <PieChart className="h-4 w-4 text-gray-500" />
            Interview Status
          </h4>
          <div className="space-y-2">
            {Object.entries(stats?.interview_status || {}).map(([status, count]) => (
              <div key={status}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">{status}</span>
                  <span className="text-gray-500">{count} students</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`${statusColors[status] || 'bg-gray-500'} h-2 rounded-full transition-all`}
                    style={{ width: `${(count / stats?.total_applications) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Companies */}
        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <Award className="h-4 w-4 text-gray-500" />
            Top Hiring Companies
          </h4>
          <div className="space-y-2">
            {stats?.companies?.slice(0, 5).map((company, idx) => (
              <div key={idx} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg">
                <span className="font-medium text-gray-700">{company.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">{company.count} applications</span>
                  <div className="w-16 bg-gray-200 rounded-full h-1.5">
                    <div
                      className="bg-indigo-500 h-1.5 rounded-full"
                      style={{ width: `${(company.count / stats?.total_applications) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Total Stats */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
          <div className="text-center p-3 bg-indigo-50 rounded-xl">
            <p className="text-2xl font-bold text-indigo-600">{stats?.total_applications || 0}</p>
            <p className="text-xs text-gray-600">Total Applications</p>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-xl">
            <p className="text-2xl font-bold text-green-600">{stats?.interview_status?.['Offer Received'] || 0}</p>
            <p className="text-xs text-gray-600">Offers Received</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlacementStatsChart;