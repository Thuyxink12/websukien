import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, Facebook, Instagram, Youtube, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'motion/react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Vui lòng điền đầy đủ thông tin!');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setSent(true);
      setLoading(false);
      toast.success('Đã gửi tin nhắn thành công! Chúng tôi sẽ liên hệ lại sớm.');
    }, 1000);
  };

  const contacts = [
    { icon: Mail, color: 'bg-blue-100 text-blue-600', label: 'Email', value: 'contact@tevents.vn', sub: 'Phản hồi trong 24 giờ' },
    { icon: Phone, color: 'bg-green-100 text-green-600', label: 'Hotline', value: '0123 456 789', sub: '8:00 - 18:00 (T2-T6)' },
    { icon: MapPin, color: 'bg-red-100 text-red-600', label: 'Địa chỉ', value: '207 Giải Phóng, HN', sub: 'Hai Bà Trưng - ĐH Kinh tế Quốc dân' },
    { icon: Clock, color: 'bg-amber-100 text-amber-600', label: 'Giờ làm việc', value: 'T2 - T7', sub: '08:00 - 17:30' },
  ];

  const faqs = [
    { q: 'Làm thế nào để tích lũy điểm đoàn?', a: 'Đăng ký tham gia sự kiện (+10-25 điểm) hoặc ứng tuyển việc làm (+5 điểm). Điểm được cập nhật tự động sau khi hoàn thành.' },
    { q: 'Tài khoản admin có thể đăng sự kiện không?', a: 'Có, tài khoản admin có đầy đủ quyền: đăng sự kiện, việc làm, tin tức, xử lý báo cáo và quản lý người dùng.' },
    { q: 'Điểm đoàn có được xác nhận với trường không?', a: 'Tevents đang phối hợp với các trường để tích hợp điểm đoàn vào hệ thống quản lý học sinh sinh viên.' },
    { q: 'Tôi quên mật khẩu phải làm sao?', a: 'Vui lòng liên hệ email contact@tevents.vn với tiêu đề "Quên mật khẩu" kèm thông tin tài khoản.' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-black text-gray-800 mb-3">📬 Liên hệ với chúng tôi</h1>
        <p className="text-gray-500 max-w-xl mx-auto">Có câu hỏi hoặc ý kiến đóng góp? Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn!</p>
      </div>

      {/* Contact Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {contacts.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center hover:shadow-md transition-all"
          >
            <div className={`w-12 h-12 ${c.color} rounded-xl flex items-center justify-center mx-auto mb-3`}>
              <c.icon size={22} />
            </div>
            <p className="text-xs text-gray-400 mb-1">{c.label}</p>
            <p className="font-bold text-gray-800 text-sm">{c.value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{c.sub}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
        {/* Form */}
        <div>
          <h2 className="text-xl font-black text-gray-800 mb-6">Gửi tin nhắn</h2>
          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center"
            >
              <CheckCircle size={56} className="text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Tin nhắn đã được gửi!</h3>
              <p className="text-gray-500 text-sm mb-6">Chúng tôi sẽ liên hệ lại với bạn trong vòng 24 giờ làm việc.</p>
              <button
                onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                className="bg-green-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-green-700"
              >
                Gửi tin nhắn khác
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Họ tên *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="Nguyễn Văn A"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="email@example.com"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Chủ đề</label>
                <select
                  value={form.subject}
                  onChange={e => setForm({ ...form, subject: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 bg-white"
                >
                  <option value="">Chọn chủ đề...</option>
                  <option>Hỏi về điểm đoàn</option>
                  <option>Vấn đề kỹ thuật</option>
                  <option>Hợp tác tổ chức sự kiện</option>
                  <option>Đăng tin tuyển dụng</option>
                  <option>Góp ý cải thiện</option>
                  <option>Khác</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tin nhắn *</label>
                <textarea
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  placeholder="Nội dung tin nhắn của bạn..."
                  rows={5}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 resize-none"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-sm disabled:opacity-70"
              >
                {loading ? 'Đang gửi...' : <><Send size={16} /> Gửi tin nhắn</>}
              </button>
            </form>
          )}
        </div>

        {/* FAQs */}
        <div>
          <h2 className="text-xl font-black text-gray-800 mb-6">Câu hỏi thường gặp</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
              >
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 bg-blue-100 text-blue-700 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    Q
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm mb-2">{faq.q}</p>
                    <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Social Media */}
          <div className="mt-8 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white">
            <h3 className="font-bold mb-3">Theo dõi chúng tôi</h3>
            <p className="text-blue-100 text-sm mb-4">Cập nhật sự kiện và tin tức mới nhất qua mạng xã hội</p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, label: 'Facebook', bg: 'bg-white/20 hover:bg-white/30' },
                { icon: Instagram, label: 'Instagram', bg: 'bg-white/20 hover:bg-white/30' },
                { icon: Youtube, label: 'YouTube', bg: 'bg-white/20 hover:bg-white/30' },
              ].map(s => (
                <a key={s.label} href="#" className={`flex items-center gap-2 ${s.bg} px-4 py-2 rounded-xl text-sm font-medium transition-colors`}>
                  <s.icon size={16} /> {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Map placeholder */}
      <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl h-64 flex items-center justify-center text-gray-400 border border-gray-200">
        <div className="text-center">
          <MapPin size={40} className="mx-auto mb-3 opacity-50" />
          <p className="font-semibold">207 Giải Phóng, Hai Bà Trưng, Hà Nội</p>
          <p className="text-sm opacity-70 mt-1">ĐH Kinh tế Quốc dân - Bản đồ vị trí văn phòng Tevents</p>
        </div>
      </div>
    </div>
  );
}