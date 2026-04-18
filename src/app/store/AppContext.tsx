import React, { createContext, useContext, useEffect, useState } from 'react';

export type UserRole = 'admin' | 'user';

export interface User {
  id: string;
  email: string;
  password?: string;
  name: string;
  role: UserRole;
  points: number;
  school: string;
  major: string;
  avatar?: string | null;
  createdAt: string;
}

export interface Event {
  id: string;
  img: string;
  category: string;
  field: string;
  locationType: string;
  benefitType: string;
  formatType: string;
  name: string;
  address: string;
  hours: number;
  datetime: string;
  description: string;
  schedule: string;
  requirements: string;
  benefits: string;
  contact: string;
  maxAttendees: number;
  registeredCount: number;
  pointsReward: number;
  createdBy: string;
}

export interface Job {
  id: string;
  img: string;
  name: string;
  company: string;
  field: string;
  locationType: string;
  benefitType: string;
  formatType: string;
  location: string;
  targetAudience: string;
  type: string;
  salary: string;
  description: string;
  responsibilities: string;
  requirements: string;
  benefits: string;
  contact: string;
  deadline: string;
  pointsReward: number;
  createdBy: string;
}

export interface NewsItem {
  id: string;
  tag: string;
  title: string;
  content: string;
  img: string;
  author: string;
  createdAt: string;
}

export interface Registration {
  id: string;
  userId: string;
  eventId: string;
  datetime: string;
  pointsEarned: number;
}

export interface JobApplication {
  id: string;
  userId: string;
  jobId: string;
  datetime: string;
  pointsEarned: number;
  coverLetter?: string;
}

export interface Report {
  id: string;
  reporterId: string;
  targetType: 'event' | 'job' | 'news' | 'user';
  targetId: string;
  targetName: string;
  reason: string;
  status: 'pending' | 'resolved' | 'dismissed';
  createdAt: string;
}

export interface Level {
  id: string;
  levelName: string;
  minPoints: number;
  badge: string;
  color: string;
  textColor: string;
}

type ActionResult = { success: boolean; message: string };
type AuthPayload = { email: string; password: string; name: string; school: string; major: string };

const API_BASE_URL = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') || 'http://127.0.0.1:8000';
const CURRENT_USER_KEY = 'tevents_currentUser_api';

const LEVELS: Level[] = [
  { id: 'level1', levelName: 'Doan vien', minPoints: 0, badge: '🌱', color: 'bg-green-100', textColor: 'text-green-700' },
  { id: 'level2', levelName: 'Doan vien Tich cuc', minPoints: 20, badge: '⭐', color: 'bg-blue-100', textColor: 'text-blue-700' },
  { id: 'level3', levelName: 'Doan vien Xuat sac', minPoints: 50, badge: '🏅', color: 'bg-purple-100', textColor: 'text-purple-700' },
  { id: 'level4', levelName: 'Bi thu Chi doan', minPoints: 100, badge: '🥇', color: 'bg-orange-100', textColor: 'text-orange-700' },
  { id: 'level5', levelName: 'Can bo Doan', minPoints: 200, badge: '🏆', color: 'bg-red-100', textColor: 'text-red-700' },
];

function loadCurrentUser(): User | null {
  try {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveCurrentUser(user: User | null) {
  try {
    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(CURRENT_USER_KEY);
    }
  } catch {
    // ignore storage failures
  }
}

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers || {}),
    },
    ...init,
  });

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    const message = data?.detail || data?.message || 'Request failed';
    throw new Error(message);
  }

  return data as T;
}

