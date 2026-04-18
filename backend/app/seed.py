import sqlite3

from .db import connect


EVENT_IMAGES = {
  "Hoc thuat": "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&q=85",
  "The thao": "https://images.unsplash.com/photo-1547347298-4074fc3086f0?w=1200&q=85",
  "Van nghe": "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=85",
  "Tinh nguyen": "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1200&q=85",
  "Khac": "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1200&q=85",
}

JOB_IMAGES = {
  "Cong tac vien": "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=85",
  "Ban thoi gian": "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&q=85",
  "Thuc tap": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=85",
}


def seed_if_empty() -> None:
  conn = connect()
  try:
    _seed_users(conn)
    _seed_events(conn)
    _seed_jobs(conn)
    _seed_news(conn)
    _seed_registrations(conn)
    _seed_job_applications(conn)
    conn.commit()
  finally:
    conn.close()


def _seed_users(conn: sqlite3.Connection) -> None:
  users = [
    (
      "admin1",
      "admin@admin",
      "admin",
      "Admin Tevents",
      "admin",
      9999,
      "DH Kinh te Quoc dan",
      "Quan tri he thong",
      None,
      "2024-01-01",
    ),
    (
      "u_thuy",
      "thuy@neu",
      "123456",
      "Vu Thi Thuy",
      "user",
      8,
      "DH Kinh te Quoc dan",
      "Cong nghe thong tin",
      None,
      "2025-02-10",
    ),
    (
      "u1",
      "minh.anh@neu.edu.vn",
      "123456",
      "Nguyen Minh Anh",
      "user",
      48,
      "DH Kinh te Quoc dan",
      "Tai chinh - Ngan hang",
      None,
      "2024-09-05",
    ),
    (
      "u2",
      "tran.linh@neu.edu.vn",
      "123456",
      "Tran Thuy Linh",
      "user",
      35,
      "DH Kinh te Quoc dan",
      "Marketing",
      None,
      "2024-09-10",
    ),
  ]

  conn.executemany(
    """
    INSERT OR REPLACE INTO users
    (id, email, password, name, role, points, school, major, avatar, createdAt)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """,
    users,
  )


