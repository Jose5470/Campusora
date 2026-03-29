import { useState } from 'react';
import { Bell, Search, Filter, Calendar, Pin } from 'lucide-react';
import { cn } from '../lib/utils';

export function Announcements() {
  const [activeTab, setActiveTab] = useState<'all' | 'urgent' | 'academic' | 'events'>('all');

  const announcements = [
    { id: 1, title: 'Midterm Schedule Update', category: 'academic', isUrgent: true, isPinned: true, date: 'Oct 25, 2026', author: 'Registrar Office', content: 'Please be informed that the midterm examination schedule has been updated. Check your student portal for the revised dates.' },
    { id: 2, title: 'Campus Career Fair 2026', category: 'events', isUrgent: false, isPinned: false, date: 'Oct 24, 2026', author: 'Student Affairs', content: 'Join us this Friday for the annual career fair at the main hall. Over 50 companies will be present.' },
    { id: 3, title: 'Library Hours Extension', category: 'academic', isUrgent: false, isPinned: false, date: 'Oct 22, 2026', author: 'Main Library', content: 'The main library will extend its operating hours until 10 PM starting next week to accommodate students preparing for midterms.' },
    { id: 4, title: 'Water Interruption Notice', category: 'urgent', isUrgent: true, isPinned: false, date: 'Oct 20, 2026', author: 'Facilities Management', content: 'There will be a scheduled water interruption in Building B tomorrow from 8 AM to 12 PM due to maintenance work.' },
  ];

  const getCategoryBadge = (category: string, isUrgent: boolean) => {
    if (isUrgent) return 'bg-red-50 text-red-700 border-red-200';
    switch (category) {
      case 'academic': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'events': return 'bg-purple-50 text-purple-700 border-purple-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Announcements</h1>
          <p className="text-gray-500 mt-1">Stay updated with the latest news and alerts.</p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div className="flex bg-gray-100 p-1 rounded-lg w-full sm:w-auto overflow-x-auto">
          <button
            onClick={() => setActiveTab('all')}
            className={cn("flex-1 sm:flex-none px-4 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap", activeTab === 'all' ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700")}
          >
            All
          </button>
          <button
            onClick={() => setActiveTab('urgent')}
            className={cn("flex-1 sm:flex-none px-4 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap", activeTab === 'urgent' ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700")}
          >
            Urgent
          </button>
          <button
            onClick={() => setActiveTab('academic')}
            className={cn("flex-1 sm:flex-none px-4 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap", activeTab === 'academic' ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700")}
          >
            Academic
          </button>
          <button
            onClick={() => setActiveTab('events')}
            className={cn("flex-1 sm:flex-none px-4 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap", activeTab === 'events' ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-700")}
          >
            Events
          </button>
        </div>

        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search announcements..."
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button className="p-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {announcements.map((announcement) => (
          <div key={announcement.id} className={cn("bg-white p-6 rounded-xl border transition-shadow hover:shadow-md", announcement.isPinned ? "border-blue-200 shadow-sm" : "border-gray-200")}>
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-3 flex-wrap">
                {announcement.isPinned && (
                  <div className="flex items-center gap-1 text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                    <Pin className="w-3 h-3" /> Pinned
                  </div>
                )}
                <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-medium border uppercase tracking-wider", getCategoryBadge(announcement.category, announcement.isUrgent))}>
                  {announcement.isUrgent ? 'Urgent' : announcement.category}
                </span>
                <span className="text-sm text-gray-500 flex items-center gap-1">
                  <Calendar className="w-4 h-4" /> {announcement.date}
                </span>
              </div>
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 mb-2">{announcement.title}</h3>
            <p className="text-gray-600 mb-4 line-clamp-2 md:line-clamp-none">{announcement.content}</p>
            
            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-medium text-gray-600">
                  {announcement.author.charAt(0)}
                </div>
                <span className="text-sm font-medium text-gray-700">{announcement.author}</span>
              </div>
              <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
                Read full announcement
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
