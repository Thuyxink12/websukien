import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Calendar, Briefcase, Star, Trophy, ArrowRight, Users, MapPin, Clock, Zap, ChevronRight, Flame } from 'lucide-react';
import { useApp } from '../store/AppContext';
import { motion } from 'motion/react';
import { toast } from 'sonner';

export default function HomePage() {
  const { events, jobs, news, currentUser, registerEvent, isEventRegistered, applyJob, isJobApplied, getLeaderboard, getUserLevel, setAuthModal } = useApp();
  const navigate = useNavigate();
  const leaderboard = getLeaderboard().slice(0, 5);
  const featuredEvents = events.slice(0, 3);
  const featuredJobs = jobs.slice(0, 3);
  const latestNews = news.slice(0, 3);

  const stats = [
    { label: 'Sự kiện', value: events.length + '+', icon: Calendar, color: 'from-blue-500 to-blue-600' },
    { label: 'Việc làm', value: jobs.length + '+', icon: Briefcase, color: 'from-indigo-500 to-indigo-600' },
    { label: 'Sinh viên', value: '100', icon: Users, color: 'from-violet-500 to-violet-600' },
    { label: 'Điểm đoàn', value: '50+', icon: Star, color: 'from-amber-500 to-amber-600' },
  ];

  const handleRegister = async (eventId: string) => {
    if (!currentUser) { setAuthModal({ open: true, tab: 'login' }); return; }
    const res = await registerEvent(eventId);
    res.success ? toast.success(res.message) : toast.error(res.message);
  };

  const handleApply = async (jobId: string) => {
    if (!currentUser) { setAuthModal({ open: true, tab: 'login' }); return; }
    const res = await applyJob(jobId);
    res.success ? toast.success(res.message) : toast.error(res.message);
  };

  const categoryColors: Record<string, string> = {
    'Học thuật': 'bg-blue-100 text-blue-700',
    'Thể thao': 'bg-green-100 text-green-700',
    'Văn nghệ': 'bg-pink-100 text-pink-700',
    'Tình nguyện': 'bg-orange-100 text-orange-700',
    'Khác': 'bg-gray-100 text-gray-700',
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[580px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://cdn-media.sforum.vn/storage/app/media/ngocmy/truong-dai-hoc-kinh-te-quoc-dan-neu/truong-dai-hoc-kinh-te-quoc-dan-neu-6.jpg"
            alt="Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-indigo-900/80 to-blue-900/60" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-white text-sm mb-6">
              <Flame size={14} className="text-amber-400" />
              <span>Nền tảng #1 cho sinh viên Việt Nam</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
              Kết nối <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-400">sự kiện</span>
              <br />& <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">việc làm</span>
              <br />cho sinh viên
            </h1>
            <p className="text-lg text-blue-100 max-w-xl mb-8">
              Tham gia hàng ngàn sự kiện, khám phá cơ hội việc làm và tích lũy điểm đoàn. Phát triển bản thân cùng cộng đồng sinh viên Việt Nam!
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/events" className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-amber-600 hover:to-orange-600 transition-all shadow-lg shadow-amber-500/30">
                <Calendar size={18} /> Khám phá Sự kiện
              </Link>
              <Link to="/jobs" className="flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white border border-white/30 px-6 py-3 rounded-xl font-semibold hover:bg-white/20 transition-all">
                <Briefcase size={18} /> Tìm Việc làm
              </Link>
            </div>
          </motion.div>
        </div>
        {/* Floating stats */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-50 to-transparent h-16" />
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10 mb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all p-5 border border-gray-100"
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}>
                <stat.icon size={18} className="text-white" />
              </div>
              <p className="text-2xl font-black text-gray-800">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Events */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-black text-gray-800">🎉 Sự kiện Nổi bật</h2>
            <p className="text-sm text-gray-500 mt-1">Đăng ký tham gia để nhận điểm đoàn</p>
          </div>
          <Link to="/events" className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-semibold">
            Xem tất cả <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredEvents.map((event, i) => {
            const registered = isEventRegistered(event.id);
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group border border-gray-100"
              >
                <div className="relative overflow-hidden h-44">
                  <img src={event.img} alt={event.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold ${categoryColors[event.category] || categoryColors['Khác']}`}>
                    {event.category}
                  </span>
                  <div className="absolute bottom-3 right-3 bg-amber-500 text-white px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <Star size={10} /> +{event.pointsReward} điểm
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-800 mb-2 line-clamp-2 leading-snug">{event.name}</h3>
                  <div className="space-y-1.5 mb-4">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Calendar size={12} className="text-blue-500" />
                      {new Date(event.datetime).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <MapPin size={12} className="text-red-500" />
                      <span className="truncate">{event.address}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Users size={12} className="text-green-500" />
                      {event.registeredCount}/{event.maxAttendees} người
                    </div>
                  </div>
                  <button
                    onClick={() => handleRegister(event.id)}
                    disabled={registered}
                    className={`w-full py-2 rounded-xl text-sm font-semibold transition-all ${registered
                      ? 'bg-green-50 text-green-600 border border-green-200 cursor-default'
                      : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-sm hover:shadow-md'
                      }`}
                  >
                    {registered ? '✓ Đã đăng ký' : 'Đăng ký ngay'}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Jobs + Leaderboard side by side */}
      <section className="bg-gradient-to-br from-gray-50 to-blue-50/30 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Jobs */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-black text-gray-800">💼 Việc làm Mới nhất</h2>
                  <p className="text-sm text-gray-500 mt-1">Ứng tuyển để nhận điểm đoàn</p>
                </div>
                <Link to="/jobs" className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-semibold">
                  Xem tất cả <ArrowRight size={15} />
                </Link>
              </div>
              <div className="space-y-4">
                {featuredJobs.map((job, i) => {
                  const applied = isJobApplied(job.id);
                  const typeColors: Record<string, string> = {
                    'Thực tập': 'bg-blue-100 text-blue-700',
                    'Part-time': 'bg-purple-100 text-purple-700',
                    'Fulltime': 'bg-green-100 text-green-700',
                    'Freelance': 'bg-orange-100 text-orange-700',
                  };
                  return (
                    <motion.div
                      key={job.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-all flex gap-4 items-start border border-gray-100"
                    >
                      <img src={job.img} alt={job.company} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h3 className="font-bold text-gray-800 text-sm leading-snug line-clamp-2">{job.name}</h3>
                          <span className={`shrink-0 px-2 py-0.5 rounded-full text-xs font-semibold ${typeColors[job.type] || 'bg-gray-100 text-gray-700'}`}>
                            {job.type}
                          </span>
                        </div>
                        <p className="text-sm text-blue-600 font-medium">{job.company}</p>
                        <div className="flex items-center gap-4 text-xs text-gray-500 mt-1.5">
                          <span className="flex items-center gap-1"><MapPin size={11} />{job.location}</span>
                          <span className="font-medium text-green-600">{job.salary}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleApply(job.id)}
                        disabled={applied}
                        className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${applied ? 'bg-green-50 text-green-600 border border-green-200' : 'bg-blue-600 text-white hover:bg-blue-700'
                          }`}
                      >
                        {applied ? '✓ Đã ứng tuyển' : 'Ứng tuyển'}
                      </button>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Leaderboard */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-black text-gray-800">🏆 Bảng Xếp hạng</h2>
                  <p className="text-sm text-gray-500 mt-1">Top điểm đoàn</p>
                </div>
                <Link to="/leaderboard" className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-semibold">
                  Xem tất cả <ArrowRight size={15} />
                </Link>
              </div>
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {leaderboard.map((user, i) => {
                  const level = getUserLevel(user.points);
                  const medals = ['🥇', '🥈', '🥉'];
                  return (
                    <div key={user.id} className={`flex items-center gap-3 p-4 ${i < leaderboard.length - 1 ? 'border-b border-gray-50' : ''} ${i === 0 ? 'bg-amber-50/50' : ''}`}>
                      <span className="text-xl w-8 text-center">{medals[i] || `#${i + 1}`}</span>
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
                        {user.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-800 truncate">{user.name}</p>
                        <p className="text-xs text-gray-500 truncate">{user.school}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-amber-600">{user.points}</p>
                        <p className="text-xs text-gray-400">điểm</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-black text-gray-800">📰 Tin tức Mới nhất</h2>
            <p className="text-sm text-gray-500 mt-1">Cập nhật thông tin mới nhất</p>
          </div>
          <Link to="/news" className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-semibold">
            Xem tất cả <ArrowRight size={15} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestNews.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group border border-gray-100 cursor-pointer"
              onClick={() => navigate(`/news/${item.id}`)}
            >
              <div className="relative h-40 overflow-hidden">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-semibold px-2.5 py-1 rounded-full">{item.tag}</span>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-800 text-sm leading-snug mb-2 line-clamp-2">{item.title}</h3>
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span>{item.author}</span>
                  <span>{new Date(item.createdAt).toLocaleDateString('vi-VN')}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-white mb-4">Sẵn sàng bắt đầu hành trình? 🚀</h2>
          <p className="text-blue-100 mb-8 text-lg">Đăng ký ngay để tham gia sự kiện, ứng tuyển việc làm và leo lên bảng xếp hạng!</p>
          {!currentUser ? (
            <button
              onClick={() => setAuthModal({ open: true, tab: 'register' })}
              className="bg-white text-blue-700 font-bold px-8 py-3.5 rounded-xl hover:bg-blue-50 transition-colors shadow-lg text-lg"
            >
              Đăng ký miễn phí →
            </button>
          ) : (
            <Link to="/events" className="bg-white text-blue-700 font-bold px-8 py-3.5 rounded-xl hover:bg-blue-50 transition-colors shadow-lg text-lg inline-block">
              Khám phá Sự kiện →
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