def _seed_events(conn: sqlite3.Connection) -> None:
  events = [
    _event(
      "ev1",
      "Hoc thuat",
      "Hoi thao Ky nang mem cho sinh vien NEU 2026",
      "Hoi truong A - DH Kinh te Quoc dan, 207 Giai Phong, Ha Noi",
      4,
      "2026-05-05T08:30",
      "Chuong trinh boi duong ky nang giao tiep, lam viec nhom va trinh bay y tuong cho sinh vien.",
      "08:30 - Don tiep\n09:00 - Chuyen de 1\n10:30 - Giai lao\n10:45 - Chuyen de 2\n11:45 - Hoi dap\n12:00 - Ket thuc",
      "Sinh vien NEU dang hoc tu nam 1 den nam 4.\nDang ky truoc tren Tevents.\nMang the sinh vien.",
      "Nhan chung nhan tham du.\nCong +5 diem doan.\nCo hoi ket noi doanh nghiep.",
      "Doan truong NEU\nHotline: 024 3628 6512\nEmail: doantneu@neu.edu.vn",
      200,
      87,
      5,
    ),
    _event(
      "ev2",
      "The thao",
      "Giai the thao sinh vien NEU 2026",
      "San the thao NEU, 207 Giai Phong, Ha Noi",
      8,
      "2026-05-10T07:00",
      "Ngay hoi the thao voi cac mon bong da mini, cau long, bong ban va chay tiep suc.",
      "07:00 - Khoi dong\n07:30 - Khai mac\n08:00 - Vong loai\n13:30 - Ban ket\n15:30 - Chung ket\n17:00 - Trao giai",
      "Sinh vien dang hoc tai NEU.\nDang ky theo doi hoac ca nhan.\nMang giay the thao.",
      "Cong +5 diem doan.\nNhan huy chuong va qua luu niem.\nMoi truong giao luu nang dong.",
      "Hoi Sinh vien NEU\nHotline: 024 3628 6512\nEmail: tdtt@neu.edu.vn",
      500,
      120,
      5,
    ),
    _event(
      "ev3",
      "Van nghe",
      "Dem gala van nghe NEU - Ky uc Giai Phong",
      "Hoi truong Lon - DH Kinh te Quoc dan, 207 Giai Phong, Ha Noi",
      3,
      "2026-05-15T18:30",
      "Chuoi tiet muc ca, mua va kich ngan do sinh vien NEU bieu dien trong dem gala.",
      "18:00 - Don khach\n18:30 - Khai mac\n18:45 - Phan 1\n19:30 - Phan 2\n20:15 - Phan 3\n21:30 - Ket thuc",
      "Mo cua cho sinh vien va khach moi.\nDang ky truoc de nhan ve uu tien.\nTrang phuc lich su.",
      "Cong +3 diem doan.\nTrải nghiem dem nghe thuat mien phi.\nGiao luu cung CLB van nghe.",
      "Ban Van hoa Van nghe NEU\nHotline: 024 3628 6512\nEmail: vhvn@neu.edu.vn",
      800,
      645,
      3,
    ),
    _event(
      "ev4",
      "Tinh nguyen",
      "Ngay Chu nhat xanh tai cong vien Thong Nhat",
      "Cong vien Thong Nhat, Hai Ba Trung, Ha Noi",
      4,
      "2026-05-17T07:30",
      "Hoat dong lam sach cong vien, phan loai rac va tuyen truyen song xanh cho sinh vien.",
      "07:30 - Tap trung\n08:00 - Chia doi\n08:15 - Don dep khu vuc\n10:30 - Tong ket\n11:00 - Ket thuc",
      "Uu tien sinh vien yeu thich hoat dong cong dong.\nMang gang tay va mu ca nhan.",
      "Cong +5 diem doan.\nNhan ao tinh nguyen vien.\nCo giay xac nhan tham gia.",
      "CLB Moi truong Xanh\nEmail: xanh@neu.edu.vn",
      150,
      63,
      5,
    ),
    _event(
      "ev5",
      "Hoc thuat",
      "Workshop CV va phong van cho sinh vien nam cuoi",
      "Phong 501 nha A2, NEU",
      3,
      "2026-05-20T14:00",
      "Workshop huong dan viet CV chuan ATS va mo phong phong van cung nha tuyen dung.",
      "14:00 - Check-in\n14:15 - Viet CV\n15:15 - Mock interview\n16:15 - Q&A\n17:00 - Ket thuc",
      "Sinh vien nam 3, 4 hoac moi tot nghiep.\nMang CV ban nhap neu da co.",
      "Cong +3 diem doan.\nNhan mau CV va feedback 1-1.\nKet noi nha tuyen dung.",
      "Trung tam Ho tro Sinh vien\nEmail: career@neu.edu.vn",
      120,
      92,
      3,
    ),
    _event(
      "ev6",
      "Khac",
      "Hoi cho CLB - Doi - Nhom hoc thuat NEU",
      "San nha Van hoa, NEU",
      6,
      "2026-05-24T08:00",
      "Ngay hoi gioi thieu cac cau lac bo, doi nhom hoc thuat va cong tac xa hoi trong truong.",
      "08:00 - Mo cua\n09:00 - Showcase CLB\n11:00 - Minigame\n14:00 - Trai nghiem gian hang\n16:00 - Be mac",
      "Mo cua cho toan bo sinh vien.\nKhuyen khich check-in som de nhan qua.",
      "Cong +3 diem doan.\nNhan stamp va qua luu niem.\nTim CLB phu hop de tham gia.",
      "Phong Cong tac Sinh vien\nEmail: ctsv@neu.edu.vn",
      1000,
      530,
      3,
    ),
    _event(
      "ev7",
      "Hoc thuat",
      "Seminar AI ung dung trong kinh doanh",
      "Hoi truong B1, NEU",
      3,
      "2026-05-27T09:00",
      "Seminar chia se cac use case AI trong marketing, tai chinh va van hanh doanh nghiep.",
      "09:00 - Opening\n09:15 - AI overview\n10:00 - Case study\n10:45 - Demo tools\n11:30 - Ket thuc",
      "Sinh vien quan tam den cong nghe va kinh doanh.\nNen mang laptop de thu cong cu.",
      "Cong +5 diem doan.\nNhan tai lieu tham khao.\nKet noi voi mentor nganh.",
      "Khoa He thong thong tin quan ly\nEmail: mis@neu.edu.vn",
      180,
      111,
      5,
    ),
    _event(
      "ev8",
      "The thao",
      "Giai chay tiep suc 5km quanh ho Bay Mau",
      "Cong vien Thong Nhat, Ha Noi",
      3,
      "2026-06-02T06:30",
      "Hoat dong chay tiep suc khuyen khich ren luyen suc khoe va tinh than dong doi.",
      "06:30 - Nhan BIB\n07:00 - Khoi dong\n07:20 - Xuat phat\n08:15 - Trao huy chuong\n09:00 - Ket thuc",
      "Dang ky theo doi 4 nguoi.\nDam bao suc khoe tot khi tham gia.",
      "Cong +3 diem doan.\nNhan huy chuong hoan thanh.\nAnh check-in su kien.",
      "Ban The thao NEU\nEmail: runclub@neu.edu.vn",
      220,
      141,
      3,
    ),
    _event(
      "ev9",
      "Van nghe",
      "Workshop nhiep anh co ban cho truyen thong CLB",
      "Studio sanh A1, NEU",
      4,
      "2026-06-05T13:30",
      "Buoi hoc thuc hanh bo cuc, anh su kien va hau ky co ban bang dien thoai va may anh.",
      "13:30 - Gioi thieu\n14:00 - Ly thuyet\n15:00 - Thuc hanh chup\n16:00 - Chinh mau\n17:30 - Tong ket",
      "Mang dien thoai hoac may anh.\nPhu hop cho ban phu trach media CLB.",
      "Cong +3 diem doan.\nNhan file preset va guideline chup anh.\nDuoc review anh truc tiep.",
      "CLB Media NEU\nEmail: media@neu.edu.vn",
      90,
      54,
      3,
    ),
    _event(
      "ev10",
      "Tinh nguyen",
      "Hien mau nhan dao - Giot hong tre",
      "Nha Van hoa, NEU",
      5,
      "2026-06-08T08:00",
      "Chuong trinh hien mau nhan dao phoi hop voi Vien Huyet hoc de lan toa tinh than nhan ai.",
      "08:00 - Dang ky\n08:30 - Kham sang loc\n09:00 - Hien mau\n11:00 - Nghi ngoi\n13:00 - Tong ket",
      "Du suc khoe theo huong dan y te.\nMang CCCD hoac the sinh vien.",
      "Cong +5 diem doan.\nNhan qua tang va giay chung nhan.\nDong gop cho cong dong.",
      "Hoi Chu thap do NEU\nEmail: hienmau@neu.edu.vn",
      260,
      188,
      5,
    ),
    _event(
      "ev11",
      "Hoc thuat",
      "Bootcamp phan tich du lieu voi Excel va Power BI",
      "Phong may C3, NEU",
      6,
      "2026-06-12T08:30",
      "Bootcamp 1 ngay huong dan lam sach du lieu, lap dashboard va trinh bay insight.",
      "08:30 - Mo dau\n09:00 - Excel cleaning\n10:45 - Power BI intro\n13:30 - Dashboard lab\n16:30 - Showcase",
      "Sinh vien co laptop.\nCo ban ve Excel la loi the.",
      "Cong +5 diem doan.\nNhan dataset mau.\nCo chung nhan hoan thanh.",
      "Khoa Tin hoc kinh te\nEmail: analytics@neu.edu.vn",
      80,
      64,
      5,
    ),
    _event(
      "ev12",
      "Khac",
      "Talkshow dinh huong trao doi sinh vien quoc te",
      "Phong 204 nha A2, NEU",
      2,
      "2026-06-15T15:00",
      "Talkshow ve hoc bong, trao doi hoc ky va ky nang chuan bi ho so trao doi quoc te.",
      "15:00 - Gioi thieu\n15:20 - Chia se cuu du hoc sinh\n16:00 - Hoi dap\n17:00 - Ket thuc",
      "Mo cua cho tat ca sinh vien.\nNen mang cau hoi ve hoc bong va IELTS.",
      "Cong +3 diem doan.\nNhan checklist ho so.\nNetworking voi cuu sinh vien trao doi.",
      "Phong Hop tac quoc te\nEmail: exchange@neu.edu.vn",
      140,
      76,
      3,
    ),
    _event(
      "ev13",
      "The thao",
      "Giai bong ro 3x3 lien chi doan",
      "San bong ro khu KTX, NEU",
      6,
      "2026-06-19T08:00",
      "Giai dau bong ro 3x3 giua cac lien chi doan voi khung gio thi dau tron ngay.",
      "08:00 - Check-in\n08:30 - Vong bang\n13:30 - Tu ket\n15:00 - Chung ket\n16:00 - Trao giai",
      "Dang ky theo doi 4 nguoi.\nMang ao thi dau dong mau.",
      "Cong +5 diem doan.\nNhan cup va medallion.\nTang do phu kien cho doi vo dich.",
      "Lien chi doan Khoa Quan tri\nEmail: basketball@neu.edu.vn",
      160,
      98,
      5,
    ),
    _event(
      "ev14",
      "Van nghe",
      "Open mic mua he - Hat cung Tevents",
      "San truoc nha A1, NEU",
      3,
      "2026-06-22T18:00",
      "Dem acoustic nho gon de sinh vien dang ky bieu dien va giao luu sau gio hoc.",
      "18:00 - Check-in\n18:30 - Open mic set 1\n19:30 - Guest performance\n20:30 - Set 2\n21:00 - Ket thuc",
      "Dang ky tiet muc truoc qua form.\nKhach tham du tu do.",
      "Cong +3 diem doan cho performer va tinh nguyen vien.\nAnh chup su kien.\nKhong gian giao luu than thien.",
      "CLB Am nhac NEU\nEmail: music@neu.edu.vn",
      220,
      130,
      3,
    ),
    _event(
      "ev15",
      "Tinh nguyen",
      "Chuyen xe sach cho em tai Soc Son",
      "Xuat phat tu cong truong NEU",
      8,
      "2026-06-26T06:00",
      "Chuong trinh quy sach, van chuyen va to chuc ngay doc sach cho hoc sinh vung ngoai thanh.",
      "06:00 - Tap trung\n06:30 - Di chuyen\n09:00 - Hoat dong tai diem truong\n14:00 - Tong ket\n16:00 - Ve truong",
      "Uu tien sinh vien da dang ky truoc.\nMac ao xanh thanh nien.",
      "Cong +5 diem doan.\nNhan giay chung nhan tinh nguyen.\nTruc tiep dong gop cho cong dong.",
      "Doi Thanh nien xung kich\nEmail: tinhnguyen@neu.edu.vn",
      90,
      58,
      5,
    ),
    _event(
      "ev16",
      "Hoc thuat",
      "Case competition mini: Marketing cho san pham xanh",
      "Hoi truong D5, NEU",
      5,
      "2026-07-01T13:00",
      "Cuoc thi giai case marketing nhanh trong 1 ngay, de cao tinh sang tao va thuyet trinh.",
      "13:00 - Brief\n13:30 - Lam bai\n16:00 - Pitching\n17:30 - Cong bo giai",
      "Dang ky theo nhom 3-5 nguoi.\nCo laptop va ky nang thuyet trinh la loi the.",
      "Cong +5 diem doan.\nNhan feedback tu mentor.\nQua tang tu nha tai tro.",
      "CLB Marketing NEU\nEmail: mkt@neu.edu.vn",
      110,
      79,
      5,
    ),
    _event(
      "ev17",
      "Khac",
      "Phien cho sinh vien khoi nghiep va handmade",
      "San A2, NEU",
      7,
      "2026-07-05T09:00",
      "Khong gian trung bay san pham sinh vien, gian hang handmade va quyen gop ho tro startup tre.",
      "09:00 - Mo cua\n10:00 - Pitch san pham\n14:00 - Mini workshop\n16:30 - Binh chon gian hang",
      "Mo cua cho tat ca sinh vien.\nKhuyen khich thanh toan khong tien mat.",
      "Cong +3 diem doan cho BTC va TNV.\nCo khu check-in.\nTang coupon mua sam.",
      "Trung tam Ho tro Khoi nghiep\nEmail: startup@neu.edu.vn",
      350,
      145,
      3,
    ),
    _event(
      "ev18",
      "The thao",
      "Yoga buoi sang cho sinh vien noi tru",
      "San co KTX, NEU",
      2,
      "2026-07-08T06:15",
      "Lop yoga ngoai troi giup can bang tinh than va nang cao suc khoe cho sinh vien.",
      "06:15 - Tap trung\n06:30 - Khoi dong\n06:45 - Yoga flow\n07:30 - Thu gian\n07:45 - Ket thuc",
      "Mac do the thao thoai mai.\nMang tham tap neu co.",
      "Cong +3 diem doan.\nNhan file bai tap tai nha.\nKhong gian thu gian buoi sang.",
      "CLB Song khoe NEU\nEmail: wellness@neu.edu.vn",
      70,
      44,
      3,
    ),
    _event(
      "ev19",
      "Van nghe",
      "Cuoc thi nhay cover K-pop va dance challenge",
      "San nha Van hoa, NEU",
      5,
      "2026-07-12T17:00",
      "San choi bieu dien dance cover giua cac nhom sinh vien trong truong.",
      "17:00 - Check-in\n17:30 - Loai dau\n19:00 - Chung ket\n20:30 - Trao giai",
      "Dang ky theo nhom 4-10 nguoi.\nGui beat nhac truoc 3 ngay.",
      "Cong +5 diem doan cho thi sinh va BTC.\nAnh va clip highlight.\nQua tang tu nha tai tro.",
      "CLB Dance NEU\nEmail: dance@neu.edu.vn",
      260,
      177,
      5,
    ),
    _event(
      "ev20",
      "Tinh nguyen",
      "Tiep suc tan sinh vien ngay nhap hoc",
      "Cong truong va khu nha hoc NEU",
      10,
      "2026-08-20T06:30",
      "Hoat dong huong dan tan sinh vien, phu huynh va ho tro chi duong trong ngay nhap hoc.",
      "06:30 - Tap trung\n07:00 - Chia vi tri\n08:00 - Don tiep\n11:30 - Nghi ca\n13:00 - Tiep tuc ho tro\n17:00 - Ket thuc",
      "Sinh vien co suc khoe tot.\nCo the tham gia theo ca sang hoac chieu.",
      "Cong +5 diem doan.\nNhan ao TNV.\nKy niem va trai nghiem gan ket tan sinh vien.",
      "Ban To chuc Tiep suc tan sinh vien\nEmail: welcome@neu.edu.vn",
      320,
      246,
      5,
    ),
    _event(
      "ev21",
      "Hoc thuat",
      "Dien dan tai chinh ca nhan cho sinh vien",
      "Hoi truong B2, NEU",
      3,
      "2026-08-28T09:00",
      "Dien dan chia se cach lap ngan sach, quan ly chi tieu va dau tu co ban cho nguoi moi bat dau.",
      "09:00 - Opening\n09:20 - Budgeting\n10:00 - Saving plan\n10:45 - Q&A\n11:30 - Ket thuc",
      "Mo cua cho tat ca sinh vien.\nNen mang but de ghi chu.",
      "Cong +3 diem doan.\nNhan mau file quan ly chi tieu.\nGiao luu voi chuyen gia tai chinh.",
      "CLB Tai chinh tre\nEmail: finance@neu.edu.vn",
      170,
      102,
      3,
    ),
    _event(
      "ev22",
      "Khac",
      "Festival am thuc va van hoa cac vung mien",
      "San trung tam, NEU",
      6,
      "2026-09-06T10:00",
      "Ngay hoi gian hang am thuc, tro choi dan gian va giao luu van hoa giua cac lien chi doan.",
      "10:00 - Mo gian hang\n12:00 - Trinh dien\n14:00 - Tro choi dan gian\n16:00 - Tong ket",
      "Mo cua cho tat ca sinh vien.\nMua voucher tai cong check-in.",
      "Cong +3 diem doan cho BTC va TNV.\nNhieu gian hang hap dan.\nKhong gian check-in dep.",
      "Doan Thanh nien NEU\nEmail: festival@neu.edu.vn",
      600,
      290,
      3,
    ),
    _event(
      "ev23",
      "Tinh nguyen",
      "Chuong trinh trung thu cho tre em lang SOS",
      "Lang tre em SOS Ha Noi",
      7,
      "2026-09-18T13:00",
      "TNV to chuc tro choi, tang qua va bieu dien van nghe cho cac em nho dip Trung thu.",
      "13:00 - Xuat phat\n14:30 - Chuan bi\n15:30 - Tro choi\n17:00 - Pha co\n19:00 - Ket thuc",
      "Dang ky som vi so luong co han.\nUu tien ban co kinh nghiem sinh hoat thieu nhi.",
      "Cong +5 diem doan.\nNhan giay xac nhan tinh nguyen.\nKy niem y nghia voi tre em.",
      "CLB Cong tac xa hoi NEU\nEmail: sos@neu.edu.vn",
      75,
      49,
      5,
    ),
  ]

  conn.executemany(
    """
    INSERT OR REPLACE INTO events
    (id, img, category, field, locationType, benefitType, formatType, name, address, hours, datetime, description, schedule, requirements, benefits, contact, maxAttendees, registeredCount, pointsReward, createdBy)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """,
    events,
  )


