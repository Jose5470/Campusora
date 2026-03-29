import { FileText, AlertTriangle, Bell, ArrowRight, Clock, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, John! 👋</h1>
        <p className="text-gray-500 mt-1">Here's what's happening on campus today.</p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-2xl font-bold text-gray-900">2</span>
          </div>
          <h3 className="text-sm font-medium text-gray-500">Active Requests</h3>
          <div className="mt-4 flex-1">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-gray-900 font-medium truncate">Official Transcript</span>
              <span className="text-blue-600 bg-blue-50 px-2 py-0.5 rounded text-xs font-medium">Processing</span>
            </div>
          </div>
          <Link to="/requests" className="mt-4 text-sm text-blue-600 font-medium flex items-center gap-1 hover:gap-2 transition-all">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
            </div>
            <span className="text-2xl font-bold text-gray-900">1</span>
          </div>
          <h3 className="text-sm font-medium text-gray-500">Submitted Reports</h3>
          <div className="mt-4 flex-1">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-gray-900 font-medium truncate">Broken AC in Room 302</span>
              <span className="text-orange-600 bg-orange-50 px-2 py-0.5 rounded text-xs font-medium">Open</span>
            </div>
          </div>
          <Link to="/reports" className="mt-4 text-sm text-blue-600 font-medium flex items-center gap-1 hover:gap-2 transition-all">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
              <Bell className="w-5 h-5 text-purple-600" />
            </div>
            <span className="text-2xl font-bold text-gray-900">3</span>
          </div>
          <h3 className="text-sm font-medium text-gray-500">Unread Announcements</h3>
          <div className="mt-4 flex-1">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-gray-900 font-medium truncate">Midterm Schedule Update</span>
              <span className="text-red-600 bg-red-50 px-2 py-0.5 rounded text-xs font-medium">Urgent</span>
            </div>
          </div>
          <Link to="/announcements" className="mt-4 text-sm text-blue-600 font-medium flex items-center gap-1 hover:gap-2 transition-all">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="lg:col-span-1 space-y-6">
          <h2 className="text-lg font-bold text-gray-900">Quick Actions</h2>
          <div className="grid grid-cols-1 gap-4">
            <Link to="/requests" className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-sm transition-all group">
              <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Request Document</h4>
                <p className="text-xs text-gray-500">Transcripts, certificates</p>
              </div>
            </Link>
            <Link to="/reports" className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200 hover:border-orange-300 hover:shadow-sm transition-all group">
              <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center group-hover:bg-orange-100 transition-colors">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Submit Report</h4>
                <p className="text-xs text-gray-500">Issues, complaints</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-lg font-bold text-gray-900">Recent Activity</h2>
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="divide-y divide-gray-100">
              <div className="p-4 flex items-start gap-4 hover:bg-gray-50 transition-colors">
                <div className="mt-1">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium text-gray-900">Certificate of Enrollment Ready</h4>
                    <span className="text-xs text-gray-500">2 hours ago</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">Your document is ready for pickup at the Registrar's Office.</p>
                </div>
              </div>
              <div className="p-4 flex items-start gap-4 hover:bg-gray-50 transition-colors">
                <div className="mt-1">
                  <Clock className="w-5 h-5 text-blue-500" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium text-gray-900">Official Transcript Processing</h4>
                    <span className="text-xs text-gray-500">Yesterday</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">Your request is currently being processed. Estimated completion: Oct 25.</p>
                </div>
              </div>
              <div className="p-4 flex items-start gap-4 hover:bg-gray-50 transition-colors">
                <div className="mt-1">
                  <Bell className="w-5 h-5 text-purple-500" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium text-gray-900">Campus Event: Career Fair</h4>
                    <span className="text-xs text-gray-500">2 days ago</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">Join us this Friday for the annual career fair at the main hall.</p>
                </div>
              </div>
            </div>
            <div className="p-3 bg-gray-50 border-t border-gray-100 text-center">
              <button className="text-sm text-blue-600 font-medium hover:text-blue-700">View all activity</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
