import React, { useState } from 'react';
import { Shield, Plus, Edit3, Trash2, Flag, Check, X, Users, Calendar, Briefcase, Newspaper } from 'lucide-react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';

import { Event, Job, NewsItem, Report, useApp } from '../store/AppContext';

type Tab = 'events' | 'jobs' | 'news' | 'users' | 'reports';

export default function AdminPage() {
  const {
    currentUser,
    events,
    jobs,
    news,
    users,
    reports,
    addEvent,
    updateEvent,
    deleteEvent,
    addJob,
    updateJob,
    deleteJob,
    addNews,
    updateNews,
    deleteNews,
    deleteUser,
    resolveReport,
    getUserLevel,
  } = useApp();

  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('events');
  const [modal, setModal] = useState<{ type: string; data?: Event | Job | NewsItem } | null>(null);

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <Shield size={56} className="mx-auto mb-4 text-gray-300" />
          <h2 className="mb-2 text-xl font-bold text-gray-600">Khong co quyen truy cap</h2>
          <p className="mb-4 text-sm text-gray-400">Trang nay chi danh cho quan tri vien</p>
          <button onClick={() => navigate('/')} className="rounded-xl bg-blue-600 px-6 py-2.5 font-semibold text-white">
            Ve trang chu
          </button>
        </div>
      </div>
    );
  }

  const pendingReports = reports.filter((report) => report.status === 'pending').length;

  const tabs: { key: Tab; label: string; icon: React.ComponentType<{ size?: number; className?: string }>; count: number }[] = [
    { key: 'events', label: 'Su kien', icon: Calendar, count: events.length },
    { key: 'jobs', label: 'Viec lam', icon: Briefcase, count: jobs.length },
    { key: 'news', label: 'Tin tuc', icon: Newspaper, count: news.length },
    { key: 'users', label: 'Nguoi dung', icon: Users, count: users.filter((user) => user.role === 'user').length },
    { key: 'reports', label: 'Bao cao', icon: Flag, count: pendingReports },
  ];

  const handleDelete = async (kind: 'event' | 'job' | 'news' | 'user', id: string, name?: string) => {
    const messages = {
      event: 'Xoa su kien nay?',
      job: 'Xoa viec lam nay?',
      news: 'Xoa bai viet nay?',
      user: `Xoa tai khoan ${name || ''}?`,
    };
    if (!confirm(messages[kind])) return;

    if (kind === 'event') await deleteEvent(id);
    if (kind === 'job') await deleteJob(id);
    if (kind === 'news') await deleteNews(id);
    if (kind === 'user') await deleteUser(id);
    toast.success('Da xoa!');
  };

  const handleResolveReport = async (id: string, status: 'resolved' | 'dismissed') => {
    await resolveReport(id, status);
    toast.success(status === 'resolved' ? 'Da xu ly bao cao!' : 'Da bo qua bao cao!');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <div className="mb-1 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
              <Shield size={20} />
            </div>
            <h1 className="text-2xl font-black text-gray-800">Bang dieu khien</h1>
          </div>
          <p className="text-sm text-gray-500">Quan ly noi dung, nguoi dung va bao cao he thong Tevents</p>
        </div>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-5">
        {tabs.map((item) => (
          <button
            key={item.key}
            onClick={() => setTab(item.key)}
            className={`rounded-2xl border p-4 text-left transition-all ${
              tab === item.key ? 'border-blue-600 bg-blue-600 text-white shadow-md' : 'border-gray-100 bg-white text-gray-700 hover:border-blue-200'
            }`}
          >
            <div className="mb-2 flex items-center justify-between">
              <item.icon size={18} className={tab === item.key ? 'text-white' : 'text-blue-500'} />
              {item.key === 'reports' && pendingReports > 0 && (
                <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${tab === 'reports' ? 'bg-white/30 text-white' : 'bg-red-100 text-red-600'}`}>
                  {pendingReports}
                </span>
              )}
            </div>
            <p className={`text-2xl font-black ${tab === item.key ? 'text-white' : 'text-gray-800'}`}>{item.count}</p>
            <p className={`text-xs ${tab === item.key ? 'text-blue-100' : 'text-gray-500'}`}>{item.label}</p>
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <h2 className="font-bold text-gray-800">{tabs.find((item) => item.key === tab)?.label}</h2>
          {(tab === 'events' || tab === 'jobs' || tab === 'news') && (
            <button
              onClick={() => setModal({ type: `add-${tab}` })}
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <Plus size={16} /> Them moi
            </button>
          )}
        </div>

        {tab === 'events' && (
          <div className="divide-y divide-gray-50">
            {events.map((event) => (
              <div key={event.id} className="flex items-center gap-4 p-4 transition-colors hover:bg-gray-50/50">
                <img src={event.img} alt={event.name} className="h-14 w-14 shrink-0 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-gray-800">{event.name}</p>
                  <p className="text-xs text-gray-500">{event.category} • {new Date(event.datetime).toLocaleDateString('vi-VN')}</p>
                  <p className="text-xs text-gray-400">{event.registeredCount}/{event.maxAttendees} nguoi dang ky</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button onClick={() => setModal({ type: 'edit-event', data: event })} className="rounded-lg p-2 text-blue-600 transition-colors hover:bg-blue-50">
                    <Edit3 size={15} />
                  </button>
                  <button onClick={() => void handleDelete('event', event.id)} className="rounded-lg p-2 text-red-500 transition-colors hover:bg-red-50">
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'jobs' && (
          <div className="divide-y divide-gray-50">
            {jobs.map((job) => (
              <div key={job.id} className="flex items-center gap-4 p-4 transition-colors hover:bg-gray-50/50">
                <img src={job.img} alt={job.company} className="h-14 w-14 shrink-0 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-gray-800">{job.name}</p>
                  <p className="text-xs text-blue-600">{job.company}</p>
                  <p className="text-xs text-gray-400">{job.type} • {job.location} • Han: {new Date(job.deadline).toLocaleDateString('vi-VN')}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button onClick={() => setModal({ type: 'edit-job', data: job })} className="rounded-lg p-2 text-blue-600 hover:bg-blue-50">
                    <Edit3 size={15} />
                  </button>
                  <button onClick={() => void handleDelete('job', job.id)} className="rounded-lg p-2 text-red-500 hover:bg-red-50">
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'news' && (
          <div className="divide-y divide-gray-50">
            {news.map((item) => (
              <div key={item.id} className="flex items-center gap-4 p-4 transition-colors hover:bg-gray-50/50">
                <img src={item.img} alt={item.title} className="h-14 w-14 shrink-0 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-gray-800">{item.title}</p>
                  <p className="text-xs text-gray-500">{item.tag} • {item.author}</p>
                  <p className="text-xs text-gray-400">{new Date(item.createdAt).toLocaleDateString('vi-VN')}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button onClick={() => setModal({ type: 'edit-news', data: item })} className="rounded-lg p-2 text-blue-600 hover:bg-blue-50">
                    <Edit3 size={15} />
                  </button>
                  <button onClick={() => void handleDelete('news', item.id)} className="rounded-lg p-2 text-red-500 hover:bg-red-50">
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'users' && (
          <div className="divide-y divide-gray-50">
            {users.filter((user) => user.role === 'user').map((user) => {
              const level = getUserLevel(user.points);
              return (
                <div key={user.id} className="flex items-center gap-4 p-4 transition-colors hover:bg-gray-50/50">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-sm font-bold text-white">
                    {user.name.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-gray-800">{user.name}</p>
                    <p className="truncate text-xs text-gray-500">{user.email}</p>
                    <p className="truncate text-xs text-gray-400">{user.school} • {user.major}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className={`${level.color} ${level.textColor} rounded-full px-2.5 py-1 text-xs font-semibold`}>
                      {level.badge} {user.points}d
                    </span>
                    <button onClick={() => void handleDelete('user', user.id, user.name)} className="rounded-lg p-2 text-red-500 hover:bg-red-50">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab === 'reports' && (
          <div className="divide-y divide-gray-50">
            {reports.map((report) => {
              const reporter = users.find((user) => user.id === report.reporterId);
              const statusColors = {
                pending: 'bg-amber-100 text-amber-700',
                resolved: 'bg-green-100 text-green-700',
                dismissed: 'bg-gray-100 text-gray-500',
              };
              const statusLabels = {
                pending: 'Cho xu ly',
                resolved: 'Da giai quyet',
                dismissed: 'Bo qua',
              };
              const typeLabels = {
                event: 'Su kien',
                job: 'Viec lam',
                news: 'Tin tuc',
                user: 'Nguoi dung',
              };

              return (
                <div key={report.id} className="p-4 transition-colors hover:bg-gray-50/50">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-bold text-red-700">
                          {typeLabels[report.targetType]}
                        </span>
                        <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${statusColors[report.status]}`}>
                          {statusLabels[report.status]}
                        </span>
                      </div>
                      <p className="truncate text-sm font-semibold text-gray-800">{report.targetName}</p>
                      <p className="mt-1 text-xs text-gray-500">Nguoi bao cao: {reporter?.name || 'Khong ro'}</p>
                      <p className="mt-1 rounded-lg bg-gray-50 p-2 text-xs text-gray-600">"{report.reason}"</p>
                    </div>
                    {report.status === 'pending' && (
                      <div className="mt-1 flex shrink-0 gap-2">
                        <button
                          onClick={() => void handleResolveReport(report.id, 'resolved')}
                          className="flex items-center gap-1.5 rounded-lg bg-green-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-green-700"
                        >
                          <Check size={13} /> Xu ly
                        </button>
                        <button
                          onClick={() => void handleResolveReport(report.id, 'dismissed')}
                          className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs text-gray-600 hover:bg-gray-50"
                        >
                          <X size={13} /> Bo qua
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

      {modal && (
        <AdminModal
          modal={modal}
          onClose={() => setModal(null)}
          onAddEvent={async (data) => {
            await addEvent(data);
            toast.success('Them su kien thanh cong!');
            setModal(null);
          }}
          onEditEvent={async (id, data) => {
            await updateEvent(id, data);
            toast.success('Cap nhat thanh cong!');
            setModal(null);
          }}
          onAddJob={async (data) => {
            await addJob(data);
            toast.success('Them viec lam thanh cong!');
            setModal(null);
          }}
          onEditJob={async (id, data) => {
            await updateJob(id, data);
            toast.success('Cap nhat thanh cong!');
            setModal(null);
          }}
          onAddNews={async (data) => {
            await addNews(data);
            toast.success('Them tin tuc thanh cong!');
            setModal(null);
          }}
          onEditNews={async (id, data) => {
            await updateNews(id, data);
            toast.success('Cap nhat thanh cong!');
            setModal(null);
          }}
        />
      )}
    </div>
  );
}

function AdminModal({
  modal,
  onClose,
  onAddEvent,
  onEditEvent,
  onAddJob,
  onEditJob,
  onAddNews,
  onEditNews,
}: {
  modal: { type: string; data?: Event | Job | NewsItem };
  onClose: () => void;
  onAddEvent: (data: Omit<Event, 'id' | 'createdBy' | 'registeredCount'>) => Promise<void>;
  onEditEvent: (id: string, data: Partial<Event>) => Promise<void>;
  onAddJob: (data: Omit<Job, 'id' | 'createdBy'>) => Promise<void>;
  onEditJob: (id: string, data: Partial<Job>) => Promise<void>;
  onAddNews: (data: Omit<NewsItem, 'id' | 'author' | 'createdAt'>) => Promise<void>;
  onEditNews: (id: string, data: Partial<NewsItem>) => Promise<void>;
}) {
  const isEvent = modal.type === 'add-events' || modal.type === 'edit-event';
  const isJob = modal.type === 'add-jobs' || modal.type === 'edit-job';
  const isNews = modal.type === 'add-news' || modal.type === 'edit-news';
  const isEdit = modal.type.startsWith('edit-');
  const d = modal.data as Partial<Event & Job & NewsItem> | undefined;

  const [form, setForm] = useState({
    name: d?.name || '',
    img: d?.img || '',
    category: d?.category || 'Hoc thuat',
    field: d && 'field' in d ? (d as Event | Job).field || 'Khac' : 'Khac',
    locationType: d && 'locationType' in d ? (d as Event | Job).locationType || 'Trong truong' : 'Trong truong',
    benefitType: d && 'benefitType' in d ? (d as Event | Job).benefitType || '+3 diem' : '+3 diem',
    formatType: d && 'formatType' in d ? (d as Event | Job).formatType || 'Cong dong' : 'Cong dong',
    address: d?.address || '',
    hours: d?.hours || 2,
    datetime: d?.datetime || '',
    description: d?.description || '',
    maxAttendees: d?.maxAttendees || 100,
    pointsReward: d?.pointsReward || 10,
    schedule: d?.schedule || '',
    benefits: d?.benefits || '',
    contact: d?.contact || '',
    company: d?.company || '',
    location: d?.location || '',
    targetAudience: d?.targetAudience || '',
    type: d?.type || 'Thuc tap',
    salary: d?.salary || '',
    requirements: d?.requirements || '',
    responsibilities: d?.responsibilities || '',
    deadline: d?.deadline || '',
    tag: d?.tag || 'Su kien',
    title: d?.title || '',
    content: d?.content || '',
  });

  const setField = (key: keyof typeof form, value: string | number) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (modal.type === 'add-events') {
      await onAddEvent({
        img: form.img,
        category: form.category,
        field: form.field,
        locationType: form.locationType,
        benefitType: form.benefitType,
        formatType: form.formatType,
        name: form.name,
        address: form.address,
        hours: Number(form.hours),
        datetime: form.datetime,
        description: form.description,
        schedule: form.schedule,
        requirements: form.requirements,
        benefits: form.benefits,
        contact: form.contact,
        maxAttendees: Number(form.maxAttendees),
        pointsReward: Number(form.pointsReward),
      });
      return;
    }

    if (modal.type === 'edit-event' && d?.id) {
      await onEditEvent(d.id, {
        img: form.img,
        category: form.category,
        field: form.field,
        locationType: form.locationType,
        benefitType: form.benefitType,
        formatType: form.formatType,
        name: form.name,
        address: form.address,
        hours: Number(form.hours),
        datetime: form.datetime,
        description: form.description,
        schedule: form.schedule,
        requirements: form.requirements,
        benefits: form.benefits,
        contact: form.contact,
        maxAttendees: Number(form.maxAttendees),
        pointsReward: Number(form.pointsReward),
      });
      return;
    }

    if (modal.type === 'add-jobs') {
      await onAddJob({
        img: form.img,
        name: form.name,
        company: form.company,
        field: form.field,
        locationType: form.locationType,
        benefitType: form.benefitType,
        formatType: form.formatType,
        location: form.location,
        targetAudience: form.targetAudience,
        type: form.type,
        salary: form.salary,
        description: form.description,
        responsibilities: form.responsibilities,
        requirements: form.requirements,
        benefits: form.benefits,
        contact: form.contact,
        deadline: form.deadline,
        pointsReward: Number(form.pointsReward),
      });
      return;
    }

    if (modal.type === 'edit-job' && d?.id) {
      await onEditJob(d.id, {
        img: form.img,
        name: form.name,
        company: form.company,
        field: form.field,
        locationType: form.locationType,
        benefitType: form.benefitType,
        formatType: form.formatType,
        location: form.location,
        targetAudience: form.targetAudience,
        type: form.type,
        salary: form.salary,
        description: form.description,
        responsibilities: form.responsibilities,
        requirements: form.requirements,
        benefits: form.benefits,
        contact: form.contact,
        deadline: form.deadline,
        pointsReward: Number(form.pointsReward),
      });
      return;
    }

    if (modal.type === 'add-news') {
      await onAddNews({
        tag: form.tag,
        title: form.title,
        content: form.content,
        img: form.img,
      });
      return;
    }

    if (modal.type === 'edit-news' && d?.id) {
      await onEditNews(d.id, {
        tag: form.tag,
        title: form.title,
        content: form.content,
        img: form.img,
      });
    }
  };

  const inputClass = 'w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm focus:border-blue-500 focus:outline-none';
  const labelClass = 'mb-1 block text-xs font-semibold text-gray-600';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-100 p-5">
          <h3 className="text-lg font-black text-gray-800">{isEdit ? 'Cap nhat' : 'Them moi'}</h3>
          <button onClick={onClose} className="rounded-xl p-2 hover:bg-gray-100">
            <X size={18} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          <div>
            <label className={labelClass}>Anh (URL)</label>
            <input type="url" value={form.img} onChange={(e) => setField('img', e.target.value)} className={inputClass} />
          </div>

          {(isEvent || isJob) && (
            <div>
              <label className={labelClass}>Ten</label>
              <input type="text" value={form.name} onChange={(e) => setField('name', e.target.value)} className={inputClass} required />
            </div>
          )}

          {isEvent && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Danh muc</label>
                  <input type="text" value={form.category} onChange={(e) => setField('category', e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Linh vuc</label>
                  <input type="text" value={form.field} onChange={(e) => setField('field', e.target.value)} className={inputClass} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Loai dia diem</label>
                  <input type="text" value={form.locationType} onChange={(e) => setField('locationType', e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Quyen loi loc</label>
                  <input type="text" value={form.benefitType} onChange={(e) => setField('benefitType', e.target.value)} className={inputClass} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Hinh thuc su kien</label>
                  <input type="text" value={form.formatType} onChange={(e) => setField('formatType', e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Thoi luong (gio)</label>
                  <input type="number" value={form.hours} onChange={(e) => setField('hours', Number(e.target.value))} className={inputClass} min="1" required />
                </div>
              </div>
              <div>
                <label className={labelClass}>Dia diem</label>
                <input type="text" value={form.address} onChange={(e) => setField('address', e.target.value)} className={inputClass} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Ngay gio</label>
                  <input type="datetime-local" value={form.datetime} onChange={(e) => setField('datetime', e.target.value)} className={inputClass} required />
                </div>
                <div>
                  <label className={labelClass}>So nguoi toi da</label>
                  <input type="number" value={form.maxAttendees} onChange={(e) => setField('maxAttendees', Number(e.target.value))} className={inputClass} min="1" required />
                </div>
              </div>
              <div>
                <label className={labelClass}>Lich trinh</label>
                <textarea value={form.schedule} onChange={(e) => setField('schedule', e.target.value)} className={`${inputClass} resize-none`} rows={3} />
              </div>
              <div>
                <label className={labelClass}>Yeu cau</label>
                <textarea value={form.requirements} onChange={(e) => setField('requirements', e.target.value)} className={`${inputClass} resize-none`} rows={3} />
              </div>
              <div>
                <label className={labelClass}>Quyen loi</label>
                <textarea value={form.benefits} onChange={(e) => setField('benefits', e.target.value)} className={`${inputClass} resize-none`} rows={3} />
              </div>
              <div>
                <label className={labelClass}>Lien he</label>
                <textarea value={form.contact} onChange={(e) => setField('contact', e.target.value)} className={`${inputClass} resize-none`} rows={2} />
              </div>
            </>
          )}

          {isJob && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Cong ty</label>
                  <input type="text" value={form.company} onChange={(e) => setField('company', e.target.value)} className={inputClass} required />
                </div>
                <div>
                  <label className={labelClass}>Linh vuc</label>
                  <input type="text" value={form.field} onChange={(e) => setField('field', e.target.value)} className={inputClass} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Dia diem</label>
                  <input type="text" value={form.location} onChange={(e) => setField('location', e.target.value)} className={inputClass} required />
                </div>
                <div>
                  <label className={labelClass}>Loai dia diem</label>
                  <input type="text" value={form.locationType} onChange={(e) => setField('locationType', e.target.value)} className={inputClass} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Loai hinh</label>
                  <input type="text" value={form.type} onChange={(e) => setField('type', e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Hinh thuc loc</label>
                  <input type="text" value={form.formatType} onChange={(e) => setField('formatType', e.target.value)} className={inputClass} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Luong</label>
                  <input type="text" value={form.salary} onChange={(e) => setField('salary', e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Quyen loi loc</label>
                  <input type="text" value={form.benefitType} onChange={(e) => setField('benefitType', e.target.value)} className={inputClass} />
                </div>
              </div>
              <div>
                <label className={labelClass}>Doi tuong</label>
                <input type="text" value={form.targetAudience} onChange={(e) => setField('targetAudience', e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Han nop</label>
                <input type="date" value={form.deadline} onChange={(e) => setField('deadline', e.target.value)} className={inputClass} required />
              </div>
              <div>
                <label className={labelClass}>Nhiem vu</label>
                <textarea value={form.responsibilities} onChange={(e) => setField('responsibilities', e.target.value)} className={`${inputClass} resize-none`} rows={3} />
              </div>
              <div>
                <label className={labelClass}>Yeu cau</label>
                <textarea value={form.requirements} onChange={(e) => setField('requirements', e.target.value)} className={`${inputClass} resize-none`} rows={3} />
              </div>
              <div>
                <label className={labelClass}>Quyen loi</label>
                <textarea value={form.benefits} onChange={(e) => setField('benefits', e.target.value)} className={`${inputClass} resize-none`} rows={3} />
              </div>
              <div>
                <label className={labelClass}>Lien he</label>
                <textarea value={form.contact} onChange={(e) => setField('contact', e.target.value)} className={`${inputClass} resize-none`} rows={2} />
              </div>
            </>
          )}

          {isNews && (
            <>
              <div>
                <label className={labelClass}>Tieu de</label>
                <input type="text" value={form.title} onChange={(e) => setField('title', e.target.value)} className={inputClass} required />
              </div>
              <div>
                <label className={labelClass}>Tag</label>
                <input type="text" value={form.tag} onChange={(e) => setField('tag', e.target.value)} className={inputClass} />
              </div>
            </>
          )}

          {(isEvent || isJob) && (
            <div>
              <label className={labelClass}>Mo ta</label>
              <textarea value={form.description} onChange={(e) => setField('description', e.target.value)} className={`${inputClass} resize-none`} rows={3} />
            </div>
          )}

          {isNews && (
            <div>
              <label className={labelClass}>Noi dung</label>
              <textarea value={form.content} onChange={(e) => setField('content', e.target.value)} className={`${inputClass} resize-none`} rows={6} required />
            </div>
          )}

          <div>
            <label className={labelClass}>Diem thuong</label>
            <input type="number" value={form.pointsReward} onChange={(e) => setField('pointsReward', Number(e.target.value))} className={inputClass} min="0" />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 rounded-xl border border-gray-200 py-2.5 text-sm text-gray-600">
              Huy
            </button>
            <button type="submit" className="flex-1 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-2.5 text-sm font-semibold text-white">
              {isEdit ? 'Luu thay doi' : 'Them moi'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
