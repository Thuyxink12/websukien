import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { MapPin, Calendar, Star, ArrowLeft, Flag, CheckCircle, Share2, Users, Briefcase, X } from 'lucide-react';
import { useApp } from '../store/AppContext';
import { toast } from 'sonner';
import { motion } from 'motion/react';

export default function JobDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { jobs, currentUser, applyJob, isJobApplied, addReport, setAuthModal } = useApp();
  const [applyOpen, setApplyOpen] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const job = jobs.find(j => j.id === id);

  if (!job) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 text-lg mb-4">Không tìm thấy vị trí công việc</p>
          <Link to="/jobs" className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-semibold">Quay lại danh sách</Link>
        </div>
      </div>
    );
  }

  const applied = isJobApplied(job.id);
  const isExpired = new Date(job.deadline) < new Date();
  const relatedJobs = jobs.filter(j => j.id !== job.id).slice(0, 3);

  const handleApply = async () => {
    const res = await applyJob(job.id, coverLetter);
    if (res.success) {
      setShowSuccess(true);
      toast.success(res.message);
      setApplyOpen(false);
      setCoverLetter('');
      setTimeout(() => setShowSuccess(false), 4000);
    } else {
      toast.error(res.message);
    }
  };

  const handleReport = async () => {
    if (!currentUser) { setAuthModal({ open: true, tab: 'login' }); return; }
    if (!reportReason.trim()) { toast.error('Vui lòng nhập lý do!'); return; }
    await addReport({ targetType: 'job', targetId: job.id, targetName: job.name, reason: reportReason });
    toast.success('Đã gửi báo cáo!');
    setReportOpen(false);
    setReportReason('');
  };

  const responsibilityLines = job.responsibilities?.split('\n').filter(Boolean) || [];
  const requirementLines = job.requirements?.split('\n').filter(Boolean) || [];
  const benefitLines = job.benefits?.split('\n').filter(Boolean) || [];
  const contactLines = job.contact?.split('\n').filter(Boolean) || [];

  const daysLeft = Math.ceil((new Date(job.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 hover:text-blue-600 transition-colors">
          <ArrowLeft size={16} /> Quay lại
        </button>
        <span>/</span>
        <Link to="/jobs" className="hover:text-blue-600">Việc làm</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium truncate max-w-xs">{job.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Header Card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-5">
            <div className="flex gap-5">
              <img src={job.img} alt={job.company} className="w-20 h-20 rounded-2xl object-cover shrink-0 shadow-sm" />
              <div className="flex-1 min-w-0">
                <h1 className="text-xl md:text-2xl font-black text-gray-800 leading-tight mb-2">{job.name}</h1>
                <p className="text-blue-600 font-bold text-base mb-3">{job.company}</p>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-semibold">{job.type}</span>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">{job.salary}</span>
                  <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <Star size={12} /> +{job.pointsReward} điểm đoàn
                  </span>
                  {isExpired && <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-semibold">Hết hạn</span>}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-5">
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-400 mb-0.5">Địa điểm</p>
                <div className="flex items-center gap-1.5 text-sm font-semibold text-gray-700">
                  <MapPin size={13} className="text-red-500" />{job.location}
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-400 mb-0.5">Đối tượng</p>
                <div className="flex items-center gap-1.5 text-sm font-semibold text-gray-700">
                  <Users size={13} className="text-blue-500" />
                  <span className="truncate">{job.targetAudience.split(',')[0]}</span>
                </div>
              </div>
              <div className={`rounded-xl p-3 ${isExpired ? 'bg-red-50' : daysLeft <= 7 ? 'bg-orange-50' : 'bg-gray-50'}`}>
                <p className="text-xs text-gray-400 mb-0.5">Hạn nộp</p>
                <div className={`flex items-center gap-1.5 text-sm font-semibold ${isExpired ? 'text-red-600' : daysLeft <= 7 ? 'text-orange-600' : 'text-gray-700'}`}>
                  <Calendar size={13} />{new Date(job.deadline).toLocaleDateString('vi-VN')}
                </div>
                {!isExpired && <p className={`text-xs mt-0.5 ${daysLeft <= 7 ? 'text-orange-500 font-semibold' : 'text-gray-400'}`}>Còn {daysLeft} ngày</p>}
              </div>
            </div>
          </motion.div>

          {/* Description */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-5">
            <h2 className="text-lg font-black text-gray-800 mb-3 flex items-center gap-2">📋 Mô tả chương trình</h2>
            <p className="text-gray-600 leading-relaxed">{job.description}</p>
          </motion.div>

          {/* Responsibilities */}
          {responsibilityLines.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-5">
              <h2 className="text-lg font-black text-gray-800 mb-4 flex items-center gap-2">⚡ Nhiệm vụ cộng tác viên</h2>
              <ul className="space-y-2.5">
                {responsibilityLines.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600">
                    <div className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">{i + 1}</div>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          {/* Requirements */}
          {requirementLines.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-5">
              <h2 className="text-lg font-black text-gray-800 mb-4 flex items-center gap-2">📌 Yêu cầu ứng viên</h2>
              <ul className="space-y-2.5">
                {requirementLines.map((req, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600">
                    <CheckCircle size={16} className="text-blue-500 shrink-0 mt-0.5" />
                    {req}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          {/* Benefits */}
          {benefitLines.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 rounded-2xl p-6 mb-5">
              <h2 className="text-lg font-black text-gray-800 mb-4 flex items-center gap-2">🎁 Quyền lợi cộng tác viên</h2>
              <ul className="space-y-2.5">
                {benefitLines.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          {/* Contact */}
          {contactLines.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-5">
              <h2 className="text-lg font-black text-gray-800 mb-3 flex items-center gap-2">📞 Thông tin liên hệ</h2>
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
              <Flag size={14} /> Báo cáo tin tuyển dụng này
            </button>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-20">
            {/* Success Banner */}
            {showSuccess && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="bg-green-500 text-white rounded-2xl p-5 mb-4 text-center shadow-lg"
              >
                <CheckCircle size={32} className="mx-auto mb-2" />
                <p className="font-black text-lg">Ứng tuyển thành công! 🎉</p>
                <p className="text-green-100 text-sm mt-1">+{job.pointsReward} điểm đoàn đã được cộng vào tài khoản của bạn</p>
              </motion.div>
            )}

            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 mb-4">
              <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 mb-5 text-center">
                <Star size={24} className="text-amber-500 mx-auto mb-1" />
                <p className="text-xs text-amber-600 font-semibold">Điểm đoàn nhận được</p>
                <p className="text-3xl font-black text-amber-700">+{job.pointsReward}</p>
                <p className="text-xs text-amber-500">điểm khi ứng tuyển</p>
              </div>

              <div className="space-y-2.5 mb-5 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Briefcase size={14} className="text-indigo-500 shrink-0" />
                  <span>{job.type}</span>
                </div>
                <div className="flex items-start gap-2 text-gray-600">
                  <MapPin size={14} className="text-red-500 shrink-0 mt-0.5" />
                  <span className="line-clamp-2">{job.location}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar size={14} className={`shrink-0 ${isExpired ? 'text-red-500' : 'text-orange-500'}`} />
                  <span className={isExpired ? 'text-red-500 font-semibold' : ''}>Hạn: {new Date(job.deadline).toLocaleDateString('vi-VN')}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  if (!currentUser) { setAuthModal({ open: true, tab: 'login' }); return; }
                  if (applied) return;
                  setApplyOpen(true);
                }}
                disabled={applied || isExpired}
                className={`w-full py-3.5 rounded-xl font-bold text-base transition-all ${
                  applied
                    ? 'bg-green-50 text-green-600 border-2 border-green-200'
                    : isExpired
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-200 hover:shadow-xl'
                }`}
              >
                {applied ? '✓ Đã ứng tuyển' : isExpired ? 'Đã hết hạn ứng tuyển' : 'Ứng tuyển ngay'}
              </button>

              {!currentUser && (
                <p className="text-center text-xs text-gray-400 mt-2">
                  <button onClick={() => setAuthModal({ open: true, tab: 'login' })} className="text-blue-600 hover:underline">Đăng nhập</button> để ứng tuyển và nhận điểm đoàn
                </p>
              )}
            </div>

            {/* Target */}
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4">
              <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-2">Đối tượng phù hợp</p>
              <p className="text-sm text-gray-700">{job.targetAudience}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Jobs */}
      {relatedJobs.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-black text-gray-800 mb-5">Cơ hội CTV khác</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedJobs.map(j => (
              <Link key={j.id} to={`/jobs/${j.id}`} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group border border-gray-100 flex gap-4 p-4">
                <img src={j.img} alt={j.company} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-gray-800 text-sm line-clamp-2 group-hover:text-blue-600 transition-colors">{j.name}</p>
                  <p className="text-xs text-blue-600 mt-1">{j.company}</p>
                  <span className="inline-flex items-center gap-1 text-xs text-amber-600 font-semibold mt-1"><Star size={10} />+{j.pointsReward}đ</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Apply Modal */}
      {applyOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setApplyOpen(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6">
            <button onClick={() => setApplyOpen(false)} className="absolute top-4 right-4 p-1.5 hover:bg-gray-100 rounded-lg"><X size={18} /></button>
            <h3 className="text-xl font-black text-gray-800 mb-1">Ứng tuyển cộng tác viên</h3>
            <p className="text-blue-600 font-semibold text-sm mb-1">{job.name}</p>
            <p className="text-gray-500 text-sm mb-4">{job.company}</p>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Thư giới thiệu bản thân <span className="text-gray-400 font-normal">(không bắt buộc)</span></label>
            <textarea
              value={coverLetter}
              onChange={e => setCoverLetter(e.target.value)}
              placeholder="Giới thiệu ngắn gọn về bản thân, lý do muốn tham gia làm CTV cho chương trình này và những đóng góp bạn có thể mang lại..."
              rows={6}
              className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-500 resize-none mb-4"
            />
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 mb-4 flex items-center gap-2.5 text-sm text-amber-700">
              <Star size={16} className="text-amber-500 shrink-0" />
              Bạn sẽ nhận được <strong>+{job.pointsReward} điểm đoàn</strong> ngay khi ứng tuyển thành công!
            </div>
            <div className="flex gap-3">
              <button onClick={() => setApplyOpen(false)} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50">Hủy</button>
              <button onClick={handleApply} className="flex-1 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl text-sm font-bold">Gửi đơn ứng tuyển</button>
            </div>
          </div>
        </div>
      )}

      {/* Report Modal */}
      {reportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setReportOpen(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Báo cáo tin tuyển dụng</h3>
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
