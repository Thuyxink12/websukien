import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X, Star, ChevronDown, User, LogOut, Shield, Trophy } from 'lucide-react';
import { useApp } from '../store/AppContext';

export function Navbar() {
  const { currentUser, logout, setAuthModal, getUserLevel } = useApp();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const isAdmin = currentUser?.role === 'admin';

  const navLinks = [
    { to: '/', label: 'Trang chủ' },
    { to: '/events', label: 'Sự kiện' },
    { to: '/jobs', label: 'Việc làm' },
    { to: '/news', label: 'Tin tức' },
    { to: '/contact', label: 'Liên hệ' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const level = currentUser && !isAdmin ? getUserLevel(currentUser.points) : null;

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-all">
              <span className="text-white font-black text-lg">T</span>
            </div>
            <span className="text-xl font-black bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
              Tevents
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive(link.to)
                    ? 'bg-blue-50 text-blue-700 font-semibold'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {/* Hide leaderboard for admin */}
            {!isAdmin && (
              <Link
                to="/leaderboard"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                  isActive('/leaderboard')
                    ? 'bg-amber-50 text-amber-700 font-semibold'
                    : 'text-gray-600 hover:text-amber-600 hover:bg-amber-50'
                }`}
              >
                <Trophy size={14} />
                Bảng xếp hạng
              </Link>
            )}
          </div>

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-3">
            {currentUser ? (
              <>
                {/* Points badge — only for regular users */}
                {!isAdmin && level && (
                  <Link to="/profile" className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${level.color} ${level.textColor} border border-current/20`}>
                    <span>{level.badge}</span>
                    <Star size={11} />
                    <span>{currentUser.points} điểm</span>
                  </Link>
                )}

                {/* Admin badge */}
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-700 border border-indigo-200"
                  >
                    <Shield size={12} />
                    Quản trị viên
                  </Link>
                )}

                {/* User menu */}
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${isAdmin ? 'bg-gradient-to-br from-indigo-600 to-violet-700' : 'bg-gradient-to-br from-blue-500 to-indigo-600'}`}>
                      {isAdmin ? <Shield size={14} /> : currentUser.name.charAt(0)}
                    </div>
                    <span className="text-sm font-medium text-gray-700 max-w-24 truncate">{currentUser.name.split(' ').pop()}</span>
                    <ChevronDown size={14} className={`text-gray-400 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {userMenuOpen && (
                    <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 py-1 overflow-hidden">
                      <div className={`px-4 py-3 border-b border-gray-50 ${isAdmin ? 'bg-indigo-50' : ''}`}>
                        <p className="text-sm font-semibold text-gray-800 truncate">{currentUser.name}</p>
                        <p className="text-xs text-gray-500 truncate">{currentUser.email}</p>
                        {isAdmin && <p className="text-xs text-indigo-600 font-semibold mt-0.5">Quản trị viên hệ thống</p>}
                      </div>
                      {/* Profile — only for regular users */}
                      {!isAdmin && (
                        <Link to="/profile" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                          <User size={15} className="text-blue-500" /> Trang cá nhân
                        </Link>
                      )}
                      {/* Admin panel — only for admin */}
                      {isAdmin && (
                        <Link to="/admin" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-indigo-700 hover:bg-indigo-50 transition-colors font-medium">
                          <Shield size={15} className="text-indigo-500" /> Bảng điều khiển
                        </Link>
                      )}
                      <button onClick={() => { logout(); setUserMenuOpen(false); }} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors">
                        <LogOut size={15} /> Đăng xuất
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <button
                  onClick={() => setAuthModal({ open: true, tab: 'login' })}
                  className="px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  Đăng nhập
                </button>
                <button
                  onClick={() => setAuthModal({ open: true, tab: 'register' })}
                  className="px-4 py-2 text-sm font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-sm"
                >
                  Đăng ký
                </button>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-3 px-4 space-y-1">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={`flex items-center px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive(link.to) ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              {link.label}
            </Link>
          ))}
          {!isAdmin && (
            <Link to="/leaderboard" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
              <Trophy size={15} /> Bảng xếp hạng
            </Link>
          )}
          <div className="border-t border-gray-100 pt-2 mt-2">
            {currentUser ? (
              <div className="space-y-1">
                <div className={`px-4 py-2.5 flex items-center gap-3 rounded-xl ${isAdmin ? 'bg-indigo-50' : ''}`}>
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white font-bold ${isAdmin ? 'bg-gradient-to-br from-indigo-600 to-violet-700' : 'bg-gradient-to-br from-blue-500 to-indigo-600'}`}>
                    {isAdmin ? <Shield size={15} /> : currentUser.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{currentUser.name}</p>
                    {isAdmin
                      ? <p className="text-xs text-indigo-600 font-semibold">Quản trị viên</p>
                      : <p className={`text-xs font-medium ${level?.textColor}`}>{level?.badge} {currentUser.points} điểm</p>
                    }
                  </div>
                </div>
                {!isAdmin && (
                  <Link to="/profile" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm text-gray-700 hover:bg-gray-50">
                    <User size={15} /> Trang cá nhân
                  </Link>
                )}
                {isAdmin && (
                  <Link to="/admin" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm text-indigo-700 hover:bg-indigo-50 font-medium">
                    <Shield size={15} /> Bảng điều khiển Admin
                  </Link>
                )}
                <button onClick={() => { logout(); setMenuOpen(false); }} className="w-full flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm text-red-600 hover:bg-red-50">
                  <LogOut size={15} /> Đăng xuất
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <button onClick={() => { setAuthModal({ open: true, tab: 'login' }); setMenuOpen(false); }} className="flex-1 py-2.5 text-sm font-medium text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50">
                  Đăng nhập
                </button>
                <button onClick={() => { setAuthModal({ open: true, tab: 'register' }); setMenuOpen(false); }} className="flex-1 py-2.5 text-sm font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg">
                  Đăng ký
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