interface AppContextType {
  currentUser: User | null;
  login: (email: string, password: string) => Promise<ActionResult>;
  logout: () => void;
  register: (data: AuthPayload) => Promise<ActionResult>;
  users: User[];
  events: Event[];
  jobs: Job[];
  news: NewsItem[];
  registrations: Registration[];
  jobApplications: JobApplication[];
  reports: Report[];
  levels: Level[];
  addEvent: (event: Omit<Event, 'id' | 'createdBy' | 'registeredCount'>) => Promise<void>;
  updateEvent: (id: string, data: Partial<Event>) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
  registerEvent: (eventId: string) => Promise<ActionResult>;
  isEventRegistered: (eventId: string) => boolean;
  addJob: (job: Omit<Job, 'id' | 'createdBy'>) => Promise<void>;
  updateJob: (id: string, data: Partial<Job>) => Promise<void>;
  deleteJob: (id: string) => Promise<void>;
  applyJob: (jobId: string, coverLetter?: string) => Promise<ActionResult>;
  isJobApplied: (jobId: string) => boolean;
  addNews: (newsItem: Omit<NewsItem, 'id' | 'author' | 'createdAt'>) => Promise<void>;
  updateNews: (id: string, data: Partial<NewsItem>) => Promise<void>;
  deleteNews: (id: string) => Promise<void>;
  addReport: (data: Omit<Report, 'id' | 'reporterId' | 'status' | 'createdAt'>) => Promise<void>;
  resolveReport: (id: string, status: 'resolved' | 'dismissed') => Promise<void>;
  getUserLevel: (points: number) => Level;
  getLeaderboard: () => User[];
  updateUser: (id: string, data: Partial<User>) => Promise<void>;
  deleteUser: (id: string) => Promise<void>;
  authModal: { open: boolean; tab: 'login' | 'register' };
  setAuthModal: (v: { open: boolean; tab: 'login' | 'register' }) => void;
}

