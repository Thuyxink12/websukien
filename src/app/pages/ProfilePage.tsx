import React, { useState, useEffect } from 'react';
import { User, Mail, School, BookOpen, Star, Calendar, Briefcase, Edit3, Save, X, Shield, Trophy, TrendingUp } from 'lucide-react';
import { useApp } from '../store/AppContext';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { motion } from 'motion/react';

export default function ProfilePage() {
  const { currentUser, updateUser, getUserLevel, registrations, jobApplications, events, jobs } = useApp();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: currentUser?.name || '', school: currentUser?.school || '', major: currentUser?.major || '' });

  // Admin không có trang cá nhân — redirect về admin panel
  useEffect(() => {
    if (currentUser?.role === 'admin') {
      navigate('/admin');
    }
  }, [currentUser, navigate]);

  if (currentUser?.role === 'admin') return null;

  if (!currentUser) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <User size={56} className="text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-600 mb-2">Chưa đăng nhập</h2>
          <p className="text-gray-400 text-sm mb-4">Vui lòng đăng nhập để xem trang cá nhân</p>
          <button onClick={() => navigate('/')} className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-semibold">Về trang chủ</button>
        </div>
      </div>
    );
  }

  const level = getUserLevel(currentUser.points);
  const nextLevel = (() => {
    const levels = [0, 50, 150, 300, 500];
    const next = levels.find(l => l > currentUser.points);
    return next || null;
  })();
  const progressPct = nextLevel ? Math.round((currentUser.points / nextLevel) * 100) : 100;

  const myRegistrations = registrations.filter(r => r.userId === currentUser.id);
  const myApplications = jobApplications.filter(ja => ja.userId === currentUser.id);
  const myEvents = myRegistrations.map(r => ({ ...r, event: events.find(e => e.id === r.eventId) })).filter(r => r.event);
  const myJobs = myApplications.map(ja => ({ ...ja, job: jobs.find(j => j.id === ja.jobId) })).filter(ja => ja.job);

  const handleSave = async () => {
    if (!form.name.trim()) { toast.error('Tên không được để trống!'); return; }
    await updateUser(currentUser.id, form);
    toast.success('Cập nhật thông tin thành công!');
    setEditing(false);
  };

  const totalPoints = myRegistrations.reduce((s, r) => s + r.pointsEarned, 0) + myApplications.reduce((s, a) => s + a.pointsEarned, 0);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
          >
            {/* Cover */}
            <div className="h-24 bg-gradient-to-r from-blue-600 to-indigo-700" />
            <div className="px-6 pb-6">
              <div className="flex items-end justify-between -mt-10 mb-4">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-3xl font-black border-4 border-white shadow-lg">
                  {currentUser.name.charAt(0)}
                </div>
                {currentUser.role === 'admin' && (
                  <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <Shield size={11} /> Admin
                  </span>
                )}
              </div>

              {editing ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                    placeholder="Họ tên"
                  />
                  <input
                    type="text"
                    value={form.school}
                    onChange={e => setForm({ ...form, school: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                    placeholder="Trường học"
                  />
                  <input
                    type="text"
                    value={form.major}
                    onChange={e => setForm({ ...form, major: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                    placeholder="Ngành học"
                  />
                  <div className="flex gap-2">
                    <button onClick={handleSave} className="flex-1 flex items-center justify-center gap-1.5 bg-blue-600 text-white py-2 rounded-lg text-sm font-semibold">
                      <Save size={13} /> Lưu
                    </button>
                    <button onClick={() => setEditing(false)} className="flex-1 flex items-center justify-center gap-1.5 border border-gray-200 text-gray-600 py-2 rounded-lg text-sm">
                      <X size={13} /> Hủy
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="text-lg font-black text-gray-800">{currentUser.name}</h2>
                  <p className="text-sm text-gray-500">{currentUser.email}</p>
                  <div className="space-y-2 mt-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <School size={14} className="text-blue-500 shrink-0" />
                      <span className="truncate">{currentUser.school}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <BookOpen size={14} className="text-indigo-500 shrink-0" />
                      <span>{currentUser.major}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar size={14} className="text-gray-400 shrink-0" />
                      <span>Tham gia {new Date(currentUser.createdAt).toLocaleDateString('vi-VN')}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setEditing(true)}
                    className="mt-4 w-full flex items-center justify-center gap-2 border border-gray-200 text-gray-600 py-2 rounded-xl text-sm hover:bg-gray-50 transition-colors"
                  >
                    <Edit3 size={14} /> Chỉnh sửa
                  </button>
                </>
              )}
            </div>
          </motion.div>

          {/* Points Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-5 text-white"
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-blue-200 text-xs">Điểm đoàn của bạn</p>
                <p className="text-3xl font-black">{currentUser.points}</p>
              </div>
              <div className={`${level.color} ${level.textColor} px-3 py-1.5 rounded-xl text-sm font-bold flex items-center gap-1.5`}>
                <span>{level.badge}</span>
                <span>{level.levelName}</span>
              </div>
            </div>
            {nextLevel && (
              <>
                <div className="flex justify-between text-xs text-blue-200 mb-1.5">
                  <span>{currentUser.points} điểm</span>
                  <span>Mục tiêu: {nextLevel} điểm</span>
                </div>
                <div className="h-2 bg-white/20 rounded-full">
                  <div className="h-full bg-amber-400 rounded-full transition-all" style={{ width: `${progressPct}%` }} />
                </div>
                <p className="text-xs text-blue-200 mt-2">Còn {nextLevel - currentUser.points} điểm để lên cấp tiếp theo</p>
              </>
            )}
            {!nextLevel && <p className="text-xs text-amber-300 mt-2">🎉 Đã đạt cấp bậc cao nhất!</p>}
          </motion.div>
        </div>

        {/* Activity */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-3 gap-4"
          >
            {[
              { icon: Calendar, color: 'bg-blue-100 text-blue-700', value: myEvents.length, label: 'Sự kiện đã đăng ký' },
              { icon: Briefcase, color: 'bg-green-100 text-green-700', value: myJobs.length, label: 'Việc làm đã ứng tuyển' },
              { icon: Star, color: 'bg-amber-100 text-amber-700', value: totalPoints, label: 'Điểm đã tích lũy' },
            ].map(s => (
              <div key={s.label} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
                <div className={`w-10 h-10 ${s.color} rounded-xl flex items-center justify-center mx-auto mb-2`}>
                  <s.icon size={18} />
                </div>
                <p className="text-2xl font-black text-gray-800">{s.value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
              </div>
            ))}
          </motion.div>

          {/* Registered Events */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5"
          >
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Calendar size={16} className="text-blue-600" /> Sự kiện đã đăng ký ({myEvents.length})
            </h3>
            {myEvents.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-6">Chưa đăng ký sự kiện nào</p>
            ) : (
              <div className="space-y-3">
                {myEvents.map(r => (
                  <div key={r.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <img src={r.event!.img} alt={r.event!.name} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 truncate">{r.event!.name}</p>
                      <p className="text-xs text-gray-400">{new Date(r.datetime).toLocaleDateString('vi-VN')}</p>
                    </div>
                    <span className="bg-amber-50 text-amber-700 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shrink-0">
                      <Star size={10} />+{r.pointsEarned}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Job Applications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5"
          >
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Briefcase size={16} className="text-green-600" /> Việc làm đã ứng tuyển ({myJobs.length})
            </h3>
            {myJobs.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-6">Chưa ứng tuyển việc làm nào</p>
            ) : (
              <div className="space-y-3">
                {myJobs.map(ja => (
                  <div key={ja.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <img src={ja.job!.img} alt={ja.job!.name} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 truncate">{ja.job!.name}</p>
                      <p className="text-xs text-blue-600 truncate">{ja.job!.company}</p>
                      <p className="text-xs text-gray-400">{new Date(ja.datetime).toLocaleDateString('vi-VN')}</p>
                    </div>
                    <span className="bg-green-50 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shrink-0">
                      <Star size={10} />+{ja.pointsEarned}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
