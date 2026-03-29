import { useState } from 'react';
import { AlertTriangle, Plus, Search, Filter, Camera, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

export function ReportingSystem() {
  const [activeTab, setActiveTab] = useState<'all' | 'open' | 'resolved'>('all');

  const reports = [
    { id: 'REP-5092', title: 'Broken AC in Room 302', category: 'Facilities', status: 'open', date: 'Oct 25, 2026', location: 'Building A, Room 302' },
    { id: 'REP-5088', title: 'Wifi down in Library', category: 'IT Support', status: 'in-progress', date: 'Oct 24, 2026', location: 'Main Library' },
    { id: 'REP-5012', title: 'Leaking pipe in restroom', category: 'Facilities', status: 'resolved', date: 'Oct 10, 2026', location: 'Building C, 2nd Floor' },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'open': return 'bg-red-50 text-red-700 border-red-200';
      case 'in-progress': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'resolved': return 'bg-green-50 text-green-700 border-green-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reporting System</h1>
          <p className="text-gray-500 mt-1">Submit and track issues, complaints, or incidents.</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
          <Plus className="w-5 h-5" />
          Submit Report
        </button>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div className="flex bg-gray-100 p-1 rounded-lg w-full sm:w-auto">
          <button
            onClick={() => setActiveTab('all')}
            className={cn("flex-1 sm:flex-none px-4 py-1.5 text-sm font-medium rounded-md transition-colors", activeTab === 'all' ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700")}
          >
            All
          </button>
          <button
            onClick={() => setActiveTab('open')}
            className={cn("flex-1 sm:flex-none px-4 py-1.5 text-sm font-medium rounded-md transition-colors", activeTab === 'open' ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700")}
          >
            Open
          </button>
          <button
            onClick={() => setActiveTab('resolved')}
            className={cn("flex-1 sm:flex-none px-4 py-1.5 text-sm font-medium rounded-md transition-colors", activeTab === 'resolved' ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700")}
          >
            Resolved
          </button>
        </div>

        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search reports..."
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button className="p-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Reports List */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="divide-y divide-gray-200">
          {reports.map((report) => (
            <div key={report.id} className="p-4 sm:p-6 hover:bg-gray-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center shrink-0 mt-1 sm:mt-0">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-base font-semibold text-gray-900">{report.title}</h3>
                    <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-medium border flex items-center gap-1.5", getStatusBadge(report.status))}>
                      <span className="capitalize">{report.status.replace('-', ' ')}</span>
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-4 text-sm text-gray-500 flex-wrap">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {report.location}</span>
                    <span className="hidden sm:inline">•</span>
                    <span>{report.category}</span>
                    <span className="hidden sm:inline">•</span>
                    <span>{report.date}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:items-end gap-2 text-sm">
                <button className="text-blue-600 font-medium hover:text-blue-700 text-left sm:text-right">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
