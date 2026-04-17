import React, { useState } from 'react';
import { Search, Calendar, MapPin, Users, Star, Clock, X, Flag } from 'lucide-react';
import { useApp, Event } from '../store/AppContext';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router';

const CATEGORIES = ['Tất cả', 'Học thuật', 'Thể thao', 'Văn nghệ', 'Tình nguyện', 'Khác'];
const categoryColors: Record<string, string> = {
  'Học thuật': 'bg-blue-100 text-blue-700',
  'Thể thao': 'bg-green-100 text-green-700',
  'Văn nghệ': 'bg-pink-100 text-pink-700',
  'Tình nguyện': 'bg-orange-100 text-orange-700',
  'Khác': 'bg-gray-100 text-gray-700',
};

export default function EventsPage() {
  const { events, currentUser, registerEvent, isEventRegistered, addReport, setAuthModal } = useApp();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('Tất cả');
  const [reportModal, setReportModal] = useState<{ open: boolean; event: Event | null }>({ open: false, event: null });
  const [reportReason, setReportReason] = useState('');

  const filtered = events.filter(e => {
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) || e.address.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCat === 'Tất cả' || e.category === selectedCat;
    return matchSearch && matchCat;
  });

  const handleRegister = (eventId: string) => {
    if (!currentUser) { setAuthModal({ open: true, tab: 'login' }); return; }
    const res = registerEvent(eventId);
    res.success ? toast.success(res.message) : toast.error(res.message);
  };

  const handleReport = () => {
    if (!currentUser) { setAuthModal({ open: true, tab: 'login' }); return; }
    if (!reportReason.trim()) { toast.error('Vui lòng nhập lý do báo cáo!'); return; }
    addReport({ targetType: 'event', targetId: reportModal.event!.id, targetName: reportModal.event!.name, reason: reportReason });
    toast.success('Đã gửi báo cáo thành công!');
    setReportModal({ open: false, event: null });
    setReportReason('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-black text-gray-800 mb-2">🎉 Sự kiện</h1>
        <p className="text-gray-500">Khám phá và đăng ký tham gia các sự kiện để tích lũy điểm đoàn</p>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Tìm kiếm sự kiện..."
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                selectedCat === cat
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-blue-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm text-gray-500 mb-6">Tìm thấy <strong>{filtered.length}</strong> sự kiện</p>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filtered.map((event, i) => {
            const registered = isEventRegistered(event.id);
            const fillPct = Math.round((event.registeredCount / event.maxAttendees) * 100);
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group border border-gray-100"
              >
                <div className="relative overflow-hidden h-48 cursor-pointer" onClick={() => navigate(`/events/${event.id}`)}>
                  <img src={event.img} alt={event.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold ${categoryColors[event.category] || categoryColors['Khác']}`}>
                    {event.category}
                  </span>
                  <div className="absolute top-3 right-3 bg-amber-500 text-white px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <Star size={10} /> +{event.pointsReward}
                  </div>
                  <button
                    onClick={e => { e.stopPropagation(); setReportModal({ open: true, event }); }}
                    className="absolute bottom-3 right-3 bg-white/20 backdrop-blur-sm text-white p-1.5 rounded-lg hover:bg-white/40 transition-colors"
                    title="Báo cáo"
                  >
                    <Flag size={13} />
                  </button>
                </div>
                <div className="p-5">
                  <h3
                    className="font-bold text-gray-800 mb-3 leading-snug cursor-pointer hover:text-blue-600 transition-colors line-clamp-2"
                    onClick={() => navigate(`/events/${event.id}`)}
                  >
                    {event.name}
                  </h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Calendar size={13} className="text-blue-500 shrink-0" />
                      {new Date(event.datetime).toLocaleDateString('vi-VN', { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <MapPin size={13} className="text-red-500 shrink-0" />
                      <span className="truncate">{event.address}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Clock size={13} className="text-green-500 shrink-0" />
                      {event.hours} giờ
                    </div>
                  </div>
                  {/* Progress */}
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span className="flex items-center gap-1"><Users size={11} />{event.registeredCount}/{event.maxAttendees}</span>
                      <span className={fillPct >= 90 ? 'text-red-500 font-semibold' : ''}>{fillPct}% đã đăng ký</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full transition-all ${fillPct >= 90 ? 'bg-red-500' : fillPct >= 70 ? 'bg-amber-500' : 'bg-blue-500'}`} style={{ width: `${fillPct}%` }} />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      to={`/events/${event.id}`}
                      className="flex-1 py-2 border border-gray-200 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors text-center"
                    >
                      Chi tiết
                    </Link>
                    <button
                      onClick={() => handleRegister(event.id)}
                      disabled={registered || event.registeredCount >= event.maxAttendees}
                      className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all ${
                        registered
                          ? 'bg-green-50 text-green-600 border border-green-200'
                          : event.registeredCount >= event.maxAttendees
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700'
                      }`}
                    >
                      {registered ? '✓ Đã đăng ký' : event.registeredCount >= event.maxAttendees ? 'Hết chỗ' : 'Đăng ký'}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <Calendar size={48} className="mx-auto mb-4 opacity-30" />
          <p className="text-lg font-semibold">Không tìm thấy sự kiện</p>
          <p className="text-sm">Thử thay đổi từ khóa hoặc danh mục</p>
        </div>
      )}

      {/* Report Modal */}
      {reportModal.open && reportModal.event && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setReportModal({ open: false, event: null })} />
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-2">Báo cáo sự kiện</h3>
            <p className="text-sm text-gray-500 mb-4">Báo cáo: <strong>{reportModal.event.name}</strong></p>
            <textarea
              value={reportReason}
              onChange={e => setReportReason(e.target.value)}
              placeholder="Mô tả lý do báo cáo..."
              rows={4}
              className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-500 resize-none"
            />
            <div className="flex gap-3 mt-4">
              <button onClick={() => setReportModal({ open: false, event: null })} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50">Hủy</button>
              <button onClick={handleReport} className="flex-1 py-2.5 bg-red-600 text-white rounded-xl text-sm font-semibold hover:bg-red-700">Gửi báo cáo</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}