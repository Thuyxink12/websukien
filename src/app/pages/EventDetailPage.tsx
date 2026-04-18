import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { Calendar, MapPin, Users, Clock, Star, ArrowLeft, Flag, CheckCircle, Share2, Bookmark } from 'lucide-react';
import { useApp } from '../store/AppContext';
import { toast } from 'sonner';
import { motion } from 'motion/react';

const categoryColors: Record<string, string> = {
  'Học thuật': 'bg-blue-100 text-blue-700',
  'Thể thao': 'bg-green-100 text-green-700',
  'Văn nghệ': 'bg-pink-100 text-pink-700',
  'Tình nguyện': 'bg-orange-100 text-orange-700',
  'Khác': 'bg-gray-100 text-gray-700',
};

export default function EventDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { events, currentUser, registerEvent, isEventRegistered, addReport, setAuthModal } = useApp();
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const event = events.find(e => e.id === id);

  if (!event) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 text-lg mb-4">Không tìm thấy sự kiện</p>
          <Link to="/events" className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-semibold">Quay lại danh sách</Link>
        </div>
      </div>
    );
  }

  const registered = isEventRegistered(event.id);
  const fillPct = Math.min(100, Math.round((event.registeredCount / event.maxAttendees) * 100));
  const relatedEvents = events.filter(e => e.id !== event.id && e.category === event.category).slice(0, 3);

  const handleRegister = async () => {
    if (!currentUser) { setAuthModal({ open: true, tab: 'login' }); return; }
    const res = await registerEvent(event.id);
    if (res.success) {
      setShowSuccess(true);
      toast.success(res.message);
      setTimeout(() => setShowSuccess(false), 4000);
    } else {
      toast.error(res.message);
    }
  };

  const handleReport = async () => {
    if (!currentUser) { setAuthModal({ open: true, tab: 'login' }); return; }
    if (!reportReason.trim()) { toast.error('Vui lòng nhập lý do!'); return; }
    await addReport({ targetType: 'event', targetId: event.id, targetName: event.name, reason: reportReason });
    toast.success('Đã gửi báo cáo!');
    setReportOpen(false);
    setReportReason('');
  };

  const scheduleLines = event.schedule?.split('\n').filter(Boolean) || [];
  const requirementLines = event.requirements?.split('\n').filter(Boolean) || [];
  const benefitLines = event.benefits?.split('\n').filter(Boolean) || [];
  const contactLines = event.contact?.split('\n').filter(Boolean) || [];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 hover:text-blue-600 transition-colors">
          <ArrowLeft size={16} /> Quay lại
        </button>
        <span>/</span>
        <Link to="/events" className="hover:text-blue-600">Sự kiện</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium truncate max-w-xs">{event.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative rounded-2xl overflow-hidden mb-6 aspect-video"
          >
            <img src={event.img} alt={event.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className={`px-3 py-1.5 rounded-full text-sm font-semibold ${categoryColors[event.category] || categoryColors['Khác']}`}>
                {event.category}
              </span>
            </div>
            <div className="absolute top-4 right-4 bg-amber-500 text-white px-3 py-1.5 rounded-full text-sm font-bold flex items-center gap-1.5">
              <Star size={13} /> +{event.pointsReward} điểm đoàn
            </div>
          </motion.div>

          {/* Title */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <h1 className="text-2xl md:text-3xl font-black text-gray-800 leading-tight mb-4">{event.name}</h1>

            {/* Quick Info */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              <div className="bg-blue-50 rounded-xl p-3">
                <div className="flex items-center gap-1.5 text-blue-600 text-xs font-semibold mb-1"><Calendar size={13} />Ngày tổ chức</div>
                <p className="text-sm font-bold text-gray-700">{new Date(event.datetime).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })}</p>
                <p className="text-xs text-gray-500">{new Date(event.datetime).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
              <div className="bg-green-50 rounded-xl p-3">
                <div className="flex items-center gap-1.5 text-green-600 text-xs font-semibold mb-1"><Clock size={13} />Thời lượng</div>
                <p className="text-sm font-bold text-gray-700">{event.hours} giờ</p>
              </div>
              <div className="bg-purple-50 rounded-xl p-3">
                <div className="flex items-center gap-1.5 text-purple-600 text-xs font-semibold mb-1"><Users size={13} />Đã đăng ký</div>
                <p className="text-sm font-bold text-gray-700">{event.registeredCount}/{event.maxAttendees}</p>
                <p className="text-xs text-gray-500">{fillPct}% lấp đầy</p>
              </div>
              <div className="bg-amber-50 rounded-xl p-3">
                <div className="flex items-center gap-1.5 text-amber-600 text-xs font-semibold mb-1"><Star size={13} />Điểm đoàn</div>
                <p className="text-sm font-bold text-amber-700">+{event.pointsReward} điểm</p>
              </div>
            </div>

            {/* Progress */}
            <div className="mb-6">
              <div className="flex justify-between text-sm text-gray-500 mb-2">
                <span>Tình trạng đăng ký</span>
                <span className={fillPct >= 90 ? 'text-red-500 font-bold' : 'text-gray-600'}>{fillPct}%</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${fillPct >= 90 ? 'bg-red-500' : fillPct >= 70 ? 'bg-amber-500' : 'bg-blue-500'}`}
                  style={{ width: `${fillPct}%` }}
                />
              </div>
              {fillPct >= 90 && <p className="text-xs text-red-500 mt-1 font-semibold">⚠️ Gần hết chỗ! Đăng ký ngay!</p>}
            </div>
          </motion.div>

          {/* Description */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-5">
            <h2 className="text-lg font-black text-gray-800 mb-3 flex items-center gap-2">
              📋 Giới thiệu sự kiện
            </h2>
            <p className="text-gray-600 leading-relaxed">{event.description}</p>
          </motion.div>

          {/* Schedule */}
          {scheduleLines.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-5">
              <h2 className="text-lg font-black text-gray-800 mb-4 flex items-center gap-2">
                🕐 Lịch trình chi tiết
              </h2>
              <div className="space-y-3">
                {scheduleLines.map((line, i) => {
                  const parts = line.split(' - ');
                  const time = parts[0];
                  const content = parts.slice(1).join(' - ');
                  return (
                    <div key={i} className="flex gap-4">
                      <div className="shrink-0 flex flex-col items-center">
                        <div className="w-3 h-3 rounded-full bg-blue-500 mt-1" />
                        {i < scheduleLines.length - 1 && <div className="w-0.5 bg-blue-200 flex-1 mt-1" />}
                      </div>
                      <div className="pb-3">
                        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">{time}</span>
                        {content && <p className="text-sm text-gray-700 mt-1">{content}</p>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Requirements */}
          {requirementLines.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-5">
              <h2 className="text-lg font-black text-gray-800 mb-4 flex items-center gap-2">
                📌 Điều kiện tham gia
              </h2>
              <ul className="space-y-2">
                {requirementLines.map((req, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600">
                    <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">{i + 1}</div>
                    {req}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          {/* Benefits */}
          {benefitLines.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 rounded-2xl p-6 mb-5">
              <h2 className="text-lg font-black text-gray-800 mb-4 flex items-center gap-2">
                🎁 Quyền lợi khi tham gia
              </h2>
              <ul className="space-y-2">
                {benefitLines.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          {/* Location */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-5">
            <h2 className="text-lg font-black text-gray-800 mb-3 flex items-center gap-2">
              📍 Địa điểm tổ chức
            </h2>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center shrink-0">
                <MapPin size={18} className="text-red-600" />
              </div>
              <p className="text-gray-700 leading-relaxed">{event.address}</p>
            </div>
            <div className="mt-4 bg-gray-100 rounded-xl h-40 flex items-center justify-center text-gray-400">
              <div className="text-center">
                <MapPin size={28} className="mx-auto mb-2 opacity-40" />
                <p className="text-sm">Bản đồ địa điểm</p>
              </div>
            </div>
          </motion.div>

          {/* Contact */}
          {contactLines.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-5">
              <h2 className="text-lg font-black text-gray-800 mb-3 flex items-center gap-2">
                📞 Thông tin liên hệ
              </h2>
              <div className="space-y-1">
                {contactLines.map((line, i) => (
                  <p key={i} className="text-sm text-gray-600">{line}</p>
                ))}
              </div>
            </motion.div>
          )}

          {/* Report */}
          <div className="flex justify-end">
            <button onClick={() => setReportOpen(true)} className="flex items-center gap-2 text-sm text-gray-400 hover:text-red-500 transition-colors">
              <Flag size={14} /> Báo cáo sự kiện này
            </button>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          {/* Registration Card - Sticky */}
          <div className="sticky top-20">
            {/* Success Banner */}
            {showSuccess && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="bg-green-500 text-white rounded-2xl p-5 mb-4 text-center shadow-lg"
              >
                <CheckCircle size={32} className="mx-auto mb-2" />
                <p className="font-black text-lg">Đăng ký thành công! 🎉</p>
                <p className="text-green-100 text-sm mt-1">+{event.pointsReward} điểm đoàn đã được cộng vào tài khoản của bạn</p>
              </motion.div>
            )}

            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 mb-4">
              <div className="text-center mb-5">
                <div className="text-3xl font-black text-gray-800">{event.registeredCount}</div>
                <p className="text-gray-500 text-sm">người đã đăng ký</p>
                <p className="text-xs text-gray-400">/ {event.maxAttendees} chỗ tối đa</p>
              </div>

              <div className="h-2 bg-gray-100 rounded-full mb-4 overflow-hidden">
                <div className={`h-full rounded-full ${fillPct >= 90 ? 'bg-red-500' : 'bg-blue-500'}`} style={{ width: `${fillPct}%` }} />
              </div>

              <div className="space-y-2.5 mb-5 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar size={14} className="text-blue-500 shrink-0" />
                  <span>{new Date(event.datetime).toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock size={14} className="text-green-500 shrink-0" />
                  <span>{new Date(event.datetime).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })} • {event.hours} giờ</span>
                </div>
                <div className="flex items-start gap-2 text-gray-600">
                  <MapPin size={14} className="text-red-500 shrink-0 mt-0.5" />
                  <span className="line-clamp-2">{event.address}</span>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 mb-5 flex items-center gap-2.5">
                <Star size={18} className="text-amber-500 shrink-0" />
                <div>
                  <p className="text-xs text-amber-600 font-semibold">Điểm đoàn nhận được</p>
                  <p className="text-lg font-black text-amber-700">+{event.pointsReward} điểm</p>
                </div>
              </div>

              <button
                onClick={handleRegister}
                disabled={registered || event.registeredCount >= event.maxAttendees}
                className={`w-full py-3.5 rounded-xl font-bold text-base transition-all ${
                  registered
                    ? 'bg-green-50 text-green-600 border-2 border-green-200'
                    : event.registeredCount >= event.maxAttendees
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-200 hover:shadow-xl'
                }`}
              >
                {registered ? '✓ Đã đăng ký tham gia' : event.registeredCount >= event.maxAttendees ? 'Hết chỗ đăng ký' : 'Đăng ký tham gia'}
              </button>

              {!currentUser && (
                <p className="text-center text-xs text-gray-400 mt-2">
                  <button onClick={() => setAuthModal({ open: true, tab: 'login' })} className="text-blue-600 hover:underline">Đăng nhập</button> để đăng ký và nhận điểm đoàn
                </p>
              )}
            </div>

            {/* Share / Actions */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
              <p className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wider">Chia sẻ sự kiện</p>
              <div className="flex gap-2">
                <button onClick={() => { navigator.clipboard.writeText(window.location.href); toast.success('Đã copy link!'); }} className="flex-1 flex items-center justify-center gap-2 border border-gray-200 text-gray-600 py-2 rounded-xl text-sm hover:bg-gray-50">
                  <Share2 size={14} /> Chia sẻ
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 border border-gray-200 text-gray-600 py-2 rounded-xl text-sm hover:bg-gray-50">
                  <Bookmark size={14} /> Lưu lại
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Events */}
      {relatedEvents.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-black text-gray-800 mb-5">Sự kiện liên quan</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedEvents.map(ev => (
              <Link key={ev.id} to={`/events/${ev.id}`} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group border border-gray-100">
                <div className="relative h-36 overflow-hidden">
                  <img src={ev.img} alt={ev.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span className="absolute bottom-2 right-2 bg-amber-500 text-white text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1"><Star size={9} />+{ev.pointsReward}</span>
                </div>
                <div className="p-4">
                  <p className="font-bold text-gray-800 text-sm line-clamp-2 group-hover:text-blue-600 transition-colors">{ev.name}</p>
                  <p className="text-xs text-gray-400 mt-1">{new Date(ev.datetime).toLocaleDateString('vi-VN')}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Report Modal */}
      {reportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setReportOpen(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Báo cáo sự kiện</h3>
            <textarea value={reportReason} onChange={e => setReportReason(e.target.value)} placeholder="Lý do báo cáo..." rows={4} className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-500 resize-none" />
            <div className="flex gap-3 mt-4">
              <button onClick={() => setReportOpen(false)} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-600">Hủy</button>
              <button onClick={handleReport} className="flex-1 py-2.5 bg-red-600 text-white rounded-xl text-sm font-semibold">Gửi báo cáo</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
