import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'admin' | 'user';

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  role: UserRole;
  points: number;
  school: string;
  major: string;
  avatar?: string;
  createdAt: string;
}

export interface Event {
  id: string;
  img: string;
  category: string;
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

const LEVELS: Level[] = [
  { id: 'level1', levelName: 'Đoàn viên', minPoints: 0, badge: '🌱', color: 'bg-green-100', textColor: 'text-green-700' },
  { id: 'level2', levelName: 'Đoàn viên Tích cực', minPoints: 20, badge: '⭐', color: 'bg-blue-100', textColor: 'text-blue-700' },
  { id: 'level3', levelName: 'Đoàn viên Xuất sắc', minPoints: 50, badge: '🏅', color: 'bg-purple-100', textColor: 'text-purple-700' },
  { id: 'level4', levelName: 'Bí thư Chi đoàn', minPoints: 100, badge: '🥇', color: 'bg-orange-100', textColor: 'text-orange-700' },
  { id: 'level5', levelName: 'Cán bộ Đoàn', minPoints: 200, badge: '🏆', color: 'bg-red-100', textColor: 'text-red-700' },
];

const INITIAL_USERS: User[] = [
  {
    id: 'admin1',
    email: 'admin@admin',
    password: 'admin',
    name: 'Admin Tevents',
    role: 'admin',
    points: 9999,
    school: 'ĐH Kinh tế Quốc dân',
    major: 'Quản trị hệ thống',
    createdAt: '2024-01-01',
  },
  {
    id: 'u_thuy',
    email: 'thuy@neu',
    password: '123456',
    name: 'Vũ Thị Thủy',
    role: 'user',
    points: 8,
    school: 'ĐH Kinh tế Quốc dân',
    major: 'Công nghệ thông tin ',
    createdAt: '2025-02-10',
  },
  { id: 'u1', email: 'minh.anh@neu.edu.vn', password: '123456', name: 'Nguyễn Minh Anh', role: 'user', points: 48, school: 'ĐH Kinh tế Quốc dân', major: 'Tài chính - Ngân hàng', createdAt: '2024-09-05' },
  { id: 'u2', email: 'tran.linh@neu.edu.vn', password: '123456', name: 'Trần Thúy Linh', role: 'user', points: 35, school: 'ĐH Kinh tế Quốc dân', major: 'Marketing', createdAt: '2024-09-10' },
  { id: 'u3', email: 'le.hieu@neu.edu.vn', password: '123456', name: 'Lê Quốc Hiếu', role: 'user', points: 30, school: 'ĐH Kinh tế Quốc dân', major: 'Quản trị Kinh doanh', createdAt: '2024-10-01' },
  { id: 'u4', email: 'pham.mai@neu.edu.vn', password: '123456', name: 'Phạm Thị Mai', role: 'user', points: 25, school: 'ĐH Kinh tế Quốc dân', major: 'Kinh tế Quốc tế', createdAt: '2024-10-15' },
  { id: 'u5', email: 'hoang.duc@neu.edu.vn', password: '123456', name: 'Hoàng Đức Mạnh', role: 'user', points: 20, school: 'ĐH Kinh tế Quốc dân', major: 'Luật Kinh tế', createdAt: '2024-11-01' },
  { id: 'u6', email: 'vu.trang@neu.edu.vn', password: '123456', name: 'Vũ Phương Trang', role: 'user', points: 15, school: 'ĐH Kinh tế Quốc dân', major: 'Thống kê Kinh tế', createdAt: '2024-11-20' },
  { id: 'u7', email: 'bui.son@neu.edu.vn', password: '123456', name: 'Bùi Thanh Sơn', role: 'user', points: 10, school: 'ĐH Kinh tế Quốc dân', major: 'Hệ thống Thông tin Quản lý', createdAt: '2024-12-01' },
  { id: 'u8', email: 'dinh.lan@neu.edu.vn', password: '123456', name: 'Đinh Khánh Lan', role: 'user', points: 5, school: 'ĐH Kinh tế Quốc dân', major: 'Logistics & Quản lý Chuỗi cung ứng', createdAt: '2025-01-05' },
];

const INITIAL_EVENTS: Event[] = [
  {
    id: 'ev1',
    img: 'https://images.unsplash.com/photo-1646579886135-068c73800308?w=1200&q=85',
    category: 'Học thuật',
    name: 'Hội thảo Kỹ năng Mềm cho Sinh viên NEU 2025',
    address: '207 Giải Phóng, Hai Bà Trưng, Hà Nội (Hội trường A - ĐH Kinh tế Quốc dân)',
    hours: 4,
    datetime: '2025-04-20T08:30',
    description: 'Hội thảo kỹ năng mềm là chương trình thường niên do Đoàn trường ĐH Kinh tế Quốc dân phối hợp cùng các doanh nghiệp đối tác tổ chức. Chương trình tập trung vào việc trang bị và nâng cao các kỹ năng thiết yếu cho sinh viên trong bối cảnh thị trường lao động ngày càng cạnh tranh.',
    schedule: `08:30 - Đón tiếp đại biểu, đăng ký tham dự\n09:00 - Khai mạc hội thảo, giới thiệu diễn giả\n09:30 - Chuyên đề 1: "Kỹ năng giao tiếp và thuyết trình hiệu quả"\n10:30 - Nghỉ giải lao, giao lưu kết nối\n10:45 - Chuyên đề 2: "Kỹ năng làm việc nhóm và quản lý xung đột"\n11:45 - Thảo luận nhóm và Q&A\n12:00 - Bế mạc, trao chứng chỉ tham dự`,
    requirements: 'Sinh viên ĐH Kinh tế Quốc dân từ năm 1 đến năm 4. Đăng ký trước qua hệ thống Tevents. Mang theo thẻ sinh viên khi tham dự.',
    benefits: 'Nhận chứng chỉ tham dự hội thảo. Được cộng +5 điểm đoàn. Cơ hội kết nối với các doanh nghiệp. Tài liệu hội thảo miễn phí.',
    contact: 'Ban Tổ chức - Đoàn trường NEU\nHotline: 024 3628 6512 (ext. 105)\nEmail: doantneu@neu.edu.vn',
    maxAttendees: 200,
    registeredCount: 87,
    pointsReward: 5,
    createdBy: 'admin1',
  },
  {
    id: 'ev2',
    img: 'https://images.unsplash.com/photo-1608306448197-e83633f1261c?w=1200&q=85',
    category: 'Thể thao',
    name: 'Giải Thể thao Sinh viên NEU - Kỷ niệm 95 năm Đoàn TNCS Hồ Chí Minh',
    address: '207 Giải Phóng, Hai Bà Trưng, Hà Nội (Sân thể thao ĐH Kinh tế Quốc dân)',
    hours: 8,
    datetime: '2025-05-10T07:00',
    description: 'Giải Thể thao Sinh viên NEU 2025 được tổ chức nhân dịp kỷ niệm 95 năm thành lập Đoàn TNCS Hồ Chí Minh (26/3/1931 – 26/3/2026). Đây là dịp để sinh viên NEU thể hiện tinh thần thể thao, rèn luyện sức khoẻ và phát huy tinh thần đoàn kết của tuổi trẻ Việt Nam.',
    schedule: `07:00 - Đăng ký tham dự, khởi động\n07:30 - Lễ khai mạc, chào cờ kỷ niệm 95 năm Đoàn TNCS Hồ Chí Minh\n08:00 - Vòng loại: Bóng đá mini, Cầu lông, Bóng bàn\n11:30 - Nghỉ trưa\n13:30 - Bán kết các môn\n15:30 - Chung kết và trao giải\n17:00 - Bế mạc, văn nghệ chào mừng 95 năm Đoàn`,
    requirements: 'Sinh viên đang học tại ĐH Kinh tế Quốc dân. Đăng ký theo đội (5-11 người tùy môn) hoặc cá nhân. Mang theo thẻ sinh viên.',
    benefits: 'Cộng +5 điểm đoàn. Giải thưởng cho top 3 mỗi môn. Huy chương, cúp lưu niệm. Áo đồng phục kỷ niệm 95 năm Đoàn miễn phí.',
    contact: 'Ban Thể thao - Hội Sinh viên NEU\nHotline: 024 3628 6512 (ext. 108)\nEmail: tdtt@neu.edu.vn',
    maxAttendees: 500,
    registeredCount: 120,
    pointsReward: 5,
    createdBy: 'admin1',
  },
  {
    id: 'ev3',
    img: '/public/image/vannghe.jpg',
    category: 'Văn nghệ',
    name: 'Đêm Gala Văn nghệ NEU - "Ký ức Giải Phóng"',
    address: '207 Giải Phóng, Hai Bà Trưng, Hà Nội (Hội trường Lớn - ĐH Kinh tế Quốc dân)',
    hours: 3,
    datetime: '2025-04-25T18:30',
    description: 'Đêm Gala Văn nghệ "Ký ức Giải Phóng" là chương trình nghệ thuật đặc sắc kỷ niệm 50 năm Ngày Giải phóng miền Nam (30/4/1975 - 30/4/2025). Chương trình quy tụ hơn 200 sinh viên NEU tham gia biểu diễn với các tiết mục ca nhạc, múa, kịch ngắn.',
    schedule: `18:00 - Đón khách, ổn định chỗ ngồi\n18:30 - Khai mạc, lời chào từ Ban Giám hiệu\n18:45 - Phần 1: "Những năm tháng không quên"\n19:30 - Phần 2: "Hành trình thống nhất"\n20:15 - Phần 3: "Việt Nam hôm nay"\n21:00 - Trao giải Văn nghệ sĩ xuất sắc NEU 2025\n21:30 - Kết thúc`,
    requirements: 'Mở cửa tự do cho toàn bộ sinh viên NEU và khách mời. Đăng ký trước để nhận vé ưu tiên. Trang phục lịch sự.',
    benefits: 'Cộng +3 điểm đoàn khi tham dự. Trải nghiệm đêm nghệ thuật miễn phí. Cơ hội giao lưu với nghệ sĩ và sinh viên tài năng.',
    contact: 'Ban Văn hóa Văn nghệ - Đoàn trường NEU\nHotline: 024 3628 6512 (ext. 106)\nEmail: vhvn@neu.edu.vn',
    maxAttendees: 800,
    registeredCount: 645,
    pointsReward: 3,
    createdBy: 'admin1',
  },
  {
    id: 'ev4',
    img: 'https://images.unsplash.com/photo-1761666508658-381c63e409fb?w=1200&q=85',
    category: 'Tình nguyện',
    name: 'Chiến dịch Mùa hè Xanh NEU 2025 - Về với vùng cao',
    address: 'Huyện Bắc Hà, Tỉnh Lào Cai (Khởi hành từ 207 Giải Phóng, HN)',
    hours: 10,
    datetime: '2025-06-20T05:30',
    description: 'Chiến dịch Mùa hè Xanh NEU 2025 với chủ đề "Về với vùng cao - Gieo mầm hy vọng". Đây là hành trình ý nghĩa đến huyện Bắc Hà, Lào Cai để tình nguyện viên NEU đóng góp sức trẻ vào công cuộc xây dựng nông thôn mới.',
    schedule: `05:30 - Tập trung tại trường, xuất phát\n12:00 - Đến huyện Bắc Hà, ăn trưa\n14:00 - Gặp gỡ chính quyền địa phương\n5 ngày tiếp theo: Dạy học, khám sức khỏe, xây dựng công trình\nNgày cuối: Tổng kết, về HN`,
    requirements: 'Sinh viên NEU năm 1-3, đủ sức khỏe. Tự túc chi phí đi lại. Cam kết 7 ngày (20-26/6/2025).',
    benefits: 'Cộng +5 điểm đoàn. Chứng nhận tình nguyện viên Mùa hè Xanh NEU. Bảo hiểm tai nạn trong suốt chuyến đi.',
    contact: 'Ban Tình nguyện - Hội Sinh viên NEU\nHotline: 0912 345 678\nEmail: tinhnguyen@neu.edu.vn',
    maxAttendees: 100,
    registeredCount: 67,
    pointsReward: 5,
    createdBy: 'admin1',
  },
  {
    id: 'ev5',
    img: 'https://images.unsplash.com/photo-1674981553201-030ae7868883?w=1200&q=85',
    category: 'Học thuật',
    name: 'Cuộc thi Ý tưởng Khởi nghiệp NEU Startup Contest 2025',
    address: '207 Giải Phóng, Hai Bà Trưng, Hà Nội (Hội trường B - ĐH Kinh tế Quốc dân)',
    hours: 6,
    datetime: '2025-05-25T08:00',
    description: 'NEU Startup Contest 2025 với chủ đề "Kinh tế xanh - Tương lai bền vững". Cuộc thi tìm kiếm những ý tưởng kinh doanh sáng tạo, khả thi và đóng góp cho sự phát triển bền vững của Việt Nam.',
    schedule: `08:00 - Đăng ký, ổn định\n08:30 - Khai mạc và giới thiệu ban giám khảo\n09:00 - Các đội thuyết trình ý tưởng\n12:00 - Nghỉ trưa\n13:30 - Vòng phản biện với hội đồng chuyên gia\n15:30 - Hội đồng chấm điểm\n16:30 - Công bố kết quả và trao giải`,
    requirements: 'Sinh viên NEU, thi đấu theo đội (2-5 thành viên). Nộp hồ sơ trước 15/05/2025.',
    benefits: 'Cộng +5 điểm đoàn. Giải nhất: 10.000.000đ. Giải nhì: 5.000.000đ. Giải ba: 2.000.000đ.',
    contact: 'Viện Quản trị Kinh doanh - NEU\nHotline: 024 3628 6512 (ext. 210)\nEmail: khoinghiep@neu.edu.vn',
    maxAttendees: 300,
    registeredCount: 189,
    pointsReward: 5,
    createdBy: 'admin1',
  },
];

const INITIAL_JOBS: Job[] = [
  {
    id: 'j1',
    img: 'https://images.unsplash.com/photo-1646579886135-068c73800308?w=800&q=80',
    name: 'Cộng tác viên Ban Tổ chức Lễ Tốt nghiệp NEU 2025',
    company: 'Đoàn trường ĐH Kinh tế Quốc dân',
    location: '207 Giải Phóng, Hai Bà Trưng, Hà Nội',
    targetAudience: 'Sinh viên NEU từ năm 1 đến năm 3',
    type: 'Cộng tác viên',
    salary: 'Hỗ trợ 200.000đ/buổi + +5 điểm đoàn',
    description: 'Lễ Tốt nghiệp ĐH Kinh tế Quốc dân năm 2025 là sự kiện trọng đại với hơn 3.000 tân cử nhân. Ban Tổ chức đang tuyển CTV nhiệt tình, trách nhiệm để hỗ trợ tổ chức thành công sự kiện lớn này.',
    responsibilities: 'Hướng dẫn, đón tiếp tân cử nhân và phụ huynh\nBố trí chỗ ngồi theo sơ đồ\nHỗ trợ chụp ảnh kỷ niệm\nQuản lý khu vực được giao\nPhối hợp với MC và BTC',
    requirements: 'Sinh viên NEU năm 1, 2, 3\nNgoại hình tươm tất, giao tiếp tốt\nNhiệt tình, trách nhiệm\nTham gia tập huấn 2 buổi trước ngày lễ\nTham gia đầy đủ từ 6:00 - 18:00 ngày 14/06/2025',
    benefits: 'Hỗ trợ 200.000đ/ngày\nCộng +5 điểm đoàn\nÁo đồng phục CTV\nChứng nhận có dấu đỏ của Đoàn trường\nBữa ăn trong ngày',
    contact: 'Anh/chị Hoàng Văn Minh - Trưởng ban Sự kiện\nHotline: 0987 654 321\nEmail: sukien@neu.edu.vn',
    deadline: '2025-05-31',
    pointsReward: 5,
    createdBy: 'admin1',
  },
  {
    id: 'j2',
    img: 'https://images.unsplash.com/photo-1761666508658-381c63e409fb?w=800&q=80',
    name: 'Cộng tác viên Chương trình Tuần lễ Chào đón Tân sinh viên K67',
    company: 'Hội Sinh viên ĐH Kinh tế Quốc dân',
    location: '207 Giải Phóng, Hai Bà Trưng, Hà Nội',
    targetAudience: 'Sinh viên NEU năm 2, 3, 4',
    type: 'Cộng tác viên',
    salary: 'Không hỗ trợ tiền + +3 điểm đoàn và nhiều phần quà',
    description: 'Tuần lễ Chào đón Tân sinh viên là chương trình thường niên ý nghĩa nhất của Hội Sinh viên NEU, giúp K67 làm quen với môi trường đại học, kết bạn và tìm hiểu về Đoàn - Hội.',
    responsibilities: 'Thiết kế trò chơi giao lưu cho tân sinh viên\nHướng dẫn tân sinh viên tham quan khuôn viên\nTổ chức giới thiệu CLB, Đoàn - Hội\nChụp ảnh và quay video tư liệu',
    requirements: 'Sinh viên NEU năm 2, 3, 4\nNhiệt tình, yêu thích làm việc với người mới\nTham gia 3 buổi tập huấn trước chương trình\nSẵn sàng cả tuần từ 8-11/09/2025',
    benefits: 'Cộng +3 điểm đoàn\nÁo đồng phục CTV\nChứng nhận của Hội Sinh viên\nKết nối bạn bè toàn trường',
    contact: 'Chị Lê Thị Phương Anh - Chủ tịch HSV NEU\nHotline: 0976 543 210\nEmail: hoisinhvien@neu.edu.vn',
    deadline: '2025-08-31',
    pointsReward: 3,
    createdBy: 'admin1',
  },
  {
    id: 'j3',
    img: 'https://images.unsplash.com/photo-1737574107736-9e02ca5d5387?w=800&q=80',
    name: 'Cộng tác viên Ngày hội Việc làm NEU Job Fair 2025',
    company: 'Trung tâm Hỗ trợ Sinh viên - ĐH Kinh tế Quốc dân',
    location: '207 Giải Phóng, Hai Bà Trưng, Hà Nội',
    targetAudience: 'Sinh viên NEU từ năm 1 đến năm 4',
    type: 'Cộng tác viên',
    salary: 'Hỗ trợ 150.000đ/ngày + +5 điểm đoàn',
    description: 'NEU Job Fair 2025 là hội chợ việc làm lớn nhất tại ĐH Kinh tế Quốc dân với hơn 100 doanh nghiệp hàng đầu, dự kiến thu hút hơn 5.000 lượt sinh viên tham dự.',
    responsibilities: 'Đón tiếp và hướng dẫn doanh nghiệp thiết lập gian hàng\nHỗ trợ sinh viên đăng ký tại gian hàng\nQuản lý khu vực được giao\nHỗ trợ workshop, seminar\nChụp ảnh tư liệu sự kiện',
    requirements: 'Ngoại hình tươm tất, tác phong chuyên nghiệp\nGiao tiếp tốt, tiếng Anh cơ bản là lợi thế\nCam kết cả 2 ngày (15-16/11/2025)',
    benefits: 'Hỗ trợ 300.000đ (150K × 2 ngày)\nCộng +5 điểm đoàn\nGặp gỡ 100+ doanh nghiệp\nCV được ưu tiên tại các gian hàng\nChứng nhận CTV',
    contact: 'Trung tâm Hỗ trợ Sinh viên - NEU\nHotline: 024 3628 6512 (ext. 120)\nEmail: htsinvien@neu.edu.vn',
    deadline: '2025-10-31',
    pointsReward: 5,
    createdBy: 'admin1',
  },
  {
    id: 'j4',
    img: 'https://images.unsplash.com/photo-1762330463209-825488c52272?w=800&q=80',
    name: 'Cộng tác viên Ban Truyền thông - Kỷ niệm 65 năm NEU',
    company: 'Ban Truyền thông Đoàn trường ĐH Kinh tế Quốc dân',
    location: '207 Giải Phóng, Hà Nội (Online + Offline)',
    targetAudience: 'Sinh viên NEU có kỹ năng thiết kế, quay phim, viết lách',
    type: 'Cộng tác viên',
    salary: 'Không hỗ trợ tiền + +3 điểm đoàn và thưởng sản phẩm nổi bật',
    description: 'Nhân kỷ niệm 65 năm thành lập NEU (1959-2025), Ban Truyền thông tuyển CTV thực hiện sản phẩm truyền thông đặc biệt: video kỷ niệm, ấn phẩm thiết kế, bài viết lịch sử.',
    responsibilities: 'Sản xuất nội dung fanpage Đoàn trường (bài viết, ảnh, video reels)\nThiết kế ấn phẩm kỷ niệm 65 năm\nQuay phim, dựng phim video kỷ niệm\nPhỏng vấn thầy cô, cựu sinh viên',
    requirements: 'Có kỹ năng: Thiết kế (Photoshop/Canva), Quay phim (Premiere/CapCut), Viết nội dung hoặc Quản lý MXH\nCó portfolio là lợi thế\nHoạt động từ 01/04 - 30/06/2025',
    benefits: 'Cộng +3 điểm đoàn\nSản phẩm đăng trên kênh 50.000+ follower\nGiải thưởng 500K - 2 triệu cho sản phẩm xuất sắc\nXây dựng portfolio thực tế chất lượng cao',
    contact: 'Ban Truyền thông Đoàn trường NEU\nHotline: 0901 234 567\nEmail: truyenthong@neu.edu.vn',
    deadline: '2025-03-31',
    pointsReward: 3,
    createdBy: 'admin1',
  },
  {
    id: 'j5',
    img: 'https://images.unsplash.com/photo-1674981553201-030ae7868883?w=800&q=80',
    name: 'Cộng tác viên Diễn đàn Sinh viên với Doanh nghiệp NEU Forum',
    company: 'Khoa Quản trị Kinh doanh - ĐH Kinh tế Quốc dân',
    location: '207 Giải Phóng, Hai Bà Trưng, Hà Nội',
    targetAudience: 'Sinh viên NEU từ năm 2, ưu tiên ngành Quản trị, Marketing',
    type: 'Cộng tác viên',
    salary: 'Hỗ trợ 100.000đ/buổi + +5 điểm đoàn',
    description: 'NEU Forum 2025 - Diễn đàn đối thoại trực tiếp giữa sinh viên NEU với lãnh đạo tập đoàn và doanh nghiệp hàng đầu. Kết nối cơ hội thực tập, việc làm và học hỏi kinh nghiệm từ CEO, Giám đốc điều hành.',
    responsibilities: 'Hỗ trợ đăng ký và check-in cho sinh viên\nTổng hợp câu hỏi gửi đến diễn giả\nGhi chép nội dung các buổi đối thoại\nHỗ trợ logistics: nước uống, tài liệu, thiết bị\nDẫn chương trình phiên thảo luận nhỏ',
    requirements: 'Sinh viên NEU năm 2 trở lên\nGiao tiếp tốt, tiếng Anh giao tiếp được\nSẵn sàng 5 buổi diễn đàn (tháng 5-7/2025)',
    benefits: 'Hỗ trợ 500.000đ (100K × 5 buổi)\nCộng +5 điểm đoàn\nGặp CEO và lãnh đạo doanh nghiệp lớn\nCơ hội được giới thiệu thực tập\nChứng nhận CTV Khoa QTKD',
    contact: 'Khoa Quản trị Kinh doanh - NEU\nHotline: 024 3628 6512 (ext. 305)\nEmail: qtkd@neu.edu.vn',
    deadline: '2025-04-30',
    pointsReward: 5,
    createdBy: 'admin1',
  },
];

const INITIAL_NEWS: NewsItem[] = [
  {
    id: 'n1',
    tag: 'Điểm Đoàn',
    title: 'Hướng dẫn chi tiết cách tích lũy điểm đoàn và lên cấp trên Tevents',
    content: `Hệ thống điểm đoàn trên Tevents được xây dựng nhằm ghi nhận và khuyến khích sự tham gia tích cực của đoàn viên sinh viên ĐH Kinh tế Quốc dân.\n\n🎯 CÁC CÁCH TÍCH LŨY ĐIỂM ĐOÀN\n\nTham gia sự kiện: Mỗi sự kiện bạn đăng ký sẽ mang lại từ 3 đến 5 điểm đoàn tùy theo tính chất của sự kiện.\n\nỨng tuyển CTV: Mỗi lần ứng tuyển vị trí CTV và được chấp nhận sẽ nhận được từ 3 đến 5 điểm đoàn.\n\n📊 HỆ THỐNG CẤP BẬC\n\n🌱 Đoàn viên (0-19 điểm)\n⭐ Đoàn viên Tích cực (20-49 điểm)\n🏅 Đoàn viên Xuất sắc (50-99 điểm)\n🥇 Bí thư Chi đoàn (100-199 điểm)\n🏆 Cán bộ Đoàn (200+ điểm)\n\nHãy bắt đầu tích lũy điểm ngay hôm nay!`,
    img: 'https://images.unsplash.com/photo-1646579886135-068c73800308?w=1200&q=85',
    author: 'Ban Biên tập Tevents',
    createdAt: '2025-03-20',
  },
  {
    id: 'n2',
    tag: 'Sự kiện',
    title: 'NEU kỷ niệm 65 năm thành lập: Hàng loạt sự kiện đặc biệt trong năm 2025',
    content: `Năm 2025 đánh dấu cột mốc đặc biệt khi ĐH Kinh tế Quốc dân bước sang tuổi 65 (1959-2025). Để kỷ niệm dấu mốc lịch sử này, Đoàn trường và Ban Giám hiệu tổ chức hàng loạt sự kiện đặc sắc.\n\n📅 LỊCH CÁC SỰ KIỆN KỶ NIỆM 65 NĂM\n\nTháng 4/2025:\n• Đêm Gala Văn nghệ "Ký ức Giải Phóng" - 25/4\n• Hội thảo Kỹ năng Mềm thường niên - 20/4\n\nTháng 5/2025:\n• Giải Thể thao Sinh viên NEU - 10/5\n• NEU Startup Contest 2025 - 25/5\n\nTháng 6/2025:\n• Lễ Tốt nghiệp kỷ niệm 65 năm - 14/6\n• Chiến dịch Mùa hè Xanh NEU - 20/6\n\nTất cả có thể đăng ký qua hệ thống Tevents để tích lũy điểm đoàn!`,
    img: 'https://images.unsplash.com/photo-1761666508658-381c63e409fb?w=1200&q=85',
    author: 'Phòng Công tác Sinh viên NEU',
    createdAt: '2025-03-22',
  },
  {
    id: 'n3',
    tag: 'Việc làm',
    title: 'Tevents mở rộng danh sách CTV: Cơ hội tích điểm đoàn từ các chương trình sự kiện trường',
    content: `Trong học kỳ II năm học 2024-2025, Tevents công bố danh sách nhiều vị trí CTV cho các chương trình sự kiện lớn.\n\n💼 CÁC VỊ TRÍ CTV ĐANG TUYỂN\n\n1. CTV Ban Tổ chức Lễ Tốt nghiệp NEU 2025 (+5 điểm)\n2. CTV Tuần lễ Chào đón Tân sinh viên K67 (+3 điểm)\n3. CTV Ngày hội Việc làm NEU Job Fair 2025 (+5 điểm)\n4. CTV Ban Truyền thông Kỷ niệm 65 năm NEU (+3 điểm)\n5. CTV Diễn đàn Sinh viên với Doanh nghiệp (+5 điểm)\n\n⭐ TẠI SAO NÊN ĐĂNG KÝ LÀM CTV?\n\n• Phát triển kỹ năng tổ chức sự kiện thực tế\n• Mở rộng mạng lưới quan hệ\n• Thêm kinh nghiệm cho CV\n• Nhận chứng chỉ từ Đoàn trường/Hội Sinh viên\n\nHãy ứng tuyển ngay!`,
    img: 'https://images.unsplash.com/photo-1737574107736-9e02ca5d5387?w=1200&q=85',
    author: 'Ban Tuyển dụng Tevents',
    createdAt: '2025-03-25',
  },
  {
    id: 'n4',
    tag: 'Kỹ năng',
    title: '7 kỹ năng sinh viên NEU cần có để nổi bật trong môi trường doanh nghiệp',
    content: `Với sự cạnh tranh ngày càng gay gắt, sinh viên ĐH Kinh tế Quốc dân cần trang bị những kỹ năng thiết yếu.\n\n1. KỸ NĂNG PHÂN TÍCH SỐ LIỆU\nThành thạo Excel nâng cao, Python cơ bản, Power BI.\n\n2. KỸ NĂNG THUYẾT TRÌNH VÀ GIAO TIẾP\nTham gia hội thảo, cuộc thi thuyết trình để rèn luyện.\n\n3. TƯ DUY PHẢN BIỆN\nPhân tích vấn đề đa chiều, đề xuất giải pháp sáng tạo.\n\n4. KỸ NĂNG LÀM VIỆC NHÓM\nTích cực tham gia CLB và dự án nhóm.\n\n5. TIẾNG ANH THƯƠNG MẠI\nIELTS 6.5+ hoặc TOEIC 750+ là yêu cầu cơ bản.\n\n6. QUẢN LÝ THỜI GIAN\nCân bằng học tập, hoạt động ngoại khóa và cuộc sống.\n\n7. NETWORKING\nKết nối với thầy cô, doanh nhân qua các sự kiện trên Tevents!\n\nTất cả kỹ năng trên đều có thể rèn luyện qua các sự kiện và CTV trên Tevents.`,
    img: 'https://images.unsplash.com/photo-1762330463209-825488c52272?w=1200&q=85',
    author: 'Chuyên gia Tư vấn Tevents',
    createdAt: '2025-03-28',
  },
  {
    id: 'n5',
    tag: 'Học thuật',
    title: 'Tevents ra mắt tính năng Bảng xếp hạng điểm đoàn',
    content: `Tevents chính thức ra mắt tính năng Bảng xếp hạng điểm đoàn - nơi đoàn viên NEU có thể xem vị thứ và thi đua lành mạnh.\n\n🏆 BẢNG XẾP HẠNG HOẠT ĐỘNG NHƯ THẾ NÀO?\n\nBảng xếp hạng hiển thị tất cả đoàn viên đăng ký trên Tevents, xếp theo tổng điểm đoàn từ cao đến thấp. Điểm cập nhật ngay sau mỗi lần đăng ký thành công.\n\n📊 THÔNG TIN HIỂN THỊ\n\n• Thứ hạng tổng thể\n• Tên và ngành học\n• Cấp bậc đoàn viên\n• Tổng điểm đoàn\n\n🎁 PHẦN THƯỞNG CUỐI KỲ\n\n• Top 1: Bằng khen + 500.000đ\n• Top 2-3: Giấy khen + 300.000đ\n• Top 4-10: Giấy khen Đoàn trường\n\nHãy đăng nhập và xem vị thứ của bạn ngay!`,
    img: 'https://images.unsplash.com/photo-1607971422532-73f9d45d7a47?w=1200&q=85',
    author: 'Ban Kỹ thuật Tevents',
    createdAt: '2025-03-29',
  },
];

const INITIAL_REGISTRATIONS: Registration[] = [
  { id: 'r1', userId: 'u1', eventId: 'ev1', datetime: '2025-03-15', pointsEarned: 5 },
  { id: 'r2', userId: 'u1', eventId: 'ev2', datetime: '2025-03-16', pointsEarned: 5 },
  { id: 'r3', userId: 'u2', eventId: 'ev1', datetime: '2025-03-17', pointsEarned: 5 },
  { id: 'r4', userId: 'u2', eventId: 'ev3', datetime: '2025-03-18', pointsEarned: 3 },
  { id: 'r5', userId: 'u3', eventId: 'ev4', datetime: '2025-03-19', pointsEarned: 5 },
  { id: 'r6', userId: 'u_thuy', eventId: 'ev3', datetime: '2025-03-20', pointsEarned: 3 },
  { id: 'r7', userId: 'u_thuy', eventId: 'ev1', datetime: '2025-03-22', pointsEarned: 5 },
];

const INITIAL_JOB_APPS: JobApplication[] = [
  { id: 'ja1', userId: 'u1', jobId: 'j1', datetime: '2025-03-20', pointsEarned: 5 },
  { id: 'ja2', userId: 'u2', jobId: 'j2', datetime: '2025-03-21', pointsEarned: 3 },
  { id: 'ja3', userId: 'u3', jobId: 'j3', datetime: '2025-03-22', pointsEarned: 5 },
];

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch { }
}

