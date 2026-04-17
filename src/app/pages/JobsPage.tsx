import React, { useState } from 'react';
import { Search, Calendar, MapPin, Star, Flag, Users, X } from 'lucide-react';
import { useApp, Job } from '../store/AppContext';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router';

const POINT_FILTERS = ['Tất cả', '+5 điểm', '+3 điểm'];

const categoryColors: Record<string, string> = {
  'Cộng tác viên': 'bg-indigo-100 text-indigo-700',
};

export default function JobsPage() {
  const { jobs, currentUser, applyJob, isJobApplied, addReport, setAuthModal } = useApp();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('Tất cả');
  const [applyModal, setApplyModal] = useState<{ open: boolean; job: Job | null }>({ open: false, job: null });
  const [coverLetter, setCoverLetter] = useState('');
  const [reportModal, setReportModal] = useState<{ open: boolean; job: Job | null }>({ open: false, job: null });
  const [reportReason, setReportReason] = useState('');

  const filtered = jobs.filter(j => {
    const matchSearch =
      j.name.toLowerCase().includes(search.toLowerCase()) ||
      j.company.toLowerCase().includes(search.toLowerCase());
    const matchPoints =
      selectedFilter === 'Tất cả' ||
      (selectedFilter === '+5 điểm' && j.pointsReward === 5) ||
      (selectedFilter === '+3 điểm' && j.pointsReward === 3);
    return matchSearch && matchPoints;
  });

  const handleApply = () => {
    if (!currentUser) { setAuthModal({ open: true, tab: 'login' }); return; }
    if (!applyModal.job) return;
    const res = applyJob(applyModal.job.id, coverLetter);
    res.success ? toast.success(res.message) : toast.error(res.message);
    setApplyModal({ open: false, job: null });
    setCoverLetter('');
  };

  const handleReport = () => {
    if (!currentUser) { setAuthModal({ open: true, tab: 'login' }); return; }
    if (!reportReason.trim()) { toast.error('Vui lòng nhập lý do báo cáo!'); return; }
    addReport({ targetType: 'job', targetId: reportModal.job!.id, targetName: reportModal.job!.name, reason: reportReason });
    toast.success('Đã gửi báo cáo!');
    setReportModal({ open: false, job: null });
    setReportReason('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-black text-gray-800 mb-2">💼 Việc làm</h1>
        <p className="text-gray-500">Ứng tuyển CTV các sự kiện của NEU để tích lũy điểm đoàn và phát triển kỹ năng</p>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Tìm kiếm vị trí CTV, đơn vị tổ chức..."
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {POINT_FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setSelectedFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                selectedFilter === f
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-blue-300'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm text-gray-500 mb-6">
        Tìm thấy <strong>{filtered.length}</strong> vị trí{search && <span> cho "<em>{search}</em>"</span>}
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filtered.map((job, i) => {
            const applied = isJobApplied(job.id);
            const isExpired = new Date(job.deadline) < new Date();
            const daysLeft = Math.ceil((new Date(job.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24));

            return (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05 }}
                className={`bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group border border-gray-100 ${isExpired ? 'opacity-70' : ''}`}
              >
                {/* Image */}
                <div
                  className="relative overflow-hidden h-48 cursor-pointer"
                  onClick={() => navigate(`/jobs/${job.id}`)}
                >
                  <img
                    src={job.img}
                    alt={job.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                  {/* Type badge */}
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700">
                    {job.type}
                  </span>

                  {/* Points badge */}
                  <div className="absolute top-3 right-3 bg-amber-500 text-white px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <Star size={10} /> +{job.pointsReward}
                  </div>

                  {/* Report button */}
                  <button
                    onClick={e => { e.stopPropagation(); setReportModal({ open: true, job }); }}
                    className="absolute bottom-3 right-3 bg-white/20 backdrop-blur-sm text-white p-1.5 rounded-lg hover:bg-white/40 transition-colors"
                    title="Báo cáo"
                  >
                    <Flag size={13} />
                  </button>

                  {/* Expired overlay label */}
                  {isExpired && (
                    <div className="absolute bottom-3 left-3 bg-red-500/90 text-white text-xs px-2 py-0.5 rounded-full font-semibold">
                      Đã hết hạn
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3
                    className="font-bold text-gray-800 mb-1 leading-snug cursor-pointer hover:text-blue-600 transition-colors line-clamp-2"
                    onClick={() => navigate(`/jobs/${job.id}`)}
                  >
                    {job.name}
                  </h3>
                  <p className="text-xs text-indigo-600 font-semibold mb-3 truncate">{job.company}</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Calendar size={13} className={`shrink-0 ${isExpired ? 'text-red-400' : daysLeft <= 14 ? 'text-amber-500' : 'text-blue-500'}`} />
                      <span className={isExpired ? 'text-red-500 font-semibold' : daysLeft <= 14 ? 'text-amber-600 font-semibold' : ''}>
                        {isExpired
                          ? 'Đã hết hạn nộp đơn'
                          : `Hạn nộp: ${new Date(job.deadline).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })} (còn ${daysLeft} ngày)`}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <MapPin size={13} className="text-red-500 shrink-0" />
                      <span className="truncate">{job.location.split(',')[0]}, Hà Nội</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Users size={13} className="text-green-500 shrink-0" />
                      <span className="truncate">{job.targetAudience.split(',')[0]}</span>
                    </div>
                  </div>

                  {/* Salary tag */}
                  <div className="mb-4">
                    <span className="inline-block bg-green-50 text-green-700 text-xs px-2.5 py-1 rounded-full font-medium">
                      {job.salary.split('+')[0].trim()}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Link
                      to={`/jobs/${job.id}`}
                      className="flex-1 py-2 border border-gray-200 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors text-center"
                    >
                      Chi tiết
                    </Link>
                    <button
                      onClick={() => {
                        if (!currentUser) { setAuthModal({ open: true, tab: 'login' }); return; }
                        if (applied || isExpired) return;
                        setApplyModal({ open: true, job });
                      }}
                      disabled={applied || isExpired}
                      className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all ${
                        applied
                          ? 'bg-green-50 text-green-600 border border-green-200'
                          : isExpired
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700'
                      }`}
                    >
                      {applied ? '✓ Đã ứng tuyển' : isExpired ? 'Hết hạn' : 'Ứng tuyển'}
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
          <div className="text-5xl mb-4">💼</div>
          <p className="text-lg font-semibold text-gray-600">Không tìm thấy vị trí phù hợp</p>
          <p className="text-sm mt-1">Thử thay đổi từ khóa hoặc bộ lọc điểm đoàn</p>
          <button
            onClick={() => { setSearch(''); setSelectedFilter('Tất cả'); }}
            className="mt-4 text-blue-600 text-sm font-semibold hover:underline"
          >
            Xóa tất cả bộ lọc
          </button>
        </div>
      )}

      {/* Apply Modal */}
      {applyModal.open && applyModal.job && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setApplyModal({ open: false, job: null })} />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full"
          >
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-t-2xl p-5 text-white">
              <button
                onClick={() => setApplyModal({ open: false, job: null })}
                className="absolute top-4 right-4 p-1.5 hover:bg-white/20 rounded-lg transition-colors"
              >
                <X size={18} />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-xl font-black">
                  {applyModal.job.company.charAt(0)}
                </div>
                <div>
                  <h3 className="font-black text-base leading-snug">{applyModal.job.name}</h3>
                  <p className="text-blue-200 text-sm">{applyModal.job.company}</p>
                </div>
              </div>
            </div>
            <div className="p-5">
              <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 mb-4 flex items-center gap-2.5 text-sm text-amber-700">
                <Star size={15} className="text-amber-500 shrink-0" />
                Ứng tuyển thành công → Nhận ngay <strong>+{applyModal.job.pointsReward} điểm đoàn</strong>
              </div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Thư giới thiệu bản thân <span className="text-slate-400 font-normal">(không bắt buộc)</span>
              </label>
              <textarea
                value={coverLetter}
                onChange={e => setCoverLetter(e.target.value)}
                placeholder="Giới thiệu bản thân, lý do muốn tham gia CTV và những đóng góp bạn có thể mang lại cho chương trình..."
                rows={5}
                className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-400 resize-none mb-4 text-slate-700 placeholder-slate-400"
              />
              <div className="flex gap-3">
                <button
                  onClick={() => setApplyModal({ open: false, job: null })}
                  className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50 font-medium"
                >
                  Hủy
                </button>
                <button
                  onClick={handleApply}
                  className="flex-1 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl text-sm font-bold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-sm"
                >
                  Gửi đơn ứng tuyển
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Report Modal */}
      {reportModal.open && reportModal.job && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setReportModal({ open: false, job: null })} />
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-2">Báo cáo tin tuyển dụng</h3>
            <p className="text-sm text-gray-500 mb-4 line-clamp-1">Vị trí: <strong>{reportModal.job.name}</strong></p>
            <textarea
              value={reportReason}
              onChange={e => setReportReason(e.target.value)}
              placeholder="Mô tả lý do báo cáo..."
              rows={4}
              className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-500 resize-none"
            />
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => setReportModal({ open: false, job: null })}
                className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50"
              >
                Hủy
              </button>
              <button
                onClick={handleReport}
                className="flex-1 py-2.5 bg-red-600 text-white rounded-xl text-sm font-semibold hover:bg-red-700"
              >
                Gửi báo cáo
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
