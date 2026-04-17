import React, { useState } from 'react';
import { Trophy, Star, Crown, Medal, Search, TrendingUp } from 'lucide-react';
import { useApp } from '../store/AppContext';
import { motion } from 'motion/react';

export default function LeaderboardPage() {
  const { getLeaderboard, getUserLevel, currentUser, registrations, jobApplications, events, jobs } = useApp();
  const [search, setSearch] = useState('');
  const leaderboard = getLeaderboard();

  const filtered = leaderboard.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.school.toLowerCase().includes(search.toLowerCase())
  );

  const top3 = filtered.slice(0, 3);
  const rest = filtered.slice(3);

  const podiumOrder = top3.length >= 3 ? [top3[1], top3[0], top3[2]] : top3;
  const podiumHeights = ['h-24', 'h-32', 'h-20'];
  const podiumColors = ['bg-gray-300', 'bg-amber-400', 'bg-amber-600'];
  const podiumLabels = ['2', '1', '3'];

  const getUserStats = (userId: string) => {
    const eventsCount = registrations.filter(r => r.userId === userId).length;
    const jobsCount = jobApplications.filter(ja => ja.userId === userId).length;
    return { eventsCount, jobsCount };
  };

  const topStats = [
    { label: 'Tổng đoàn viên', value: leaderboard.length, icon: '👥', color: 'bg-blue-50 text-blue-700' },
    { label: 'Điểm cao nhất', value: leaderboard[0]?.points || 0, icon: '🏆', color: 'bg-amber-50 text-amber-700' },
    { label: 'Tổng điểm đoàn', value: leaderboard.reduce((s, u) => s + u.points, 0), icon: '⭐', color: 'bg-indigo-50 text-indigo-700' },
    { label: 'TB điểm/người', value: leaderboard.length ? Math.round(leaderboard.reduce((s, u) => s + u.points, 0) / leaderboard.length) : 0, icon: '📊', color: 'bg-green-50 text-green-700' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl shadow-lg mb-4">
          <Trophy size={32} className="text-white" />
        </div>
        <h1 className="text-3xl font-black text-gray-800 mb-2">🏆 Bảng Xếp hạng Điểm Đoàn</h1>
        <p className="text-gray-500">Top đoàn viên tích cực nhất trên Tevents</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {topStats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`${s.color} rounded-2xl p-4 text-center`}
          >
            <span className="text-2xl">{s.icon}</span>
            <p className="text-2xl font-black mt-1">{s.value.toLocaleString()}</p>
            <p className="text-xs font-medium opacity-80 mt-0.5">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Podium */}
      {top3.length === 3 && (
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 mb-10 overflow-hidden relative">
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-white/20 rounded-full"
                style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
              />
            ))}
          </div>
          <h2 className="text-center text-white font-black text-xl mb-8">🌟 Top 3 Đoàn viên Xuất sắc</h2>
          <div className="flex items-end justify-center gap-6">
            {podiumOrder.map((user, i) => {
              if (!user) return null;
              const level = getUserLevel(user.points);
              const isFirst = podiumLabels[i] === '1';
              return (
                <motion.div
                  key={user.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                  className="flex flex-col items-center"
                >
                  {isFirst && <Crown size={28} className="text-amber-300 mb-2" />}
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-br from-white/30 to-white/10 border-4 ${isFirst ? 'border-amber-300' : 'border-white/30'} flex items-center justify-center text-white text-xl font-black mb-2 shadow-lg`}>
                    {user.name.charAt(0)}
                  </div>
                  <p className="text-white font-bold text-sm text-center max-w-24 truncate">{user.name}</p>
                  <p className="text-blue-200 text-xs text-center truncate max-w-24">{user.school.split(' ').slice(-2).join(' ')}</p>
                  <div className="flex items-center gap-1 mt-1 bg-white/20 px-3 py-1 rounded-full">
                    <Star size={11} className="text-amber-300" />
                    <span className="text-white text-xs font-bold">{user.points}</span>
                  </div>
                  <div className={`${podiumColors[i]} w-20 ${podiumHeights[i]} rounded-t-xl mt-3 flex items-start justify-center pt-2`}>
                    <span className="font-black text-white text-xl">{podiumLabels[i]}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* Search */}
      <div className="relative mb-6">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Tìm kiếm theo tên hoặc trường..."
          className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white"
        />
      </div>

      {/* Full Leaderboard */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="grid grid-cols-12 bg-gray-50 border-b border-gray-100 px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">
          <div className="col-span-1">#</div>
          <div className="col-span-5">Đoàn viên</div>
          <div className="col-span-2 hidden sm:block text-center">Sự kiện</div>
          <div className="col-span-2 hidden sm:block text-center">Việc làm</div>
          <div className="col-span-2 text-right">Điểm</div>
        </div>
        {filtered.map((user, i) => {
          const level = getUserLevel(user.points);
          const stats = getUserStats(user.id);
          const isCurrentUser = currentUser?.id === user.id;
          const medals = ['🥇', '🥈', '🥉'];

          return (
            <motion.div
              key={user.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: Math.min(i * 0.03, 0.3) }}
              className={`grid grid-cols-12 px-4 py-3.5 border-b border-gray-50 last:border-0 items-center transition-colors ${
                isCurrentUser ? 'bg-blue-50/70' : i % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'
              } hover:bg-blue-50/30`}
            >
              <div className="col-span-1 font-bold text-sm">
                {i < 3 ? <span className="text-lg">{medals[i]}</span> : <span className="text-gray-500">#{i + 1}</span>}
              </div>
              <div className="col-span-5 flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold shrink-0 ${isCurrentUser ? 'ring-2 ring-blue-400' : ''}`}>
                  {user.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className={`text-sm font-semibold text-gray-800 truncate ${isCurrentUser ? 'text-blue-700' : ''}`}>{user.name}</p>
                    {isCurrentUser && <span className="text-xs bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded-full font-semibold shrink-0">Bạn</span>}
                  </div>
                  <p className="text-xs text-gray-400 truncate">{user.school}</p>
                  <span className={`inline-flex items-center gap-1 text-xs px-1.5 py-0.5 rounded-full ${level.color} ${level.textColor} font-medium`}>
                    {level.badge} {level.levelName}
                  </span>
                </div>
              </div>
              <div className="col-span-2 hidden sm:flex justify-center">
                <span className="bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">{stats.eventsCount}</span>
              </div>
              <div className="col-span-2 hidden sm:flex justify-center">
                <span className="bg-green-50 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">{stats.jobsCount}</span>
              </div>
              <div className="col-span-2 text-right">
                <div className="flex items-center justify-end gap-1">
                  <Star size={12} className="text-amber-500" />
                  <span className={`font-black text-sm ${i === 0 ? 'text-amber-600' : 'text-gray-700'}`}>{user.points}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <Trophy size={40} className="mx-auto mb-3 opacity-30" />
            <p>Không tìm thấy kết quả</p>
          </div>
        )}
      </div>

      {/* Levels Guide */}
      <div className="mt-10">
        <h2 className="text-xl font-black text-gray-800 mb-4">📊 Hệ thống cấp bậc</h2>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {[
            { badge: '🌱', name: 'Đoàn viên', range: '0 - 49', color: 'from-green-50 to-green-100', border: 'border-green-200' },
            { badge: '⭐', name: 'Đoàn viên Tích cực', range: '50 - 149', color: 'from-blue-50 to-blue-100', border: 'border-blue-200' },
            { badge: '🏅', name: 'Đoàn viên Xuất sắc', range: '150 - 299', color: 'from-purple-50 to-purple-100', border: 'border-purple-200' },
            { badge: '🥇', name: 'Bí thư Chi đoàn', range: '300 - 499', color: 'from-orange-50 to-orange-100', border: 'border-orange-200' },
            { badge: '🏆', name: 'Cán bộ Đoàn', range: '500+', color: 'from-red-50 to-red-100', border: 'border-red-200' },
          ].map(lvl => (
            <div key={lvl.name} className={`bg-gradient-to-br ${lvl.color} border ${lvl.border} rounded-2xl p-4 text-center`}>
              <span className="text-3xl">{lvl.badge}</span>
              <p className="text-sm font-bold text-gray-700 mt-2 leading-snug">{lvl.name}</p>
              <p className="text-xs text-gray-500 mt-1">{lvl.range} điểm</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