interface AppContextType {
  currentUser: User | null;
  login: (email: string, password: string) => { success: boolean; message: string };
  logout: () => void;
  register: (data: { email: string; password: string; name: string; school: string; major: string }) => { success: boolean; message: string };
  users: User[];
  events: Event[];
  jobs: Job[];
  news: NewsItem[];
  registrations: Registration[];
  jobApplications: JobApplication[];
  reports: Report[];
  levels: Level[];
  addEvent: (event: Omit<Event, 'id' | 'createdBy' | 'registeredCount'>) => void;
  updateEvent: (id: string, data: Partial<Event>) => void;
  deleteEvent: (id: string) => void;
  registerEvent: (eventId: string) => { success: boolean; message: string };
  isEventRegistered: (eventId: string) => boolean;
  addJob: (job: Omit<Job, 'id' | 'createdBy'>) => void;
  updateJob: (id: string, data: Partial<Job>) => void;
  deleteJob: (id: string) => void;
  applyJob: (jobId: string, coverLetter?: string) => { success: boolean; message: string };
  isJobApplied: (jobId: string) => boolean;
  addNews: (newsItem: Omit<NewsItem, 'id' | 'author' | 'createdAt'>) => void;
  updateNews: (id: string, data: Partial<NewsItem>) => void;
  deleteNews: (id: string) => void;
  addReport: (data: Omit<Report, 'id' | 'reporterId' | 'status' | 'createdAt'>) => void;
  resolveReport: (id: string, status: 'resolved' | 'dismissed') => void;
  getUserLevel: (points: number) => Level;
  getLeaderboard: () => User[];
  updateUser: (id: string, data: Partial<User>) => void;
  deleteUser: (id: string) => void;
  authModal: { open: boolean; tab: 'login' | 'register' };
  setAuthModal: (v: { open: boolean; tab: 'login' | 'register' }) => void;
}

