import { useState } from 'react';
import { Users, FileText, AlertTriangle, Bell, Activity, TrendingUp, Search, Filter } from 'lucide-react';
import { cn } from '../lib/utils';

export function AdminPanel() {
  const [activeTab, setActiveTab] = useState<'overview' | 'requests' | 'reports' | 'announcements'>('overview');

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-500 mt-1">Manage platform operations and view analytics.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-gray-100 p-1 rounded-lg w-full overflow-x-auto">
        <button
          onClick={() => setActiveTab('overview')}
          className={cn("flex-1 sm:flex-none px-4 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap", activeTab === 'overview' ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700")}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab('requests')}
          className={cn("flex-1 sm:flex-none px-4 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap", activeTab === 'requests' ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700")}
        >
          Document Requests
        </button>
        <button
          onClick={() => setActiveTab('reports')}
          className={cn("flex-1 sm:flex-none px-4 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap", activeTab === 'reports' ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700")}
        >
          Reports & Issues
        </button>
        <button
          onClick={() => setActiveTab('announcements')}
          className={cn("flex-1 sm:flex-none px-4 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap", activeTab === 'announcements' ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700")}
        >
          Announcements
        </button>
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Analytics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <span className="flex items-center gap-1 text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-md">
                  <TrendingUp className="w-4 h-4" /> +12%
                </span>
              </div>
              <h3 className="text-sm font-medium text-gray-500">Total Requests</h3>
              <span className="text-3xl font-bold text-gray-900 mt-2">1,248</span>
              <p className="text-xs text-gray-500 mt-2">145 pending processing</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                </div>
                <span className="flex items-center gap-1 text-sm font-medium text-red-600 bg-red-50 px-2 py-1 rounded-md">
                  <TrendingUp className="w-4 h-4" /> +5%
                </span>
              </div>
              <h3 className="text-sm font-medium text-gray-500">Active Reports</h3>
              <span className="text-3xl font-bold text-gray-900 mt-2">34</span>
              <p className="text-xs text-gray-500 mt-2">12 require immediate attention</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
                  <Bell className="w-5 h-5 text-purple-600" />
                </div>
                <span className="flex items-center gap-1 text-sm font-medium text-gray-600 bg-gray-50 px-2 py-1 rounded-md">
                  <Activity className="w-4 h-4" /> Stable
                </span>
              </div>
              <h3 className="text-sm font-medium text-gray-500">Announcements Sent</h3>
              <span className="text-3xl font-bold text-gray-900 mt-2">86</span>
              <p className="text-xs text-gray-500 mt-2">98% average read rate</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-green-600" />
                </div>
                <span className="flex items-center gap-1 text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-md">
                  <TrendingUp className="w-4 h-4" /> +2%
                </span>
              </div>
              <h3 className="text-sm font-medium text-gray-500">Active Users</h3>
              <span className="text-3xl font-bold text-gray-900 mt-2">4,521</span>
              <p className="text-xs text-gray-500 mt-2">Students and faculty</p>
            </div>
          </div>

          {/* Recent Activity Table */}
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Recent Platform Activity</h2>
              <button className="text-sm text-blue-600 font-medium hover:text-blue-700">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
                    <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">User</th>
                    <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Action</th>
                    <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Time</th>
                    <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-blue-500" />
                        <span className="text-sm font-medium text-gray-900">Request</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-medium text-gray-600">JS</div>
                        <span className="text-sm text-gray-900">John Student</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Requested Official Transcript</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">10 mins ago</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-50 text-yellow-700 border border-yellow-200">Pending</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-orange-500" />
                        <span className="text-sm font-medium text-gray-900">Report</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-medium text-gray-600">A</div>
                        <span className="text-sm text-gray-900">Anonymous</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Submitted Maintenance Issue</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">1 hour ago</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200">Open</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Bell className="w-4 h-4 text-purple-500" />
                        <span className="text-sm font-medium text-gray-900">Announcement</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-medium text-gray-600">RO</div>
                        <span className="text-sm text-gray-900">Registrar Office</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Posted "Midterm Schedule Update"</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">3 hours ago</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">Published</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab !== 'overview' && (
        <div className="bg-white p-8 rounded-xl border border-gray-200 text-center">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Section Under Construction</h3>
          <p className="text-gray-500">The detailed management view for {activeTab} is currently being built.</p>
        </div>
      )}
    </div>
  );
}
