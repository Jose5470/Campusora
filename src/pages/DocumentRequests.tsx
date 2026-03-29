import { useState } from 'react';
import { FileText, Plus, Search, Filter, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';

export function DocumentRequests() {
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'completed'>('all');

  const requests = [
    { id: 'REQ-1024', type: 'Official Transcript', status: 'processing', date: 'Oct 24, 2026', estimated: 'Oct 26, 2026' },
    { id: 'REQ-1023', type: 'Certificate of Enrollment', status: 'ready', date: 'Oct 22, 2026', estimated: 'Ready for pickup' },
    { id: 'REQ-1018', type: 'Good Moral Certificate', status: 'completed', date: 'Sep 15, 2026', estimated: 'Completed' },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'processing': return <Clock className="w-4 h-4 text-blue-500" />;
      case 'ready': return <AlertCircle className="w-4 h-4 text-orange-500" />;
      case 'completed': return <CheckCircle2 className="w-4 h-4 text-green-500" />;
      default: return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'processing': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'ready': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'completed': return 'bg-green-50 text-green-700 border-green-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Document Requests</h1>
          <p className="text-gray-500 mt-1">Manage and track your document requests.</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
          <Plus className="w-5 h-5" />
          New Request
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
            onClick={() => setActiveTab('pending')}
            className={cn("flex-1 sm:flex-none px-4 py-1.5 text-sm font-medium rounded-md transition-colors", activeTab === 'pending' ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700")}
          >
            Pending
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={cn("flex-1 sm:flex-none px-4 py-1.5 text-sm font-medium rounded-md transition-colors", activeTab === 'completed' ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700")}
          >
            Completed
          </button>
        </div>

        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search requests..."
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button className="p-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Requests List */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="divide-y divide-gray-200">
          {requests.map((request) => (
            <div key={request.id} className="p-4 sm:p-6 hover:bg-gray-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center shrink-0 mt-1 sm:mt-0">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-semibold text-gray-900">{request.type}</h3>
                    <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-medium border flex items-center gap-1.5", getStatusBadge(request.status))}>
                      {getStatusIcon(request.status)}
                      <span className="capitalize">{request.status}</span>
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-4 text-sm text-gray-500">
                    <span>ID: {request.id}</span>
                    <span className="hidden sm:inline">•</span>
                    <span>Requested: {request.date}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:items-end gap-2 text-sm">
                <div className="text-gray-500">
                  <span className="sm:hidden font-medium">Status: </span>
                  {request.estimated}
                </div>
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
