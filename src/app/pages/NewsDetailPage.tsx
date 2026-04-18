import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { Calendar, User, ArrowLeft, Flag, Share2, Tag, X } from 'lucide-react';
import { useApp, NewsItem } from '../store/AppContext';
import { toast } from 'sonner';
import { motion } from 'motion/react';

const tagColors: Record<string, string> = {
  'Điểm Đoàn': 'bg-red-100 text-red-700',
  'Sự kiện': 'bg-blue-100 text-blue-700',
  'Việc làm': 'bg-green-100 text-green-700',
  'Kỹ năng': 'bg-purple-100 text-purple-700',
  'Học thuật': 'bg-indigo-100 text-indigo-700',
  'Khác': 'bg-gray-100 text-gray-700',
};

export default function NewsDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { news, currentUser, addReport, setAuthModal } = useApp();
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState('');

  const article = news.find(n => n.id === id);

  if (!article) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 text-lg mb-4">Không tìm thấy bài viết</p>
          <Link to="/news" className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-semibold">Quay lại tin tức</Link>
        </div>
      </div>
    );
  }

  const relatedNews = news.filter(n => n.id !== article.id && n.tag === article.tag).slice(0, 3);
  const otherNews = news.filter(n => n.id !== article.id).slice(0, 4);

  const handleReport = async () => {
    if (!currentUser) { setAuthModal({ open: true, tab: 'login' }); return; }
    if (!reportReason.trim()) { toast.error('Vui lòng nhập lý do!'); return; }
    await addReport({ targetType: 'news', targetId: article.id, targetName: article.title, reason: reportReason });
    toast.success('Đã gửi báo cáo!');
    setReportOpen(false);
    setReportReason('');
  };

  const paragraphs = article.content.split('\n').filter(Boolean);

  // Parse content with sections (lines starting with capital emoji or numbers are headers)
  const renderContent = (text: string) => {
    return text.split('\n').filter(Boolean).map((line, i) => {
      // Detect if line looks like a header/section title
      const isHeader = /^[🎯📅📊🏆🚀🎁💼⭐📋🌱⚡📌📞🎂🎉✅]/u.test(line) || /^\d\.\s+[A-ZĐÀÁẢÃẠĂẰẮẲẴẶÂẦẤẨẪẬ]/u.test(line);
      const isBullet = /^[•\-\*]\s/.test(line);

      if (isHeader) {
        return (
          <h3 key={i} className="text-base font-bold text-gray-800 mt-5 mb-2">
            {line}
          </h3>
        );
      }
      if (isBullet) {
        return (
          <li key={i} className="text-gray-600 leading-relaxed ml-4 list-disc">
            {line.replace(/^[•\-\*]\s/, '')}
          </li>
        );
      }
      return (
        <p key={i} className="text-gray-600 leading-relaxed mb-3">
          {line}
        </p>
      );
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 hover:text-blue-600 transition-colors">
          <ArrowLeft size={16} /> Quay lại
        </button>
        <span>/</span>
        <Link to="/news" className="hover:text-blue-600">Tin tức</Link>
        <span>/</span>
        <span className="text-gray-800 font-medium truncate max-w-xs">{article.title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Article */}
        <div className="lg:col-span-2">
          {/* Hero */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative rounded-2xl overflow-hidden mb-6">
            <img src={article.img} alt={article.title} className="w-full aspect-video object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            <div className="absolute top-4 left-4">
              <span className={`px-3 py-1.5 rounded-full text-sm font-bold ${tagColors[article.tag] || tagColors['Khác']}`}>
                {article.tag}
              </span>
            </div>
          </motion.div>

          {/* Article Content */}
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <h1 className="text-2xl md:text-3xl font-black text-gray-800 leading-tight mb-4">{article.title}</h1>

            {/* Meta */}
            <div className="flex items-center justify-between gap-4 mb-6 pb-6 border-b border-gray-100">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold">
                    {article.author.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-700">{article.author}</p>
                    <div className="flex items-center gap-1 text-xs text-gray-400">
                      <Calendar size={11} />
                      {new Date(article.createdAt).toLocaleDateString('vi-VN', { day: '2-digit', month: 'long', year: 'numeric' })}
                    </div>
                  </div>
                </div>
              </div>
              <button
                onClick={() => { navigator.clipboard.writeText(window.location.href); toast.success('Đã copy link bài viết!'); }}
                className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-blue-600 transition-colors"
              >
                <Share2 size={14} /> Chia sẻ
              </button>
            </div>

            {/* Content */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-5">
              <div className="prose max-w-none">
                {renderContent(article.content)}
              </div>
            </div>

            {/* Tags */}
            <div className="flex items-center gap-2 mb-6">
              <Tag size={14} className="text-gray-400" />
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${tagColors[article.tag] || tagColors['Khác']}`}>{article.tag}</span>
            </div>

            {/* Report */}
            <div className="flex justify-end">
              <button onClick={() => setReportOpen(true)} className="flex items-center gap-2 text-sm text-gray-400 hover:text-red-500 transition-colors">
                <Flag size={14} /> Báo cáo bài viết này
              </button>
            </div>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          {/* Author Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-5">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Tác giả</p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-lg font-black">
                {article.author.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-gray-800">{article.author}</p>
                <p className="text-xs text-gray-500">Tevents NEU</p>
              </div>
            </div>
          </div>

          {/* Related News (same tag) */}
          {relatedNews.length > 0 && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-5">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Bài viết cùng chủ đề</p>
              <div className="space-y-4">
                {relatedNews.map(item => (
                  <Link key={item.id} to={`/news/${item.id}`} className="flex gap-3 group">
                    <img src={item.img} alt={item.title} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-700 line-clamp-2 group-hover:text-blue-600 transition-colors leading-snug">{item.title}</p>
                      <p className="text-xs text-gray-400 mt-1">{new Date(item.createdAt).toLocaleDateString('vi-VN')}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* More News */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Bài viết khác</p>
            <div className="space-y-3">
              {otherNews.map(item => (
                <Link key={item.id} to={`/news/${item.id}`} className="flex gap-3 group">
                  <img src={item.img} alt={item.title} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-700 line-clamp-2 group-hover:text-blue-600 transition-colors leading-snug">{item.title}</p>
                    <span className={`inline-block mt-1 text-xs px-2 py-0.5 rounded-full font-medium ${tagColors[item.tag] || tagColors['Khác']}`}>{item.tag}</span>
                  </div>
                </Link>
              ))}
            </div>
            <Link to="/news" className="block text-center text-sm text-blue-600 hover:text-blue-700 font-semibold mt-4 pt-4 border-t border-gray-100">
              Xem tất cả tin tức →
            </Link>
          </div>
        </div>
      </div>

      {/* Report Modal */}
      {reportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setReportOpen(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Báo cáo bài viết</h3>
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
