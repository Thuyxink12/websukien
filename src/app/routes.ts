import { createBrowserRouter } from 'react-router';
import Root from './layouts/Root';
import HomePage from './pages/HomePage';
import EventsPage from './pages/EventsPage';
import EventDetailPage from './pages/EventDetailPage';
import JobsPage from './pages/JobsPage';
import JobDetailPage from './pages/JobDetailPage';
import NewsPage from './pages/NewsPage';
import NewsDetailPage from './pages/NewsDetailPage';
import ContactPage from './pages/ContactPage';
import LeaderboardPage from './pages/LeaderboardPage';
import AdminPage from './pages/AdminPage';
import ProfilePage from './pages/ProfilePage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: 'events', Component: EventsPage },
      { path: 'events/:id', Component: EventDetailPage },
      { path: 'jobs', Component: JobsPage },
      { path: 'jobs/:id', Component: JobDetailPage },
      { path: 'news', Component: NewsPage },
      { path: 'news/:id', Component: NewsDetailPage },
      { path: 'contact', Component: ContactPage },
      { path: 'leaderboard', Component: LeaderboardPage },
      { path: 'admin', Component: AdminPage },
      { path: 'profile', Component: ProfilePage },
    ],
  },
]);