const CTX_KEY = '__tevents_app_ctx__';
if (!(globalThis as Record<string, unknown>)[CTX_KEY]) {
  (globalThis as Record<string, unknown>)[CTX_KEY] = createContext<AppContextType | null>(null);
}
const AppContext: React.Context<AppContextType | null> = (globalThis as Record<string, React.Context<AppContextType | null>>)[CTX_KEY];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [jobApplications, setJobApplications] = useState<JobApplication[]>([]);
  const [reports, setReports] = useState<Report[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(() => loadCurrentUser());
  const [authModal, setAuthModal] = useState<{ open: boolean; tab: 'login' | 'register' }>({ open: false, tab: 'login' });

  const refreshUsers = async () => {
    const data = await apiFetch<User[]>('/users');
    setUsers(data);
    return data;
  };

  const refreshEvents = async () => {
    const data = await apiFetch<Event[]>('/events');
    setEvents(data);
    return data;
  };

  const refreshJobs = async () => {
    const data = await apiFetch<Job[]>('/jobs');
    setJobs(data);
    return data;
  };

  const refreshNews = async () => {
    const data = await apiFetch<NewsItem[]>('/news');
    setNews(data);
    return data;
  };

  const refreshRegistrations = async () => {
    const data = await apiFetch<Registration[]>('/registrations');
    setRegistrations(data);
    return data;
  };

  const refreshJobApplications = async () => {
    const data = await apiFetch<JobApplication[]>('/job-applications');
    setJobApplications(data);
    return data;
  };

  const refreshReports = async () => {
    const data = await apiFetch<Report[]>('/reports');
    setReports(data);
    return data;
  };

  const refreshAll = async () => {
    await Promise.all([
      refreshUsers(),
      refreshEvents(),
      refreshJobs(),
      refreshNews(),
      refreshRegistrations(),
      refreshJobApplications(),
      refreshReports(),
    ]);
  };

  useEffect(() => {
    refreshAll().catch((error) => {
      console.error('Failed to load app data', error);
    });
  }, []);

  useEffect(() => {
    saveCurrentUser(currentUser);
  }, [currentUser]);

  useEffect(() => {
    if (!currentUser) {
      return;
    }

    const updatedUser = users.find((user) => user.id === currentUser.id) || null;
    if (!updatedUser) {
      setCurrentUser(null);
      return;
    }

    if (JSON.stringify(updatedUser) !== JSON.stringify(currentUser)) {
      setCurrentUser(updatedUser);
    }
  }, [users, currentUser]);

  const login = async (email: string, password: string): Promise<ActionResult> => {
    try {
      const result = await apiFetch<{ success: boolean; message: string; user: User }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      setCurrentUser(result.user);
      await refreshUsers();
      return { success: result.success, message: result.message };
    } catch (error) {
      return { success: false, message: error instanceof Error ? error.message : 'Dang nhap that bai' };
    }
  };

  const logout = () => setCurrentUser(null);

  const register = async (data: AuthPayload): Promise<ActionResult> => {
    try {
      const result = await apiFetch<{ success: boolean; message: string; user: User }>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      setCurrentUser(result.user);
      await refreshUsers();
      return { success: result.success, message: result.message };
    } catch (error) {
      return { success: false, message: error instanceof Error ? error.message : 'Dang ky that bai' };
    }
  };

  const addEvent = async (event: Omit<Event, 'id' | 'createdBy' | 'registeredCount'>) => {
    const created = await apiFetch<Event>('/events', {
      method: 'POST',
      body: JSON.stringify({
        ...event,
        field: event.field || event.category || 'Khac',
        locationType: event.locationType || 'Trong truong',
        benefitType: event.benefitType || (event.pointsReward >= 5 ? '+5 diem' : '+3 diem'),
        formatType: event.formatType || 'Cong dong',
        schedule: event.schedule || '',
        requirements: event.requirements || '',
        benefits: event.benefits || '',
        contact: event.contact || '',
        createdBy: currentUser?.id || 'admin1',
      }),
    });
    setEvents((prev) => [created, ...prev]);
  };

  const updateEvent = async (id: string, data: Partial<Event>) => {
    const updated = await apiFetch<Event>(`/events/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    setEvents((prev) => prev.map((event) => (event.id === id ? updated : event)));
  };

  const deleteEvent = async (id: string) => {
    await apiFetch<ActionResult>(`/events/${id}`, { method: 'DELETE' });
    setEvents((prev) => prev.filter((event) => event.id !== id));
    setRegistrations((prev) => prev.filter((registration) => registration.eventId !== id));
  };

  const registerEvent = async (eventId: string): Promise<ActionResult> => {
    if (!currentUser) {
      return { success: false, message: 'Vui long dang nhap de dang ky!' };
    }

    try {
      const result = await apiFetch<ActionResult>(`/events/${eventId}/register`, {
        method: 'POST',
        body: JSON.stringify({ userId: currentUser.id }),
      });
      if (result.success) {
        await Promise.all([refreshEvents(), refreshRegistrations(), refreshUsers()]);
      }
      return result;
    } catch (error) {
      return { success: false, message: error instanceof Error ? error.message : 'Dang ky that bai' };
    }
  };

  const isEventRegistered = (eventId: string) =>
    !!currentUser && registrations.some((registration) => registration.userId === currentUser.id && registration.eventId === eventId);

  const addJob = async (job: Omit<Job, 'id' | 'createdBy'>) => {
    const created = await apiFetch<Job>('/jobs', {
      method: 'POST',
      body: JSON.stringify({
        ...job,
        field: job.field || 'Su kien',
        locationType: job.locationType || 'Trong truong',
        benefitType: job.benefitType || (job.pointsReward >= 5 ? '+5 diem' : '+3 diem'),
        formatType: job.formatType || job.type || 'Cong tac vien',
        responsibilities: job.responsibilities || '',
        requirements: job.requirements || '',
        benefits: job.benefits || '',
        contact: job.contact || '',
        createdBy: currentUser?.id || 'admin1',
      }),
    });
    setJobs((prev) => [created, ...prev]);
  };

  const updateJob = async (id: string, data: Partial<Job>) => {
    const updated = await apiFetch<Job>(`/jobs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    setJobs((prev) => prev.map((job) => (job.id === id ? updated : job)));
  };

  const deleteJob = async (id: string) => {
    await apiFetch<ActionResult>(`/jobs/${id}`, { method: 'DELETE' });
    setJobs((prev) => prev.filter((job) => job.id !== id));
    setJobApplications((prev) => prev.filter((application) => application.jobId !== id));
  };

  const applyJob = async (jobId: string, coverLetter?: string): Promise<ActionResult> => {
    if (!currentUser) {
      return { success: false, message: 'Vui long dang nhap de ung tuyen!' };
    }

    try {
      const result = await apiFetch<ActionResult>(`/jobs/${jobId}/apply`, {
        method: 'POST',
        body: JSON.stringify({ userId: currentUser.id, coverLetter }),
      });
      if (result.success) {
        await Promise.all([refreshJobApplications(), refreshUsers()]);
      }
      return result;
    } catch (error) {
      return { success: false, message: error instanceof Error ? error.message : 'Ung tuyen that bai' };
    }
  };

  const isJobApplied = (jobId: string) =>
    !!currentUser && jobApplications.some((application) => application.userId === currentUser.id && application.jobId === jobId);

  const addNews = async (newsItem: Omit<NewsItem, 'id' | 'author' | 'createdAt'>) => {
    const created = await apiFetch<NewsItem>('/news', {
      method: 'POST',
      body: JSON.stringify({
        ...newsItem,
        author: currentUser?.name || 'Admin Tevents',
      }),
    });
    setNews((prev) => [created, ...prev]);
  };

  const updateNews = async (id: string, data: Partial<NewsItem>) => {
    const updated = await apiFetch<NewsItem>(`/news/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    setNews((prev) => prev.map((item) => (item.id === id ? updated : item)));
  };

  const deleteNews = async (id: string) => {
    await apiFetch<ActionResult>(`/news/${id}`, { method: 'DELETE' });
    setNews((prev) => prev.filter((item) => item.id !== id));
  };

  const addReport = async (data: Omit<Report, 'id' | 'reporterId' | 'status' | 'createdAt'>) => {
    if (!currentUser) {
      return;
    }

    const created = await apiFetch<Report>('/reports', {
      method: 'POST',
      body: JSON.stringify({
        ...data,
        reporterId: currentUser.id,
      }),
    });
    setReports((prev) => [created, ...prev]);
  };

  const resolveReport = async (id: string, status: 'resolved' | 'dismissed') => {
    const updated = await apiFetch<Report>(`/reports/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    setReports((prev) => prev.map((report) => (report.id === id ? updated : report)));
  };

  const getUserLevel = (points: number): Level => {
    let level = LEVELS[0];
    for (const item of LEVELS) {
      if (points >= item.minPoints) {
        level = item;
      }
    }
    return level;
  };

  const getLeaderboard = () => [...users].filter((user) => user.role === 'user').sort((a, b) => b.points - a.points);

  const updateUser = async (id: string, data: Partial<User>) => {
    const updated = await apiFetch<User>(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    setUsers((prev) => prev.map((user) => (user.id === id ? updated : user)));
    if (currentUser?.id === id) {
      setCurrentUser(updated);
    }
  };

  const deleteUser = async (id: string) => {
    await apiFetch<ActionResult>(`/users/${id}`, { method: 'DELETE' });
    setUsers((prev) => prev.filter((user) => user.id !== id));
    setRegistrations((prev) => prev.filter((registration) => registration.userId !== id));
    setJobApplications((prev) => prev.filter((application) => application.userId !== id));
    setReports((prev) => prev.filter((report) => report.reporterId !== id));
    if (currentUser?.id === id) {
      setCurrentUser(null);
    }
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        login,
        logout,
        register,
        users,
        events,
        jobs,
        news,
        registrations,
        jobApplications,
        reports,
        levels: LEVELS,
        addEvent,
        updateEvent,
        deleteEvent,
        registerEvent,
        isEventRegistered,
        addJob,
        updateJob,
        deleteJob,
        applyJob,
        isJobApplied,
        addNews,
        updateNews,
        deleteNews,
        addReport,
        resolveReport,
        getUserLevel,
        getLeaderboard,
        updateUser,
        deleteUser,
        authModal,
        setAuthModal,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}
