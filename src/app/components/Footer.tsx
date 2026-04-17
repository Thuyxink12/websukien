import { Link } from 'react-router';
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin, Star } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-black text-lg">T</span>
              </div>
              <span className="text-xl font-black text-white">Tevents</span>
            </div>
            <p className="text-sm text-gray-400 mb-4 leading-relaxed">
              Nền tảng kết nối sự kiện và việc làm cho học sinh, sinh viên Việt Nam. Tích lũy điểm đoàn, phát triển bản thân!
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors">
                <Facebook size={15} />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 hover:bg-pink-600 rounded-lg flex items-center justify-center transition-colors">
                <Instagram size={15} />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 hover:bg-red-600 rounded-lg flex items-center justify-center transition-colors">
                <Youtube size={15} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Khám phá</h4>
            <ul className="space-y-2 text-sm">
              {[
                { to: '/', label: 'Trang chủ' },
                { to: '/events', label: 'Sự kiện' },
                { to: '/jobs', label: 'Việc làm' },
                { to: '/news', label: 'Tin tức' },
                { to: '/leaderboard', label: 'Bảng xếp hạng' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-blue-400 transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Hỗ trợ</h4>
            <ul className="space-y-2 text-sm">
              {['Câu hỏi thường gặp', 'Hướng dẫn tích điểm', 'Điều khoản sử dụng', 'Chính sách bảo mật', 'Liên hệ hỗ trợ'].map(item => (
                <li key={item}>
                  <a href="#" className="hover:text-blue-400 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Liên hệ</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={15} className="text-blue-400 mt-0.5 shrink-0" />
                <span>207 Giải Phóng, Hai Bà Trưng, Hà Nội (ĐH Kinh tế Quốc dân)</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={15} className="text-blue-400 shrink-0" />
                <a href="mailto:contact@tevents.vn" className="hover:text-blue-400 transition-colors">contact@tevents.vn</a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={15} className="text-blue-400 shrink-0" />
                <span>0123 456 789</span>
              </li>
            </ul>
            <div className="mt-4 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 border border-blue-500/30 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <Star size={14} className="text-amber-400" />
                <span className="text-xs font-semibold text-white">Điểm đoàn</span>
              </div>
              <p className="text-xs text-gray-400">Tham gia sự kiện & việc làm để tích lũy điểm đoàn và leo lên bảng xếp hạng!</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-500">
          <p>© 2025 Tevents. Được phát triển bởi Đoàn Thanh niên.</p>
          <p>Được xây dựng với ❤️ cho sinh viên Việt Nam</p>
        </div>
      </div>
    </footer>
  );
}