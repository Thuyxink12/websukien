import datetime as dt
import sqlite3

from .db import connect


def _now_date_iso() -> str:
  return dt.date.today().isoformat()


def seed_if_empty() -> None:
  conn = connect()
  try:
    existing = conn.execute("SELECT COUNT(1) as cnt FROM events").fetchone()["cnt"]
    if existing and int(existing) > 0:
      return

    admin_user = (
      "admin1",
      "admin@admin",
      "admin",
      "Admin Tevents",
      "admin",
      9999,
      "ĐH Kinh tế Quốc dân",
      "Quản trị hệ thống",
      None,
      "2024-01-01",
    )
    thuy_user = (
      "u_thuy",
      "thuy@neu",
      "123456",
      "Vũ Thị Thủy",
      "user",
      8,
      "ĐH Kinh tế Quốc dân",
      "Công nghệ thông tin ",
      None,
      "2025-02-10",
    )
    u1_user = (
      "u1",
      "minh.anh@neu.edu.vn",
      "123456",
      "Nguyễn Minh Anh",
      "user",
      48,
      "ĐH Kinh tế Quốc dân",
      "Tài chính - Ngân hàng",
      None,
      "2024-09-05",
    )
    u2_user = (
      "u2",
      "tran.linh@neu.edu.vn",
      "123456",
      "Trần Thúy Linh",
      "user",
      35,
      "ĐH Kinh tế Quốc dân",
      "Marketing",
      None,
      "2024-09-10",
    )

    conn.execute(
      """
      INSERT OR REPLACE INTO users
      (id, email, password, name, role, points, school, major, avatar, createdAt)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      """,
      admin_user,
    )
    conn.execute(
      """
      INSERT OR REPLACE INTO users
      (id, email, password, name, role, points, school, major, avatar, createdAt)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      """,
      thuy_user,
    )
    conn.execute(
      """
      INSERT OR REPLACE INTO users
      (id, email, password, name, role, points, school, major, avatar, createdAt)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      """,
      u1_user,
    )
    conn.execute(
      """
      INSERT OR REPLACE INTO users
      (id, email, password, name, role, points, school, major, avatar, createdAt)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      """,
      u2_user,
    )

    events = [
      (
        "ev1",
        "https://images.unsplash.com/photo-1646579886135-068c73800308?w=1200&q=85",
        "Học thuật",
        "Hội thảo Kỹ năng Mềm cho Sinh viên NEU 2025",
        "207 Giải Phóng, Hai Bà Trưng, Hà Nội (Hội trường A - ĐH Kinh tế Quốc dân)",
        4,
        "2025-04-20T08:30",
        "Hội thảo kỹ năng mềm là chương trình thường niên do Đoàn trường ĐH Kinh tế Quốc dân phối hợp cùng các doanh nghiệp đối tác tổ chức. Chương trình tập trung vào việc trang bị và nâng cao các kỹ năng thiết yếu cho sinh viên trong bối cảnh thị trường lao động ngày càng cạnh tranh.",
        "08:30 - Đón tiếp đại biểu, đăng ký tham dự\n09:00 - Khai mạc hội thảo, giới thiệu diễn giả\n09:30 - Chuyên đề 1: \"Kỹ năng giao tiếp và thuyết trình hiệu quả\"\n10:30 - Nghỉ giải lao, giao lưu kết nối\n10:45 - Chuyên đề 2: \"Kỹ năng làm việc nhóm và quản lý xung đột\"\n11:45 - Thảo luận nhóm và Q&A\n12:00 - Bế mạc, trao chứng chỉ tham dự",
        "Sinh viên ĐH Kinh tế Quốc dân từ năm 1 đến năm 4. Đăng ký trước qua hệ thống Tevents. Mang theo thẻ sinh viên khi tham dự.",
        "Nhận chứng chỉ tham dự hội thảo. Được cộng +5 điểm đoàn. Cơ hội kết nối với các doanh nghiệp. Tài liệu hội thảo miễn phí.",
        "Ban Tổ chức - Đoàn trường NEU\nHotline: 024 3628 6512 (ext. 105)\nEmail: doantneu@neu.edu.vn",
        200,
        87,
        5,
        "admin1",
      ),
      (
        "ev2",
        "https://images.unsplash.com/photo-1608306448197-e83633f1261c?w=1200&q=85",
        "Thể thao",
        "Giải Thể thao Sinh viên NEU - Kỷ niệm 95 năm Đoàn TNCS Hồ Chí Minh",
        "207 Giải Phóng, Hai Bà Trưng, Hà Nội (Sân thể thao ĐH Kinh tế Quốc dân)",
        8,
        "2025-05-10T07:00",
        "Giải Thể thao Sinh viên NEU 2025 được tổ chức nhân dịp kỷ niệm 95 năm thành lập Đoàn TNCS Hồ Chí Minh (26/3/1931 – 26/3/2026). Đây là dịp để sinh viên NEU thể hiện tinh thần thể thao, rèn luyện sức khoẻ và phát huy tinh thần đoàn kết của tuổi trẻ Việt Nam.",
        "07:00 - Đăng ký tham dự, khởi động\n07:30 - Lễ khai mạc, chào cờ kỷ niệm 95 năm Đoàn TNCS Hồ Chí Minh\n08:00 - Vòng loại: Bóng đá mini, Cầu lông, Bóng bàn\n11:30 - Nghỉ trưa\n13:30 - Bán kết các môn\n15:30 - Chung kết và trao giải\n17:00 - Bế mạc, văn nghệ chào mừng 95 năm Đoàn",
        "Sinh viên đang học tại ĐH Kinh tế Quốc dân. Đăng ký theo đội (5-11 người tùy môn) hoặc cá nhân. Mang theo thẻ sinh viên.",
        "Cộng +5 điểm đoàn. Giải thưởng cho top 3 mỗi môn. Huy chương, cúp lưu niệm. Áo đồng phục kỷ niệm 95 năm Đoàn miễn phí.",
        "Ban Thể thao - Hội Sinh viên NEU\nHotline: 024 3628 6512 (ext. 108)\nEmail: tdtt@neu.edu.vn",
        500,
        120,
        5,
        "admin1",
      ),
      (
        "ev3",
        "/public/image/vannghe.jpg",
        "Văn nghệ",
        "Đêm Gala Văn nghệ NEU - \"Ký ức Giải Phóng\"",
        "207 Giải Phóng, Hai Bà Trưng, Hà Nội (Hội trường Lớn - ĐH Kinh tế Quốc dân)",
        3,
        "2025-04-25T18:30",
        "Đêm Gala Văn nghệ \"Ký ức Giải Phóng\" là chương trình nghệ thuật đặc sắc kỷ niệm 50 năm Ngày Giải phóng miền Nam (30/4/1975 - 30/4/2025). Chương trình quy tụ hơn 200 sinh viên NEU tham gia biểu diễn với các tiết mục ca nhạc, múa, kịch ngắn.",
        "18:00 - Đón khách, ổn định chỗ ngồi\n18:30 - Khai mạc, lời chào từ Ban Giám hiệu\n18:45 - Phần 1: \"Những năm tháng không quên\"\n19:30 - Phần 2: \"Hành trình thống nhất\"\n20:15 - Phần 3: \"Việt Nam hôm nay\"\n21:00 - Trao giải Văn nghệ sĩ xuất sắc NEU 2025\n21:30 - Kết thúc",
        "Mở cửa tự do cho toàn bộ sinh viên NEU và khách mời. Đăng ký trước để nhận vé ưu tiên. Trang phục lịch sự.",
        "Cộng +3 điểm đoàn khi tham dự. Trải nghiệm đêm nghệ thuật miễn phí. Cơ hội giao lưu với nghệ sĩ và sinh viên tài năng.",
        "Ban Văn hóa Văn nghệ - Đoàn trường NEU\nHotline: 024 3628 6512 (ext. 106)\nEmail: vhvn@neu.edu.vn",
        800,
        645,
        3,
        "admin1",
      ),
    ]

    conn.executemany(
      """
      INSERT OR REPLACE INTO events
      (id, img, category, name, address, hours, datetime, description, schedule, requirements, benefits, contact, maxAttendees, registeredCount, pointsReward, createdBy)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      """,
      events,
    )

    jobs = [
      (
        "j1",
        "https://images.unsplash.com/photo-1646579886135-068c73800308?w=800&q=80",
        "Cộng tác viên Ban Tổ chức Lễ Tốt nghiệp NEU 2025",
        "Đoàn trường ĐH Kinh tế Quốc dân",
        "207 Giải Phóng, Hai Bà Trưng, Hà Nội",
        "Sinh viên NEU từ năm 1 đến năm 3",
        "Cộng tác viên",
        "Hỗ trợ 200.000đ/buổi + +5 điểm đoàn",
        "Lễ Tốt nghiệp ĐH Kinh tế Quốc dân năm 2025 là sự kiện trọng đại với hơn 3.000 tân cử nhân. Ban Tổ chức đang tuyển CTV nhiệt tình, trách nhiệm để hỗ trợ tổ chức thành công sự kiện lớn này.",
        "Hướng dẫn, đón tiếp tân cử nhân và phụ huynh\nBố trí chỗ ngồi theo sơ đồ\nHỗ trợ chụp ảnh kỷ niệm\nQuản lý khu vực được giao\nPhối hợp với MC và BTC",
        "Sinh viên NEU năm 1, 2, 3\nNgoại hình tươm tất, giao tiếp tốt\nNhiệt tình, trách nhiệm\nTham gia tập huấn 2 buổi trước ngày lễ\nTham gia đầy đủ từ 6:00 - 18:00 ngày 14/06/2025",
        "Hỗ trợ 200.000đ/ngày\nCộng +5 điểm đoàn\nÁo đồng phục CTV\nChứng nhận có dấu đỏ của Đoàn trường\nBữa ăn trong ngày",
        "Anh/chị Hoàng Văn Minh - Trưởng ban Sự kiện\nHotline: 0987 654 321\nEmail: sukien@neu.edu.vn",
        "2025-05-31",
        5,
        "admin1",
      ),
      (
        "j2",
        "https://images.unsplash.com/photo-1761666508658-381c63e409fb?w=800&q=80",
        "Cộng tác viên Chương trình Tuần lễ Chào đón Tân sinh viên K67",
        "Hội Sinh viên ĐH Kinh tế Quốc dân",
        "207 Giải Phóng, Hai Bà Trưng, Hà Nội",
        "Sinh viên NEU năm 2, 3, 4",
        "Cộng tác viên",
        "Không hỗ trợ tiền + +3 điểm đoàn và nhiều phần quà",
        "Tuần lễ Chào đón Tân sinh viên là chương trình thường niên ý nghĩa nhất của Hội Sinh viên NEU, giúp K67 làm quen với môi trường đại học, kết bạn và tìm hiểu về Đoàn - Hội.",
        "Thiết kế trò chơi giao lưu cho tân sinh viên\nHướng dẫn tân sinh viên tham quan khuôn viên\nTổ chức giới thiệu CLB, Đoàn - Hội\nChụp ảnh và quay video tư liệu",
        "Sinh viên NEU năm 2, 3, 4\nNhiệt tình, yêu thích làm việc với người mới\nTham gia 3 buổi tập huấn trước chương trình\nSẵn sàng cả tuần từ 8-11/09/2025",
        "Cộng +3 điểm đoàn\nÁo đồng phục CTV\nChứng nhận của Hội Sinh viên\nKết nối bạn bè toàn trường",
        "Chị Lê Thị Phương Anh - Chủ tịch HSV NEU\nHotline: 0976 543 210\nEmail: hoisinhvien@neu.edu.vn",
        "2025-08-31",
        3,
        "admin1",
      ),
      (
        "j3",
        "https://images.unsplash.com/photo-1737574107736-9e02ca5d5387?w=800&q=80",
        "Cộng tác viên Ngày hội Việc làm NEU Job Fair 2025",
        "Trung tâm Hỗ trợ Sinh viên - ĐH Kinh tế Quốc dân",
        "207 Giải Phóng, Hai Bà Trưng, Hà Nội",
        "Sinh viên NEU từ năm 1 đến năm 4",
        "Cộng tác viên",
        "Hỗ trợ 150.000đ/ngày + +5 điểm đoàn",
        "NEU Job Fair 2025 là hội chợ việc làm lớn nhất tại ĐH Kinh tế Quốc dân với hơn 100 doanh nghiệp hàng đầu, dự kiến thu hút hơn 5.000 lượt sinh viên tham dự.",
        "Đón tiếp và hướng dẫn doanh nghiệp thiết lập gian hàng\nHỗ trợ sinh viên đăng ký tại gian hàng\nQuản lý khu vực được giao\nHỗ trợ workshop, seminar\nChụp ảnh tư liệu sự kiện",
        "Ngoại hình tươm tất, tác phong chuyên nghiệp\nGiao tiếp tốt, tiếng Anh cơ bản là lợi thế\nCam kết cả 2 ngày (15-16/11/2025)",
        "Hỗ trợ 300.000đ (150K × 2 ngày)\nCộng +5 điểm đoàn\nGặp gỡ 100+ doanh nghiệp\nCV được ưu tiên tại các gian hàng\nChứng nhận CTV",
        "Trung tâm Hỗ trợ Sinh viên - NEU\nHotline: 024 3628 6512 (ext. 120)\nEmail: htsinvien@neu.edu.vn",
        "2025-10-31",
        5,
        "admin1",
      ),
    ]

    conn.executemany(
      """
      INSERT OR REPLACE INTO jobs
      (id, img, name, company, location, targetAudience, type, salary, description, responsibilities, requirements, benefits, contact, deadline, pointsReward, createdBy)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      """,
      jobs,
    )

    news = [
      (
        "n1",
        "Điểm Đoàn",
        "Hướng dẫn chi tiết cách tích lũy điểm đoàn và lên cấp trên Tevents",
        "Hệ thống điểm đoàn trên Tevents được xây dựng nhằm ghi nhận và khuyến khích sự tham gia tích cực của đoàn viên sinh viên ĐH Kinh tế Quốc dân.",
        "https://images.unsplash.com/photo-1646579886135-068c73800308?w=1200&q=85",
        "Ban Biên tập Tevents",
        "2025-03-20",
      ),
      (
        "n2",
        "Sự kiện",
        "NEU kỷ niệm 65 năm thành lập: Hàng loạt sự kiện đặc biệt trong năm 2025",
        "Năm 2025 đánh dấu cột mốc đặc biệt khi ĐH Kinh tế Quốc dân bước sang tuổi 65 (1959-2025).",
        "https://images.unsplash.com/photo-1761666508658-381c63e409fb?w=1200&q=85",
        "Phòng Công tác Sinh viên NEU",
        "2025-03-22",
      ),
      (
        "n3",
        "Việc làm",
        "Tevents mở rộng danh sách CTV: Cơ hội tích điểm đoàn từ các chương trình sự kiện trường",
        "Trong học kỳ II năm học 2024-2025, Tevents công bố danh sách nhiều vị trí CTV cho các chương trình sự kiện lớn.",
        "https://images.unsplash.com/photo-1737574107736-9e02ca5d5387?w=1200&q=85",
        "Ban Tuyển dụng Tevents",
        "2025-03-25",
      ),
    ]

    conn.executemany(
      """
      INSERT OR REPLACE INTO news
      (id, tag, title, content, img, author, createdAt)
      VALUES (?, ?, ?, ?, ?, ?, ?)
      """,
      news,
    )

    registrations = [
      ("r1", "u1", "ev1", "2025-03-15", 5),
      ("r2", "u1", "ev2", "2025-03-16", 5),
      ("r3", "u2", "ev1", "2025-03-17", 5),
    ]
    conn.executemany(
      """
      INSERT OR REPLACE INTO registrations
      (id, userId, eventId, datetime, pointsEarned)
      VALUES (?, ?, ?, ?, ?)
      """,
      registrations,
    )

    job_applications = [
      ("ja1", "u1", "j1", "2025-03-20", 5, None),
      ("ja2", "u2", "j2", "2025-03-21", 3, None),
    ]
    conn.executemany(
      """
      INSERT OR REPLACE INTO job_applications
      (id, userId, jobId, datetime, pointsEarned, coverLetter)
      VALUES (?, ?, ?, ?, ?, ?)
      """,
      job_applications,
    )

    conn.commit()
  finally:
    conn.close()

