import React, { useState } from 'react';
import { Shield, Plus, Edit3, Trash2, Flag, Check, X, Users, Calendar, Briefcase, Newspaper, AlertTriangle, Eye, ChevronDown } from 'lucide-react';
import { useApp, Event, Job, NewsItem, User, Report } from '../store/AppContext';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';

type Tab = 'events' | 'jobs' | 'news' | 'users' | 'reports';

export default function AdminPage() {
  const { currentUser, events, jobs, news, users, reports, addEvent, updateEvent, deleteEvent, addJob, updateJob, deleteJob, addNews, updateNews, deleteNews, updateUser, deleteUser, resolveReport, getUserLevel } = useApp();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('events');
  const [modal, setModal] = useState<{ type: string; data?: any } | null>(null);

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <Shield size={56} className="text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-600 mb-2">Không có quyền truy cập</h2>
          <p className="text-gray-400 text-sm mb-4">Trang này chỉ dành cho quản trị viên</p>
          <button onClick={() => navigate('/')} className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-semibold">Về trang chủ</button>
        </div>
      </div>
    );
  }

  const pendingReports = reports.filter(r => r.status === 'pending').length;

  const tabs: { key: Tab; label: string; icon: any; count?: number }[] = [
    { key: 'events', label: 'Sự kiện', icon: Calendar, count: events.length },
    { key: 'jobs', label: 'Việc làm', icon: Briefcase, count: jobs.length },
    { key: 'news', label: 'Tin tức', icon: Newspaper, count: news.length },
    { key: 'users', label: 'Người dùng', icon: Users, count: users.filter(u => u.role === 'user').length },
    { key: 'reports', label: 'Báo cáo', icon: Flag, count: pendingReports },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 bg-indigo-100 text-indigo-700 rounded-xl flex items-center justify-center">
              <Shield size={20} />
            </div>
            <h1 className="text-2xl font-black text-gray-800">Bảng điều khiển</h1>
          </div>
          <p className="text-gray-500 text-sm">Quản lý nội dung, người dùng và xử lý báo cáo hệ thống Tevents</p>
        </div>
        <div className="hidden md:flex items-center gap-2 bg-indigo-50 border border-indigo-100 px-4 py-2 rounded-xl">
          <div className="w-7 h-7 rounded-full bg-indigo-600 flex items-center justify-center">
            <Shield size={13} className="text-white" />
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-indigo-700">{currentUser.name}</p>
            <p className="text-xs text-indigo-500">Quản trị viên</p>
          </div>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`p-4 rounded-2xl border transition-all text-left ${tab === t.key ? 'bg-blue-600 border-blue-600 text-white shadow-md' : 'bg-white border-gray-100 text-gray-700 hover:border-blue-200'}`}
          >
            <div className="flex items-center justify-between mb-2">
              <t.icon size={18} className={tab === t.key ? 'text-white' : 'text-blue-500'} />
              {t.key === 'reports' && pendingReports > 0 && (
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${tab === 'reports' ? 'bg-white/30 text-white' : 'bg-red-100 text-red-600'}`}>{pendingReports}</span>
              )}
            </div>
            <p className={`text-2xl font-black ${tab === t.key ? 'text-white' : 'text-gray-800'}`}>{t.count}</p>
            <p className={`text-xs ${tab === t.key ? 'text-blue-100' : 'text-gray-500'}`}>{t.label}</p>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Tab header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-bold text-gray-800">
            {tabs.find(t => t.key === tab)?.label}
          </h2>
          {(tab === 'events' || tab === 'jobs' || tab === 'news') && (
            <button
              onClick={() => setModal({ type: `add-${tab}` })}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              <Plus size={16} /> Thêm mới
            </button>
          )}
        </div>

        {/* Events Tab */}
        {tab === 'events' && (
          <div className="divide-y divide-gray-50">
            {events.map(event => (
              <div key={event.id} className="flex items-center gap-4 p-4 hover:bg-gray-50/50 transition-colors">
                <img src={event.img} alt={event.name} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-800 text-sm truncate">{event.name}</p>
                  <p className="text-xs text-gray-500">{event.category} • {new Date(event.datetime).toLocaleDateString('vi-VN')}</p>
                  <p className="text-xs text-gray-400">{event.registeredCount}/{event.maxAttendees} người đăng ký</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => setModal({ type: 'edit-event', data: event })} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit3 size={15} /></button>
                  <button onClick={() => { if (confirm('Xóa sự kiện này?')) { deleteEvent(event.id); toast.success('Đã xóa!'); } }} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={15} /></button>
                </div>
              </div>
            ))}
            {events.length === 0 && <div className="text-center py-12 text-gray-400">Chưa có sự kiện nào</div>}
          </div>
        )}

        {/* Jobs Tab */}
        {tab === 'jobs' && (
          <div className="divide-y divide-gray-50">
            {jobs.map(job => (
              <div key={job.id} className="flex items-center gap-4 p-4 hover:bg-gray-50/50 transition-colors">
                <img src={job.img} alt={job.company} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-800 text-sm truncate">{job.name}</p>
                  <p className="text-xs text-blue-600">{job.company}</p>
                  <p className="text-xs text-gray-400">{job.type} • {job.location} • Hạn: {new Date(job.deadline).toLocaleDateString('vi-VN')}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => setModal({ type: 'edit-job', data: job })} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><Edit3 size={15} /></button>
                  <button onClick={() => { if (confirm('Xóa việc làm này?')) { deleteJob(job.id); toast.success('Đã xóa!'); } }} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={15} /></button>
                </div>
              </div>
            ))}
            {jobs.length === 0 && <div className="text-center py-12 text-gray-400">Chưa có việc làm nào</div>}
          </div>
        )}

        {/* News Tab */}
        {tab === 'news' && (
          <div className="divide-y divide-gray-50">
            {news.map(item => (
              <div key={item.id} className="flex items-center gap-4 p-4 hover:bg-gray-50/50 transition-colors">
                <img src={item.img} alt={item.title} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-800 text-sm truncate">{item.title}</p>
                  <p className="text-xs text-gray-500">{item.tag} • {item.author}</p>
                  <p className="text-xs text-gray-400">{new Date(item.createdAt).toLocaleDateString('vi-VN')}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => setModal({ type: 'edit-news', data: item })} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><Edit3 size={15} /></button>
                  <button onClick={() => { if (confirm('Xóa bài viết này?')) { deleteNews(item.id); toast.success('Đã xóa!'); } }} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={15} /></button>
                </div>
              </div>
            ))}
            {news.length === 0 && <div className="text-center py-12 text-gray-400">Chưa có tin tức nào</div>}
          </div>
        )}

        {/* Users Tab */}
        {tab === 'users' && (
          <div className="divide-y divide-gray-50">
            {users.filter(u => u.role === 'user').map(user => {
              const level = getUserLevel(user.points);
              return (
                <div key={user.id} className="flex items-center gap-4 p-4 hover:bg-gray-50/50 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
                    {user.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-800 text-sm truncate">{user.name}</p>
                    <p className="text-xs text-gray-500 truncate">{user.email}</p>
                    <p className="text-xs text-gray-400 truncate">{user.school} • {user.major}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className={`${level.color} ${level.textColor} text-xs px-2.5 py-1 rounded-full font-semibold`}>
                      {level.badge} {user.points}đ
                    </span>
                    <button
                      onClick={() => { if (confirm(`Xóa tài khoản ${user.name}?`)) { deleteUser(user.id); toast.success('Đã xóa!'); } }}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Reports Tab */}
        {tab === 'reports' && (
          <div className="divide-y divide-gray-50">
            {reports.length === 0 && <div className="text-center py-12 text-gray-400"><Flag size={40} className="mx-auto mb-3 opacity-30" /><p>Chưa có báo cáo nào</p></div>}
            {reports.map(report => {
              const reporter = users.find(u => u.id === report.reporterId);
              const statusColors = { pending: 'bg-amber-100 text-amber-700', resolved: 'bg-green-100 text-green-700', dismissed: 'bg-gray-100 text-gray-500' };
              const statusLabels = { pending: 'Chờ xử lý', resolved: 'Đã giải quyết', dismissed: 'Bỏ qua' };
              const typeLabels = { event: 'Sự kiện', job: 'Việc làm', news: 'Tin tức', user: 'Người dùng' };
              return (
                <div key={report.id} className="p-4 hover:bg-gray-50/50 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-0.5 rounded-full">
                          {typeLabels[report.targetType]}
                        </span>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${statusColors[report.status]}`}>
                          {statusLabels[report.status]}
                        </span>
                      </div>
                      <p className="font-semibold text-gray-800 text-sm truncate">{report.targetName}</p>
                      <p className="text-xs text-gray-500 mt-1">Người báo cáo: {reporter?.name || 'Không rõ'}</p>
                      <p className="text-xs text-gray-600 mt-1 bg-gray-50 rounded-lg p-2">"{report.reason}"</p>
                      <p className="text-xs text-gray-400 mt-1">{new Date(report.createdAt).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                    {report.status === 'pending' && (
                      <div className="flex gap-2 shrink-0 mt-1">
                        <button
                          onClick={() => { resolveReport(report.id, 'resolved'); toast.success('Đã xử lý báo cáo!'); }}
                          className="flex items-center gap-1.5 bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-green-700"
                        >
                          <Check size={13} /> Xử lý
                        </button>
                        <button
                          onClick={() => { resolveReport(report.id, 'dismissed'); toast.success('Đã bỏ qua báo cáo!'); }}
                          className="flex items-center gap-1.5 border border-gray-200 text-gray-600 px-3 py-1.5 rounded-lg text-xs hover:bg-gray-50"
                        >
                          <X size={13} /> Bỏ qua
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Modals */}
      {modal && (
        <AdminModal
          modal={modal}
          onClose={() => setModal(null)}
          onAddEvent={(data) => { addEvent(data); toast.success('Thêm sự kiện thành công!'); setModal(null); }}
          onEditEvent={(id, data) => { updateEvent(id, data); toast.success('Cập nhật thành công!'); setModal(null); }}
          onAddJob={(data) => { addJob(data); toast.success('Thêm việc làm thành công!'); setModal(null); }}
          onEditJob={(id, data) => { updateJob(id, data); toast.success('Cập nhật thành công!'); setModal(null); }}
          onAddNews={(data) => { addNews(data); toast.success('Thêm tin tức thành công!'); setModal(null); }}
          onEditNews={(id, data) => { updateNews(id, data); toast.success('Cập nhật thành công!'); setModal(null); }}
        />
      )}
    </div>
  );
}

function AdminModal({ modal, onClose, onAddEvent, onEditEvent, onAddJob, onEditJob, onAddNews, onEditNews }: any) {
  const isEvent = modal.type === 'add-events' || modal.type === 'edit-event';
  const isJob = modal.type === 'add-jobs' || modal.type === 'edit-job';
  const isNews = modal.type === 'add-news' || modal.type === 'edit-news';
  const isEdit = modal.type.startsWith('edit-');
  const d = modal.data;

  const [form, setForm] = useState({
    // Event
    name: d?.name || '',
    img: d?.img || '',
    category: d?.category || 'Học thuật',
    address: d?.address || '',
    hours: d?.hours || 2,
    datetime: d?.datetime || '',
    description: d?.description || '',
    maxAttendees: d?.maxAttendees || 100,
    pointsReward: d?.pointsReward || 10,
    // Job
    company: d?.company || '',
    location: d?.location || '',
    targetAudience: d?.targetAudience || '',
    type: d?.type || 'Thực tập',
    salary: d?.salary || '',
    requirements: d?.requirements || '',
    deadline: d?.deadline || '',
    // News
    tag: d?.tag || 'Sự kiện',
    title: d?.title || '',
    content: d?.content || '',
    author: d?.author || '',
  });

  const f = (k: string, v: any) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (modal.type === 'add-events') {
      onAddEvent({ img: form.img, category: form.category, name: form.name, address: form.address, hours: +form.hours, datetime: form.datetime, description: form.description, maxAttendees: +form.maxAttendees, pointsReward: +form.pointsReward });
    } else if (modal.type === 'edit-event') {
      onEditEvent(d.id, { name: form.name, img: form.img, category: form.category, address: form.address, hours: +form.hours, datetime: form.datetime, description: form.description, maxAttendees: +form.maxAttendees, pointsReward: +form.pointsReward });
    } else if (modal.type === 'add-jobs') {
      onAddJob({ img: form.img, name: form.name, company: form.company, location: form.location, targetAudience: form.targetAudience, type: form.type, salary: form.salary, description: form.description, requirements: form.requirements, deadline: form.deadline, pointsReward: +form.pointsReward });
    } else if (modal.type === 'edit-job') {
      onEditJob(d.id, { name: form.name, company: form.company, location: form.location, targetAudience: form.targetAudience, type: form.type, salary: form.salary, description: form.description, requirements: form.requirements, deadline: form.deadline, pointsReward: +form.pointsReward });
    } else if (modal.type === 'add-news') {
      onAddNews({ tag: form.tag, title: form.title, content: form.content, img: form.img });
    } else if (modal.type === 'edit-news') {
      onEditNews(d.id, { tag: form.tag, title: form.title, content: form.content, img: form.img });
    }
  };

  const inp = "w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500";
  const sel = "w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 bg-white";
  const lbl = "block text-xs font-semibold text-gray-600 mb-1";

  const titles: Record<string, string> = {
    'add-events': 'Thêm Sự kiện', 'edit-event': 'Sửa Sự kiện',
    'add-jobs': 'Thêm Việc làm', 'edit-job': 'Sửa Việc làm',
    'add-news': 'Thêm Tin tức', 'edit-news': 'Sửa Tin tức',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h3 className="text-lg font-black text-gray-800">{titles[modal.type]}</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl"><X size={18} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label className={lbl}>Ảnh (URL)</label>
            <input type="url" value={form.img} onChange={e => f('img', e.target.value)} className={inp} placeholder="https://..." />
          </div>

          {(isEvent || isJob) && (
            <div>
              <label className={lbl}>Tên {isEvent ? 'sự kiện' : 'vị trí'} *</label>
              <input type="text" value={form.name} onChange={e => f('name', e.target.value)} className={inp} required />
            </div>
          )}

          {isEvent && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={lbl}>Danh mục</label>
                  <select value={form.category} onChange={e => f('category', e.target.value)} className={sel}>
                    {['Học thuật', 'Thể thao', 'Văn nghệ', 'Tình nguyện', 'Khác'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className={lbl}>Thời lượng (giờ)</label>
                  <input type="number" value={form.hours} onChange={e => f('hours', e.target.value)} className={inp} min="1" required />
                </div>
              </div>
              <div>
                <label className={lbl}>Địa điểm *</label>
                <input type="text" value={form.address} onChange={e => f('address', e.target.value)} className={inp} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={lbl}>Ngày giờ tổ chức</label>
                  <input type="datetime-local" value={form.datetime} onChange={e => f('datetime', e.target.value)} className={inp} required />
                </div>
                <div>
                  <label className={lbl}>Số người tối đa</label>
                  <input type="number" value={form.maxAttendees} onChange={e => f('maxAttendees', e.target.value)} className={inp} min="1" required />
                </div>
              </div>
            </>
          )}

          {isJob && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={lbl}>Công ty *</label>
                  <input type="text" value={form.company} onChange={e => f('company', e.target.value)} className={inp} required />
                </div>
                <div>
                  <label className={lbl}>Địa điểm *</label>
                  <input type="text" value={form.location} onChange={e => f('location', e.target.value)} className={inp} required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={lbl}>Loại hình</label>
                  <select value={form.type} onChange={e => f('type', e.target.value)} className={sel}>
                    {['Thực tập', 'Part-time', 'Fulltime', 'Freelance'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className={lbl}>Mức lương</label>
                  <input type="text" value={form.salary} onChange={e => f('salary', e.target.value)} className={inp} placeholder="3-5 triệu/tháng" />
                </div>
              </div>
              <div>
                <label className={lbl}>Đối tượng mục tiêu</label>
                <input type="text" value={form.targetAudience} onChange={e => f('targetAudience', e.target.value)} className={inp} />
              </div>
              <div>
                <label className={lbl}>Hạn nộp hồ sơ</label>
                <input type="date" value={form.deadline} onChange={e => f('deadline', e.target.value)} className={inp} required />
              </div>
              <div>
                <label className={lbl}>Yêu cầu</label>
                <textarea value={form.requirements} onChange={e => f('requirements', e.target.value)} className={inp + ' resize-none'} rows={3} />
              </div>
            </>
          )}

          {isNews && (
            <>
              <div>
                <label className={lbl}>Tiêu đề *</label>
                <input type="text" value={form.title} onChange={e => f('title', e.target.value)} className={inp} required />
              </div>
              <div>
                <label className={lbl}>Tag</label>
                <select value={form.tag} onChange={e => f('tag', e.target.value)} className={sel}>
                  {['Điểm Đoàn', 'Sự kiện', 'Việc làm', 'Kỹ năng', 'Học thuật', 'Khác'].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
            </>
          )}

          {(isEvent || isJob) && (
            <div>
              <label className={lbl}>Mô tả</label>
              <textarea value={form.description} onChange={e => f('description', e.target.value)} className={inp + ' resize-none'} rows={3} />
            </div>
          )}

          {isNews && (
            <div>
              <label className={lbl}>Nội dung *</label>
              <textarea value={form.content} onChange={e => f('content', e.target.value)} className={inp + ' resize-none'} rows={6} required />
            </div>
          )}

          <div>
            <label className={lbl}>Điểm đoàn thưởng</label>
            <input type="number" value={form.pointsReward} onChange={e => f('pointsReward', e.target.value)} className={inp} min="0" />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 border border-gray-200 text-gray-600 rounded-xl text-sm">Hủy</button>
            <button type="submit" className="flex-1 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl text-sm font-semibold">
              {isEdit ? 'Lưu thay đổi' : 'Thêm mới'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}