def _seed_jobs(conn: sqlite3.Connection) -> None:
  jobs = [
    _job(
      "j1",
      "Cong tac vien",
      "Cong tac vien Le Tot nghiep NEU 2026",
      "Doan truong DH Kinh te Quoc dan",
      "207 Giai Phong, Hai Ba Trung, Ha Noi",
      "Sinh vien nam 1 den nam 3",
      "Ho tro 250.000d/buoi + +5 diem doan",
      "2026-05-31",
      5,
      "Ho tro don tiep tan cu nhan, phu huynh va dieu phoi luong nguoi trong ngay le tot nghiep.",
      "Don tiep khach moi\nSap xep cho ngoi\nHo tro backstage\nPhoi hop MC va BTC",
      "Tac phong nhanh nhẹn.\nGiao tiep tot.\nTham gia tap huan truoc su kien.",
      "Nhan ao CTV.\nCo chung nhan tham gia.\nRèn ky nang su kien.",
      "Ban Su kien NEU\nEmail: sukien@neu.edu.vn",
    ),
    _job(
      "j2",
      "Cong tac vien",
      "CTV Tuan le Chao don tan sinh vien K68",
      "Hoi Sinh vien DH Kinh te Quoc dan",
      "207 Giai Phong, Hai Ba Trung, Ha Noi",
      "Sinh vien nam 2 den nam 4",
      "Khong ho tro tien + +3 diem doan va qua tang",
      "2026-08-31",
      3,
      "Dong hanh huong dan tan sinh vien lam thu tuc, di chuyen va tham gia chuoi hoat dong dau khoa.",
      "Huong dan check-in\nHo tro khu thu tuc\nGiai dap thong tin\nChup anh tu lieu",
      "Than thien, nhiet tinh.\nSan sang lam viec theo ca.\nUu tien co kinh nghiem TNV.",
      "Ao dong phuc CTV.\nChung nhan Hoi Sinh vien.\nMoi truong giao luu rong.",
      "Hoi Sinh vien NEU\nEmail: hoisinhvien@neu.edu.vn",
    ),
    _job(
      "j3",
      "Cong tac vien",
      "CTV Ngay hoi viec lam NEU Job Fair 2026",
      "Trung tam Ho tro Sinh vien NEU",
      "207 Giai Phong, Hai Ba Trung, Ha Noi",
      "Sinh vien nam 1 den nam 4",
      "Ho tro 150.000d/ngay + +5 diem doan",
      "2026-10-31",
      5,
      "Ho tro van hanh gian hang doanh nghiep, dieu phoi hoi thao va huong dan ung vien.",
      "Don doanh nghiep\nHo tro gian hang\nCheck-in workshop\nPhoi hop dieu phoi",
      "Giao tiep tot.\nNgoai hinh gon gang.\nCam ket du 2 ngay su kien.",
      "Gap go doanh nghiep.\nNhan chung nhan CTV.\nCo anh hoat dong.",
      "Trung tam Ho tro Sinh vien\nEmail: htsv@neu.edu.vn",
    ),
    _job(
      "j4",
      "Cong tac vien",
      "CTV truyen thong cho chuoi workshop ky nang mem",
      "Doan truong NEU",
      "Campus NEU, Ha Noi",
      "Sinh vien yeu thich media, content, design",
      "Phu cap 100.000d/buoi + +3 diem doan",
      "2026-05-25",
      3,
      "Tim kiem CTV media phu trach chot lich dang bai, chup anh va viet recap workshop.",
      "Len lich dang bai\nChup anh su kien\nViet recap\nPhoi hop designer",
      "Biet Canva hoac capcut la loi the.\nCo laptop ca nhan.\nDam bao deadline.",
      "Nhan portfolio thuc te.\nLam viec voi team truyen thong.\nCong diem ren luyen.",
      "Ban Truyen thong\nEmail: mediajobs@neu.edu.vn",
    ),
    _job(
      "j5",
      "Ban thoi gian",
      "Tro giang lop ky nang thuyet trinh cuoi tuan",
      "Trung tam Ky nang tre",
      "Minh Khai, Ha Noi",
      "Sinh vien co ky nang thuyet trinh va hoat nao",
      "120.000d/ca + +3 diem doan",
      "2026-06-02",
      3,
      "Ho tro giang vien quan ly lop hoc, diem danh va huong dan sinh vien trong cac bai tap nhom.",
      "Diem danh\nHo tro bai tap\nChuan bi phong hoc\nTong hop phan hoi",
      "Tu tin giao tiep.\nCo the lam cuoi tuan.\nDung gio.",
      "Co thu nhap theo ca.\nTang kinh nghiem dieu phoi lop hoc.\nNhan xac nhan cong viec.",
      "Trung tam Ky nang tre\nEmail: trogiang@neu.edu.vn",
    ),
    _job(
      "j6",
      "Thuc tap",
      "Intern phan tich du lieu cho du an sinh vien",
      "Labs NEU Digital",
      "Cau Giay, Ha Noi",
      "Sinh vien nam 3, 4 nganh CNTT, MIS, Kinh te so",
      "Tro cap 2.500.000d/thang + +5 diem doan",
      "2026-06-10",
      5,
      "Thuc tap sinh ho tro tong hop du lieu su kien, ve dashboard va trich xuat chi so van hanh.",
      "Lam sach du lieu\nCap nhat dashboard\nBao cao chi so tuan\nPhoi hop mentor",
      "Co ban Excel va SQL.\nChu dong hoc hoi.\nCo the den van phong 3 buoi/tuan.",
      "Nhan mentor 1-1.\nKinh nghiem du lieu thuc te.\nCo giay xac nhan thuc tap.",
      "NEU Digital Labs\nEmail: data.intern@neu.edu.vn",
    ),
    _job(
      "j7",
      "Cong tac vien",
      "CTV hau can cho festival am thuc sinh vien",
      "Doan Thanh nien NEU",
      "San trung tam NEU, Ha Noi",
      "Sinh vien nhanh nhẹn, co suc khoe tot",
      "Ho tro 180.000d/ngay + +5 diem doan",
      "2026-08-30",
      5,
      "Ho tro set-up gian hang, vat dung, bang chi dan va dieu phoi khu vuc su kien.",
      "Set-up gian hang\nKiem ke vat dung\nHo tro check-in\nThu gon sau su kien",
      "Co mat som.\nCo the mang vac nhe.\nLam du lich su kien.",
      "Nhan ao su kien.\nAn trua va nuoc uong.\nCo anh team-building.",
      "Ban Hau can\nEmail: logistic@neu.edu.vn",
    ),
    _job(
      "j8",
      "Cong tac vien",
      "CTV san khau cho dem gala van nghe",
      "CLB Van nghe NEU",
      "Hoi truong Lon, NEU",
      "Sinh vien yeu thich su kien va nghe thuat",
      "Phu cap 150.000d/buoi + +5 diem doan",
      "2026-06-18",
      5,
      "Phoi hop dieu phoi tiet muc, am thanh, dao cu va lich len san khau cho dem gala.",
      "Canh cue san khau\nSap xep dao cu\nPhoi hop am thanh\nHo tro dressing room",
      "Can than, binh tinh.\nCo the lam toi.\nUu tien da tung lam su kien.",
      "Lam viec cung ekip san khau.\nNhan chung nhan.\nMo rong networking.",
      "CLB Van nghe\nEmail: stage@neu.edu.vn",
    ),
    _job(
      "j9",
      "Ban thoi gian",
      "Nhan vien ho tro thu vien ky thi",
      "Thu vien DH Kinh te Quoc dan",
      "Thu vien trung tam, NEU",
      "Sinh vien can tim viec ca linh hoat",
      "35.000d/gio + +3 diem doan",
      "2026-06-22",
      3,
      "Ho tro sap xep sach, huong dan ban doc va truc quay thong tin trong cao diem on thi.",
      "Huong dan ban doc\nSap xep tai lieu\nTruc quay ho tro\nCap nhat ghi chu",
      "Can than va trach nhiem.\nCo the lam theo ca 4 tieng.\nUu tien lam toi thieu 1 thang.",
      "Moi truong nhe nhang.\nTang ky nang phuc vu.\nLich lam linh hoat.",
      "Thu vien NEU\nEmail: thuvienjobs@neu.edu.vn",
    ),
    _job(
      "j10",
      "Thuc tap",
      "Intern noi dung social cho chuoi Tevents",
      "Tevents Media Team",
      "Lam viec hybrid tai Ha Noi",
      "Sinh vien Marketing, Truyen thong, PR",
      "Tro cap 2.000.000d/thang + +3 diem doan",
      "2026-06-25",
      3,
      "Phu trach y tuong noi dung, viet caption, theo doi hieu qua bai dang va phoi hop team design.",
      "Len y tuong content\nViet caption\nTheo doi reach\nLam recap hieu qua",
      "Viet tot.\nNhay trend vua phai.\nCo the gap team 2 buoi/tuan.",
      "Nhan feedback tu team lead.\nXay portfolio marketing.\nLam hybrid linh hoat.",
      "Tevents Media\nEmail: content@tevents.vn",
    ),
    _job(
      "j11",
      "Cong tac vien",
      "CTV check-in cho seminar AI trong kinh doanh",
      "Khoa He thong thong tin quan ly",
      "Hoi truong B1, NEU",
      "Sinh vien giao tiep tot va dung gio",
      "Ho tro 120.000d/buoi + +3 diem doan",
      "2026-05-26",
      3,
      "Ho tro check-in QR, phat tai lieu va huong dan khach moi vao khu vuc hoi truong.",
      "Check-in QR\nPhat tai lieu\nHuong dan cho ngoi\nTong hop so luong",
      "Dung gio.\nSu dung duoc Google Sheets.\nTac phong lich su.",
      "Cong diem doan.\nNhan xac nhan BTC.\nTiep xuc dien gia doanh nghiep.",
      "Khoa MIS\nEmail: seminar@neu.edu.vn",
    ),
    _job(
      "j12",
      "Ban thoi gian",
      "Ho tro van phong CLB startup",
      "Trung tam Ho tro Khoi nghiep",
      "Tang 3 nha A2, NEU",
      "Sinh vien co ky nang to chuc co ban",
      "40.000d/gio + +3 diem doan",
      "2026-07-03",
      3,
      "Ho tro quan ly van ban, lich hop, tiep nhan dang ky va tong hop bao cao su kien.",
      "Cap nhat lich hop\nLuu tru tai lieu\nTiep nhan dang ky\nTong hop bao cao",
      "Can than, thanh thao office.\nCo the lam 3 ca/tuan.\nTrach nhiem.",
      "Moi truong hoc hoi ve khoi nghiep.\nLich lam mem de can bang hoc tap.\nNhan thu nhap theo gio.",
      "Trung tam Startup\nEmail: office@startupneu.vn",
    ),
    _job(
      "j13",
      "Cong tac vien",
      "CTV chau ban tai chuong trinh hien mau",
      "Hoi Chu thap do NEU",
      "Nha Van hoa, NEU",
      "Sinh vien yeu thich hoat dong cong dong",
      "Qua tang + an nhe + +5 diem doan",
      "2026-06-06",
      5,
      "Ho tro don tiep nguoi tham gia, huong dan khu vuc sang loc va cham soc sau hien mau.",
      "Don tiep\nHuong dan xep hang\nHo tro qua tang\nCham soc sau hien mau",
      "Than thien.\nCan than.\nKhong ngai giao tiep voi nguoi la.",
      "Trai nghiem tinh nguyen y nghia.\nNhan giay xac nhan.\nCo team support ro rang.",
      "Hoi Chu thap do\nEmail: blood@neu.edu.vn",
    ),
    _job(
      "j14",
      "Thuc tap",
      "Intern van hanh su kien cho agency doi tac",
      "Youth Event Hub",
      "Thanh Xuan, Ha Noi",
      "Sinh vien quan tam event operations",
      "Tro cap 3.000.000d/thang + +5 diem doan",
      "2026-07-15",
      5,
      "Tham gia lap checklist, lam viec voi nha cung cap va dieu phoi onsite cho cac su kien sinh vien.",
      "Lap checklist\nLam viec nha cung cap\nKhao sat dia diem\nHo tro onsite",
      "Can suc ben.\nChu dong.\nCo the di lam ngoai truong khi can.",
      "Hoc duoc quy trinh event thuc te.\nCo co hoi nhan offer cong tac vien dai han.\nMentor tan tam.",
      "Youth Event Hub\nEmail: ops@youthevent.vn",
    ),
    _job(
      "j15",
      "Cong tac vien",
      "CTV ho tro lop bootcamp Power BI",
      "Khoa Tin hoc kinh te",
      "Phong may C3, NEU",
      "Sinh vien biet Excel co ban",
      "120.000d/buoi + +5 diem doan",
      "2026-06-09",
      5,
      "Ho tro giang vien set-up du lieu, giai dap thao tac co ban va quan ly tien do lop hoc.",
      "Set-up file mau\nHo tro hoc vien\nXu ly loi co ban\nTong hop diem danh",
      "Biet Excel tot.\nKien nhan huong dan.\nDung gio.",
      "Mo rong kien thuc data.\nNhan chung nhan tro giang.\nLam viec trong moi truong hoc thuat.",
      "Khoa Tin hoc kinh te\nEmail: powerbi@neu.edu.vn",
    ),
    _job(
      "j16",
      "Ban thoi gian",
      "Creator quay reel cho fanpage sinh vien",
      "Tevents Studio",
      "Lam viec hybrid, Ha Noi",
      "Sinh vien co kha nang quay dung video ngan",
      "250.000d/video + +3 diem doan",
      "2026-07-08",
      3,
      "San xuat cac clip ngan ve doi song sinh vien, recap su kien va video review CLB.",
      "Len concept\nQuay clip\nDung video\nBan giao file cuoi",
      "Biet capcut/premiere.\nCo smartphone quay tot.\nDung deadline.",
      "Tang portfolio video.\nNhan feedback sang tao.\nCong diem doan theo du an.",
      "Tevents Studio\nEmail: reels@tevents.vn",
    ),
    _job(
      "j17",
      "Cong tac vien",
      "CTV dieu phoi open mic mua he",
      "CLB Am nhac NEU",
      "San truoc nha A1, NEU",
      "Sinh vien yeu thich am nhac va to chuc chuong trinh",
      "Ho tro 100.000d/buoi + +3 diem doan",
      "2026-06-20",
      3,
      "Dieu phoi check-in performer, xep thu tu tiet muc va ho tro khan gia tai khu vuc su kien.",
      "Xep line-up\nCheck-in performer\nHo tro khan gia\nTong hop danh sach",
      "Than thien.\nCo mat dung gio.\nLam toi duoc.",
      "Giao luu cung CLB am nhac.\nNhan giay xac nhan.\nMoitruong nang dong.",
      "CLB Am nhac\nEmail: openmic@neu.edu.vn",
    ),
    _job(
      "j18",
      "Thuc tap",
      "Intern nghien cuu thi truong cho du an startup sinh vien",
      "NEU Startup Incubator",
      "A2 Innovation Space, NEU",
      "Sinh vien nam 3, 4 nganh kinh doanh, marketing",
      "Tro cap 2.200.000d/thang + +5 diem doan",
      "2026-08-05",
      5,
      "Thu thap phan hoi nguoi dung, tong hop doi thu va de xuat insight cho san pham moi.",
      "Phong van nguoi dung\nTong hop doi thu\nLap slide insight\nPhoi hop founder",
      "Tu duy tong hop tot.\nSu dung slides co ban.\nChu dong dat lich phong van.",
      "Kinh nghiem research thuc te.\nMentor startup.\nCo kha nang tiep tuc dai han.",
      "NEU Startup Incubator\nEmail: research@startupneu.vn",
    ),
    _job(
      "j19",
      "Cong tac vien",
      "CTV tiep suc tan sinh vien khu KTX",
      "Doan truong NEU",
      "Ky tuc xa NEU, Ha Noi",
      "Sinh vien da tung o noi tru la loi the",
      "Ho tro an trua + +5 diem doan",
      "2026-08-15",
      5,
      "Ho tro tan sinh vien nhan phong, chi duong va giai dap cac thu tuc lien quan den KTX.",
      "Chi duong khu KTX\nHo tro nhan phong\nGiai dap thu tuc\nHo tro van chuyen nhe",
      "Than thien.\nCo the lam trong khung gio cao diem.\nKien nhan.",
      "Hoat dong y nghia cho tan sinh vien.\nNhan ao TNV.\nKet noi ban moi.",
      "Ban KTX NEU\nEmail: ktxsupport@neu.edu.vn",
    ),
    _job(
      "j20",
      "Ban thoi gian",
      "Gia su nhom on tap nguyen ly ke toan",
      "Community Learning Hub",
      "Hai Ba Trung, Ha Noi",
      "Sinh vien hoc tot mon Ke toan co ban",
      "180.000d/buoi + +3 diem doan",
      "2026-07-20",
      3,
      "Huong dan nhom nho sinh vien nam nhat on tap truoc ky thi va giai bai tap co ban.",
      "Soan de cuong\nHuong dan bai tap\nGiai dap thac mac\nTong hop muc tieu hoc",
      "Nam chac kien thuc co ban.\nCo the day 2 buoi/tuan.\nKien nhan.",
      "Tang kinh nghiem day hoc.\nThu nhap theo buoi.\nLich linh hoat.",
      "Community Learning Hub\nEmail: tutor@clhub.vn",
    ),
    _job(
      "j21",
      "Cong tac vien",
      "CTV ky thuat cho phong livestream su kien",
      "Tevents Production",
      "Campus NEU va dia diem doi tac",
      "Sinh vien biet OBS, am thanh, may chieu la loi the",
      "Phu cap 200.000d/buoi + +5 diem doan",
      "2026-08-12",
      5,
      "Ho tro set-up livestream, test am thanh, chuyen slide va xu ly su co ky thuat co ban.",
      "Set-up OBS\nTest mic\nChuyen slide\nKiem tra tin hieu",
      "Can than.\nBiet ky thuat co ban.\nCo mat truoc gio su kien.",
      "Hoc viec production thuc te.\nCo co hoi tham gia nhieu show.\nNhan chung nhan cong tac.",
      "Tevents Production\nEmail: livestream@tevents.vn",
    ),
    _job(
      "j22",
      "Thuc tap",
      "Intern thiet ke social post cho he thong CLB",
      "NEU Creative Desk",
      "Hybrid tai Ha Noi",
      "Sinh vien biet Figma, Photoshop hoac Canva",
      "Tro cap 2.000.000d/thang + +3 diem doan",
      "2026-08-18",
      3,
      "Thiet ke post social, backdrop mini event va tai lieu truyen thong cho cac su kien sinh vien.",
      "Thiet ke post\nSua key visual\nLam backdrop mini\nPhoi hop content",
      "Co gu thiet ke sach se.\nNop deadline dung hen.\nCo portfolio co ban.",
      "Mo rong portfolio.\nLam viec hybrid.\nNhan review thiet ke dinh ky.",
      "NEU Creative Desk\nEmail: design@neucreative.vn",
    ),
    _job(
      "j23",
      "Cong tac vien",
      "CTV huong dan tai festival van hoa vung mien",
      "Doan Thanh nien NEU",
      "San trung tam NEU",
      "Sinh vien yeu thich giao tiep va hoat dong tap the",
      "Qua tang su kien + +3 diem doan",
      "2026-09-01",
      3,
      "Dieu phoi khach tham du, huong dan gian hang va ho tro tro choi dan gian trong festival.",
      "Huong dan gian hang\nHo tro minigame\nGiai dap thong tin\nHo tro check-in",
      "Than thien.\nCo the di lai nhieu.\nTac phong vui ve, lich su.",
      "Khong gian su kien soi dong.\nNhan qua luu niem.\nCo anh chup team.",
      "BTC Festival NEU\nEmail: culturefest@neu.edu.vn",
    ),
  ]

  conn.executemany(
    """
    INSERT OR REPLACE INTO jobs
    (id, img, name, company, field, locationType, benefitType, formatType, location, targetAudience, type, salary, description, responsibilities, requirements, benefits, contact, deadline, pointsReward, createdBy)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """,
    jobs,
  )


