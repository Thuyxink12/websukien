import React, { useState } from 'react';
import { Search, Calendar, MapPin, Users, Star, Clock, Flag } from 'lucide-react';
import { useApp } from '../store/AppContext';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router';

const categoryColors: Record<string, string> = {
  'Hoc thuat': 'bg-blue-100 text-blue-700',
  'The thao': 'bg-green-100 text-green-700',
  'Van nghe': 'bg-pink-100 text-pink-700',
  'Tinh nguyen': 'bg-orange-100 text-orange-700',
  'Khac': 'bg-gray-100 text-gray-700',
};

const FIELD_OPTIONS = ['Tat ca', 'Hoc thuat', 'The thao', 'Van nghe', 'Cong dong', 'Khac'];
const LOCATION_OPTIONS = ['Tat ca', 'Trong truong', 'Ngoai truong'];
const BENEFIT_OPTIONS = ['Tat ca', '+5 diem', '+3 diem', 'Chung nhan', 'Qua tang'];
const FORMAT_OPTIONS = ['Tat ca', 'Workshop/Seminar', 'Cuoc thi/Giai dau', 'Gala/Festival', 'Cong dong'];

export default function EventsPage() {
  const { events, currentUser, registerEvent, isEventRegistered, addReport, setAuthModal } = useApp();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [selectedField, setSelectedField] = useState('Tat ca');
  const [selectedLocation, setSelectedLocation] = useState('Tat ca');
  const [selectedBenefit, setSelectedBenefit] = useState('Tat ca');
  const [selectedFormat, setSelectedFormat] = useState('Tat ca');
  const [reportModal, setReportModal] = useState<{ open: boolean; event: Event | null }>({ open: false, event: null });
  const [reportReason, setReportReason] = useState('');

  const filtered = events.filter((event) => {
    const matchSearch = event.name.toLowerCase().includes(search.toLowerCase()) || event.address.toLowerCase().includes(search.toLowerCase());
    const matchField = selectedField === 'Tat ca' || event.field === selectedField;
    const matchLocation = selectedLocation === 'Tat ca' || event.locationType === selectedLocation;
    const matchBenefit = selectedBenefit === 'Tat ca' || event.benefitType === selectedBenefit;
    const matchFormat = selectedFormat === 'Tat ca' || event.formatType === selectedFormat;
    return matchSearch && matchField && matchLocation && matchBenefit && matchFormat;
  });

  const handleRegister = async (eventId: string) => {
    if (!currentUser) {
      setAuthModal({ open: true, tab: 'login' });
      return;
    }
    const res = await registerEvent(eventId);
    res.success ? toast.success(res.message) : toast.error(res.message);
  };

  const handleReport = async () => {
    if (!currentUser) {
      setAuthModal({ open: true, tab: 'login' });
      return;
    }
    if (!reportReason.trim()) {
      toast.error('Vui long nhap ly do bao cao!');
      return;
    }
    await addReport({ targetType: 'event', targetId: reportModal.event!.id, targetName: reportModal.event!.name, reason: reportReason });
    toast.success('Da gui bao cao thanh cong!');
    setReportModal({ open: false, event: null });
    setReportReason('');
  };

  const renderFilterGroup = (label: string, value: string, setValue: (next: string) => void, options: string[]) => (
    <div className="space-y-2">
      <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">{label}</p>
      <div className="flex gap-2 flex-wrap">
        {options.map((option) => (
          <button
            key={`${label}-${option}`}
            onClick={() => setValue(option)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              value === option ? 'bg-blue-600 text-white shadow-sm' : 'bg-white border border-gray-200 text-gray-600 hover:border-blue-300'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-gray-800 mb-2">Su kien</h1>
        <p className="text-gray-500">Kham pha va dang ky tham gia cac su kien de tich luy diem doan</p>
      </div>

      <div className="space-y-4 mb-8">
        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tim kiem su kien..."
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white"
          />
        </div>
        {renderFilterGroup('Linh vuc', selectedField, setSelectedField, FIELD_OPTIONS)}
        {renderFilterGroup('Dia diem', selectedLocation, setSelectedLocation, LOCATION_OPTIONS)}
        {renderFilterGroup('Quyen loi', selectedBenefit, setSelectedBenefit, BENEFIT_OPTIONS)}
        {renderFilterGroup('Hinh thuc su kien', selectedFormat, setSelectedFormat, FORMAT_OPTIONS)}
      </div>

      <p className="text-sm text-gray-500 mb-6">
        Tim thay <strong>{filtered.length}</strong> su kien
      </p>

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
                  <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold ${categoryColors[event.category] || categoryColors.Khac}`}>
                    {event.category}
                  </span>
                  <div className="absolute top-3 right-3 bg-amber-500 text-white px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <Star size={10} /> +{event.pointsReward}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setReportModal({ open: true, event });
                    }}
                    className="absolute bottom-3 right-3 bg-white/20 backdrop-blur-sm text-white p-1.5 rounded-lg hover:bg-white/40 transition-colors"
                    title="Bao cao"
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
                      {new Date(event.datetime).toLocaleDateString('vi-VN', {
                        weekday: 'short',
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <MapPin size={13} className="text-red-500 shrink-0" />
                      <span className="truncate">{event.address}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Clock size={13} className="text-green-500 shrink-0" />
                      {event.hours} gio
                    </div>
                  </div>
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span className="flex items-center gap-1">
                        <Users size={11} />
                        {event.registeredCount}/{event.maxAttendees}
                      </span>
                      <span className={fillPct >= 90 ? 'text-red-500 font-semibold' : ''}>{fillPct}% da dang ky</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${fillPct >= 90 ? 'bg-red-500' : fillPct >= 70 ? 'bg-amber-500' : 'bg-blue-500'}`}
                        style={{ width: `${fillPct}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      to={`/events/${event.id}`}
                      className="flex-1 py-2 border border-gray-200 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors text-center"
                    >
                      Chi tiet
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
                      {registered ? 'Da dang ky' : event.registeredCount >= event.maxAttendees ? 'Het cho' : 'Dang ky'}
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
          <p className="text-lg font-semibold">Khong tim thay su kien</p>
          <p className="text-sm">Thu thay doi tu khoa hoac bo loc</p>
        </div>
      )}

      {reportModal.open && reportModal.event && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setReportModal({ open: false, event: null })} />
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-2">Bao cao su kien</h3>
            <p className="text-sm text-gray-500 mb-4">
              Bao cao: <strong>{reportModal.event.name}</strong>
            </p>
            <textarea
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              placeholder="Mo ta ly do bao cao..."
              rows={4}
              className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-500 resize-none"
            />
            <div className="flex gap-3 mt-4">
              <button onClick={() => setReportModal({ open: false, event: null })} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50">
                Huy
              </button>
              <button onClick={handleReport} className="flex-1 py-2.5 bg-red-600 text-white rounded-xl text-sm font-semibold hover:bg-red-700">
                Gui bao cao
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