// Use a stable context reference stored on globalThis to survive HMR
const CTX_KEY = '__tevents_app_ctx__';
if (!(globalThis as any)[CTX_KEY]) {
  (globalThis as any)[CTX_KEY] = createContext<AppContextType | null>(null);
}
const AppContext: React.Context<AppContextType | null> = (globalThis as any)[CTX_KEY];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[]>(() => loadFromStorage('tevents_users_v2', INITIAL_USERS));
  const [events, setEvents] = useState<Event[]>(() => loadFromStorage('tevents_events_v3', INITIAL_EVENTS));
  const [jobs, setJobs] = useState<Job[]>(() => loadFromStorage('tevents_jobs_v2', INITIAL_JOBS));
  const [news, setNews] = useState<NewsItem[]>(() => loadFromStorage('tevents_news_v2', INITIAL_NEWS));
  const [registrations, setRegistrations] = useState<Registration[]>(() => loadFromStorage('tevents_registrations_v2', INITIAL_REGISTRATIONS));
  const [jobApplications, setJobApplications] = useState<JobApplication[]>(() => loadFromStorage('tevents_jobapps_v2', INITIAL_JOB_APPS));
  const [reports, setReports] = useState<Report[]>(() => loadFromStorage('tevents_reports_v2', []));
  const [currentUser, setCurrentUser] = useState<User | null>(() => loadFromStorage('tevents_currentUser_v2', null));
  const [authModal, setAuthModal] = useState<{ open: boolean; tab: 'login' | 'register' }>({ open: false, tab: 'login' });

  useEffect(() => { saveToStorage('tevents_users_v2', users); }, [users]);
  useEffect(() => { saveToStorage('tevents_events_v3', events); }, [events]);
  useEffect(() => { saveToStorage('tevents_jobs_v2', jobs); }, [jobs]);
  useEffect(() => { saveToStorage('tevents_news_v2', news); }, [news]);
  useEffect(() => { saveToStorage('tevents_registrations_v2', registrations); }, [registrations]);
  useEffect(() => { saveToStorage('tevents_jobapps_v2', jobApplications); }, [jobApplications]);
  useEffect(() => { saveToStorage('tevents_reports_v2', reports); }, [reports]);
  useEffect(() => { saveToStorage('tevents_currentUser_v2', currentUser); }, [currentUser]);

  useEffect(() => {
    if (currentUser) {
      const updatedUser = users.find(u => u.id === currentUser.id);
      if (updatedUser && updatedUser.points !== currentUser.points) {
        setCurrentUser(updatedUser);
      }
    }
  }, [users]);

  const login = (email: string, password: string) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return { success: false, message: 'Email hoặc mật khẩu không đúng!' };
    setCurrentUser(user);
    return { success: true, message: `Chào mừng ${user.name}!` };
  };

  const logout = () => setCurrentUser(null);

  const register = (data: { email: string; password: string; name: string; school: string; major: string }) => {
    if (users.find(u => u.email === data.email)) {
      return { success: false, message: 'Email đã được sử dụng!' };
    }
    const newUser: User = {
      id: `u${Date.now()}`,
      ...data,
      role: 'user',
      points: 0,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    return { success: true, message: 'Đăng ký thành công! Chào mừng bạn đến với Tevents 🎉' };
  };

  const addPoints = (userId: string, points: number) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, points: u.points + points } : u));
    if (currentUser?.id === userId) {
      setCurrentUser(prev => prev ? { ...prev, points: prev.points + points } : null);
    }
  };

  const addEvent = (event: Omit<Event, 'id' | 'createdBy' | 'registeredCount'>) => {
    const newEvent: Event = { ...event, id: `ev${Date.now()}`, createdBy: currentUser?.id || 'admin1', registeredCount: 0 };
    setEvents(prev => [newEvent, ...prev]);
  };
  const updateEvent = (id: string, data: Partial<Event>) => setEvents(prev => prev.map(e => e.id === id ? { ...e, ...data } : e));
  const deleteEvent = (id: string) => { setEvents(prev => prev.filter(e => e.id !== id)); setRegistrations(prev => prev.filter(r => r.eventId !== id)); };

  const registerEvent = (eventId: string) => {
    if (!currentUser) return { success: false, message: 'Vui lòng đăng nhập để đăng ký!' };
    if (registrations.find(r => r.userId === currentUser.id && r.eventId === eventId)) return { success: false, message: 'Bạn đã đăng ký sự kiện này rồi!' };
    const event = events.find(e => e.id === eventId);
    if (!event) return { success: false, message: 'Sự kiện không tồn tại!' };
    if (event.registeredCount >= event.maxAttendees) return { success: false, message: 'Sự kiện đã đủ người tham gia!' };
    const newReg: Registration = { id: `r${Date.now()}`, userId: currentUser.id, eventId, datetime: new Date().toISOString(), pointsEarned: event.pointsReward };
    setRegistrations(prev => [...prev, newReg]);
    setEvents(prev => prev.map(e => e.id === eventId ? { ...e, registeredCount: e.registeredCount + 1 } : e));
    addPoints(currentUser.id, event.pointsReward);
    return { success: true, message: `Đăng ký thành công! Bạn nhận được +${event.pointsReward} điểm đoàn! 🎉` };
  };

  const isEventRegistered = (eventId: string) => {
    if (!currentUser) return false;
    return !!registrations.find(r => r.userId === currentUser.id && r.eventId === eventId);
  };

  const addJob = (job: Omit<Job, 'id' | 'createdBy'>) => {
    const newJob: Job = { ...job, id: `j${Date.now()}`, createdBy: currentUser?.id || 'admin1' };
    setJobs(prev => [newJob, ...prev]);
  };
  const updateJob = (id: string, data: Partial<Job>) => setJobs(prev => prev.map(j => j.id === id ? { ...j, ...data } : j));
  const deleteJob = (id: string) => { setJobs(prev => prev.filter(j => j.id !== id)); setJobApplications(prev => prev.filter(ja => ja.jobId !== id)); };

  const applyJob = (jobId: string, coverLetter?: string) => {
    if (!currentUser) return { success: false, message: 'Vui lòng đăng nhập để ứng tuyển!' };
    if (jobApplications.find(ja => ja.userId === currentUser.id && ja.jobId === jobId)) return { success: false, message: 'Bạn đã ứng tuyển vị trí này rồi!' };
    const job = jobs.find(j => j.id === jobId);
    if (!job) return { success: false, message: 'Vị trí không tồn tại!' };
    const newApp: JobApplication = { id: `ja${Date.now()}`, userId: currentUser.id, jobId, datetime: new Date().toISOString(), pointsEarned: job.pointsReward, coverLetter };
    setJobApplications(prev => [...prev, newApp]);
    addPoints(currentUser.id, job.pointsReward);
    return { success: true, message: `Ứng tuyển thành công! Bạn nhận được +${job.pointsReward} điểm đoàn! 🎉` };
  };

  const isJobApplied = (jobId: string) => {
    if (!currentUser) return false;
    return !!jobApplications.find(ja => ja.userId === currentUser.id && ja.jobId === jobId);
  };

  const addNews = (newsItem: Omit<NewsItem, 'id' | 'author' | 'createdAt'>) => {
    const newNews: NewsItem = { ...newsItem, id: `n${Date.now()}`, author: currentUser?.name || 'Admin Tevents', createdAt: new Date().toISOString().split('T')[0] };
    setNews(prev => [newNews, ...prev]);
  };
  const updateNews = (id: string, data: Partial<NewsItem>) => setNews(prev => prev.map(n => n.id === id ? { ...n, ...data } : n));
  const deleteNews = (id: string) => setNews(prev => prev.filter(n => n.id !== id));

  const addReport = (data: Omit<Report, 'id' | 'reporterId' | 'status' | 'createdAt'>) => {
    if (!currentUser) return;
    const newReport: Report = { ...data, id: `rep${Date.now()}`, reporterId: currentUser.id, status: 'pending', createdAt: new Date().toISOString() };
    setReports(prev => [...prev, newReport]);
  };
  const resolveReport = (id: string, status: 'resolved' | 'dismissed') => setReports(prev => prev.map(r => r.id === id ? { ...r, status } : r));

  const getUserLevel = (points: number): Level => {
    let level = LEVELS[0];
    for (const l of LEVELS) { if (points >= l.minPoints) level = l; }
    return level;
  };

  const getLeaderboard = () => [...users].filter(u => u.role === 'user').sort((a, b) => b.points - a.points);

  const updateUser = (id: string, data: Partial<User>) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...data } : u));
    if (currentUser?.id === id) setCurrentUser(prev => prev ? { ...prev, ...data } : null);
  };
  const deleteUser = (id: string) => { setUsers(prev => prev.filter(u => u.id !== id)); if (currentUser?.id === id) setCurrentUser(null); };

  return (
    <AppContext.Provider value={{
      currentUser, login, logout, register,
      users, events, jobs, news, registrations, jobApplications, reports, levels: LEVELS,
      addEvent, updateEvent, deleteEvent, registerEvent, isEventRegistered,
      addJob, updateJob, deleteJob, applyJob, isJobApplied,
      addNews, updateNews, deleteNews,
      addReport, resolveReport,
      getUserLevel, getLeaderboard, updateUser, deleteUser,
      authModal, setAuthModal,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