def _seed_news(conn: sqlite3.Connection) -> None:
  news = [
    (
      "n1",
      "Diem Doan",
      "Huong dan tich luy diem doan tren Tevents",
      "He thong diem doan tren Tevents giup sinh vien theo doi muc do tham gia su kien va hoat dong cong dong mot cach minh bach.",
      EVENT_IMAGES["Hoc thuat"],
      "Ban Bien tap Tevents",
      "2026-03-20",
    ),
    (
      "n2",
      "Su kien",
      "Lich hoat dong hoc ky moi da duoc cap nhat tren Tevents",
      "Tevents cap nhat loat workshop, tinh nguyen, van nghe va the thao de sinh vien chu dong sap xep lich tham gia.",
      EVENT_IMAGES["Khac"],
      "Phong Cong tac Sinh vien NEU",
      "2026-03-22",
    ),
    (
      "n3",
      "Viec lam",
      "Mo rong danh sach CTV va intern cho sinh vien NEU",
      "Nhiều vai tro cong tac vien, part-time va intern da duoc bo sung de sinh vien vua co trai nghiem vua tich diem doan.",
      JOB_IMAGES["Cong tac vien"],
      "Ban Tuyen dung Tevents",
      "2026-03-25",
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


def _seed_registrations(conn: sqlite3.Connection) -> None:
  registrations = [
    ("r1", "u1", "ev1", "2026-03-15", 5),
    ("r2", "u1", "ev2", "2026-03-16", 5),
    ("r3", "u2", "ev1", "2026-03-17", 5),
    ("r4", "u2", "ev5", "2026-03-18", 3),
  ]
  conn.executemany(
    """
    INSERT OR IGNORE INTO registrations
    (id, userId, eventId, datetime, pointsEarned)
    VALUES (?, ?, ?, ?, ?)
    """,
    registrations,
  )


def _seed_job_applications(conn: sqlite3.Connection) -> None:
  job_applications = [
    ("ja1", "u1", "j1", "2026-03-20", 5, None),
    ("ja2", "u2", "j2", "2026-03-21", 3, None),
    ("ja3", "u1", "j6", "2026-03-22", 5, "Em quan tam den du lieu va muon hoc tu du an thuc te."),
  ]
  conn.executemany(
    """
    INSERT OR IGNORE INTO job_applications
    (id, userId, jobId, datetime, pointsEarned, coverLetter)
    VALUES (?, ?, ?, ?, ?, ?)
    """,
    job_applications,
  )


def _event(
  event_id: str,
  category: str,
  name: str,
  address: str,
  hours: int,
  datetime_value: str,
  description: str,
  schedule: str,
  requirements: str,
  benefits: str,
  contact: str,
  max_attendees: int,
  registered_count: int,
  points_reward: int,
) -> tuple[str, str, str, str, str, str, str, str, str, int, str, str, str, str, str, str, int, int, int, str]:
  field = _infer_event_field(category)
  location_type = _infer_location_type(address)
  benefit_type = _infer_benefit_type(points_reward, benefits)
  format_type = _infer_event_format(name, description)
  return (
    event_id,
    EVENT_IMAGES.get(category, EVENT_IMAGES["Khac"]),
    category,
    field,
    location_type,
    benefit_type,
    format_type,
    name,
    address,
    hours,
    datetime_value,
    description,
    schedule,
    requirements,
    benefits,
    contact,
    max_attendees,
    registered_count,
    points_reward,
    "admin1",
  )


def _job(
  job_id: str,
  job_type: str,
  name: str,
  company: str,
  location: str,
  target_audience: str,
  salary: str,
  deadline: str,
  points_reward: int,
  description: str,
  responsibilities: str,
  requirements: str,
  benefits: str,
  contact: str,
) -> tuple[str, str, str, str, str, str, str, str, str, str, str, str, str, str, str, str, str, str, int, str]:
  image = JOB_IMAGES["Cong tac vien"]
  if job_type == "Ban thoi gian":
    image = JOB_IMAGES["Ban thoi gian"]
  if job_type == "Thuc tap":
    image = JOB_IMAGES["Thuc tap"]
  field = _infer_job_field(name, company, description, responsibilities)
  location_type = _infer_job_location_type(location, description)
  benefit_type = _infer_benefit_type(points_reward, benefits)
  format_type = job_type

  return (
    job_id,
    image,
    name,
    company,
    field,
    location_type,
    benefit_type,
    format_type,
    location,
    target_audience,
    job_type,
    salary,
    description,
    responsibilities,
    requirements,
    benefits,
    contact,
    deadline,
    points_reward,
    "admin1",
  )


def _infer_event_field(category: str) -> str:
  mapping = {
    "Hoc thuat": "Hoc thuat",
    "The thao": "The thao",
    "Van nghe": "Van nghe",
    "Tinh nguyen": "Cong dong",
    "Khac": "Khac",
  }
  return mapping.get(category, "Khac")


def _infer_location_type(address: str) -> str:
  return "Trong truong" if any(keyword in address for keyword in ("NEU", "DH Kinh te Quoc dan", "KTX", "Campus")) else "Ngoai truong"


def _infer_benefit_type(points_reward: int, benefits: str) -> str:
  if points_reward >= 5:
    return "+5 diem"
  if "chung nhan" in benefits.lower() or "giay xac nhan" in benefits.lower():
    return "Chung nhan"
  if any(keyword in benefits.lower() for keyword in ("qua", "ao", "coupon", "huy chuong")):
    return "Qua tang"
  return "+3 diem"


def _infer_event_format(name: str, description: str) -> str:
  text = f"{name} {description}".lower()
  if any(keyword in text for keyword in ("workshop", "seminar", "talkshow", "hoi thao", "bootcamp", "dien dan")):
    return "Workshop/Seminar"
  if any(keyword in text for keyword in ("giai", "competition", "cuoc thi", "challenge")):
    return "Cuoc thi/Giai dau"
  if any(keyword in text for keyword in ("gala", "festival", "hoi cho", "open mic")):
    return "Gala/Festival"
  return "Cong dong"


def _infer_job_field(name: str, company: str, description: str, responsibilities: str) -> str:
  text = f"{name} {company} {description} {responsibilities}".lower()
  if any(keyword in text for keyword in ("media", "content", "design", "reel", "livestream", "social", "creative", "truyen thong")):
    return "Truyen thong"
  if any(keyword in text for keyword in ("workshop", "seminar", "bootcamp", "lop", "tro giang", "thu vien", "du lieu", "research")):
    return "Hoc thuat"
  if any(keyword in text for keyword in ("hau can", "van hanh", "ops", "check-in", "ky thuat", "office", "set-up", "dieu phoi")):
    return "Van hanh"
  if any(keyword in text for keyword in ("hien mau", "tinh nguyen", "cong dong", "tiep suc")):
    return "Cong dong"
  return "Su kien"


def _infer_job_location_type(location: str, description: str) -> str:
  text = f"{location} {description}".lower()
  if "hybrid" in text:
    return "Hybrid"
  return "Trong truong" if any(keyword in location for keyword in ("NEU", "DH Kinh te Quoc dan", "KTX", "Campus")) else "Ngoai truong"
