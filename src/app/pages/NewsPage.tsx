import React, { useState } from 'react';
import { Search, Calendar, User, Flag, Newspaper } from 'lucide-react';
import { useApp, NewsItem } from '../store/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { Link, useNavigate } from 'react-router';

const NEWS_FILTERS = ['Tin hot', 'Moi nhat'];

const tagColors: Record<string, string> = {
  'Diem Doan': 'bg-red-100 text-red-700',
  'Su kien': 'bg-blue-100 text-blue-700',
  'Viec lam': 'bg-green-100 text-green-700',
  'Ky nang': 'bg-purple-100 text-purple-700',
  'Hoc thuat': 'bg-indigo-100 text-indigo-700',
  'Khac': 'bg-gray-100 text-gray-700',
};

function getHotScore(item: NewsItem) {
  const ageInDays = Math.floor((Date.now() - new Date(item.createdAt).getTime()) / (1000 * 60 * 60 * 24));
  const recentBoost = Math.max(0, 365 - ageInDays);
  const keywordBoost = /(hot|noi bat|cap nhat|mo rong|lich|huong dan)/i.test(`${item.title} ${item.content}`) ? 40 : 0;
  return recentBoost + keywordBoost;
}

export default function NewsPage() {
  const { news, currentUser, addReport, setAuthModal } = useApp();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('Tin hot');
  const [reportModal, setReportModal] = useState<{ open: boolean; news: NewsItem | null }>({ open: false, news: null });
  const [reportReason, setReportReason] = useState('');

  const filtered = [...news]
    .filter((item) => item.title.toLowerCase().includes(search.toLowerCase()) || item.author.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const dateDiff = new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (selectedFilter === 'Moi nhat') {
        return dateDiff;
      }
      return getHotScore(b) - getHotScore(a) || dateDiff;
    });

  const featured = filtered[0];
  const rest = filtered.slice(1);

  const handleReport = async () => {
    if (!currentUser) {
      setAuthModal({ open: true, tab: 'login' });
      return;
    }
    if (!reportReason.trim()) {
      toast.error('Vui long nhap ly do!');
      return;
    }
    await addReport({ targetType: 'news', targetId: reportModal.news!.id, targetName: reportModal.news!.title, reason: reportReason });
    toast.success('Da gui bao cao!');
    setReportModal({ open: false, news: null });
    setReportReason('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-gray-800 mb-2">Tin tuc</h1>
        <p className="text-gray-500">Cap nhat thong tin moi nhat ve hoat dong doan hoi va sinh vien NEU</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tim kiem tin tuc..."
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {NEWS_FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                selectedFilter === filter ? 'bg-blue-600 text-white shadow-sm' : 'bg-white border border-gray-200 text-gray-600 hover:border-blue-300'
              }`}
            >
              {filter === 'Tin hot' ? 'Tin hot' : 'Cap nhat theo thoi gian'}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <Newspaper size={48} className="mx-auto mb-4 opacity-30" />
          <p className="text-lg font-semibold">Khong tim thay tin tuc</p>
        </div>
      ) : (
        <>
          {featured && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group border border-gray-100 mb-8 cursor-pointer max-w-5xl"
              onClick={() => navigate(`/news/${featured.id}`)}
            >
              <div className="md:flex">
                <div className="relative md:w-[42%] h-52 md:h-64 overflow-hidden">
                  <img src={featured.img} alt={featured.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/50 to-transparent" />
                  <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold ${tagColors[featured.tag] || tagColors.Khac}`}>
                    {featured.tag}
                  </span>
                </div>
                <div className="p-5 md:w-[58%] flex flex-col justify-center">
                  <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2">Bai noi bat</span>
                  <h2 className="text-xl md:text-2xl font-black text-gray-800 leading-snug mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {featured.title}
                  </h2>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">{featured.content.split('\n')[0]}</p>
                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <span className="flex items-center gap-1.5">
                      <User size={12} />
                      {featured.author}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar size={12} />
                      {new Date(featured.createdAt).toLocaleDateString('vi-VN')}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {rest.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group border border-gray-100"
                >
                  <div className="relative h-44 overflow-hidden cursor-pointer" onClick={() => navigate(`/news/${item.id}`)}>
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold ${tagColors[item.tag] || tagColors.Khac}`}>
                      {item.tag}
                    </span>
                  </div>
                  <div className="p-4">
                    <Link to={`/news/${item.id}`}>
                      <h3 className="font-bold text-gray-800 text-sm leading-snug mb-2 line-clamp-2 hover:text-blue-600 transition-colors">{item.title}</h3>
                    </Link>
                    <p className="text-xs text-gray-500 line-clamp-2 mb-3">{item.content.split('\n')[0]}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-xs text-gray-400">
                        <span className="flex items-center gap-1">
                          <User size={11} />
                          {item.author.split(' ').slice(-2).join(' ')}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar size={11} />
                          {new Date(item.createdAt).toLocaleDateString('vi-VN')}
                        </span>
                      </div>
                      <button onClick={() => setReportModal({ open: true, news: item })} className="p-1 text-gray-300 hover:text-red-500 transition-colors" title="Bao cao">
                        <Flag size={13} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </>
      )}

      {reportModal.open && reportModal.news && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setReportModal({ open: false, news: null })} />
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-2">Bao cao tin tuc</h3>
            <p className="text-sm text-gray-500 mb-4 line-clamp-1">
              Bai viet: <strong>{reportModal.news.title}</strong>
            </p>
            <textarea
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              placeholder="Ly do bao cao..."
              rows={4}
              className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-500 resize-none"
            />
            <div className="flex gap-3 mt-4">
              <button onClick={() => setReportModal({ open: false, news: null })} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-600">
                Huy
              </button>
              <button onClick={handleReport} className="flex-1 py-2.5 bg-red-600 text-white rounded-xl text-sm font-semibold">
                Gui bao cao
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
