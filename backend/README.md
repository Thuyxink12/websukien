# Tevents Backend (SQLite + FastAPI)

Backend dùng SQLite để lưu dữ liệu sự kiện/việc làm/tin tức + điểm đoàn.

## Cài đặt
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

## Chạy server
```bash
uvicorn app.main:app --reload --port 8000
```

API chính (port mặc định `8000`):
- `GET /health`
- `POST /auth/login`
- `POST /auth/register`
- `GET /events`
- `GET /jobs`
- `GET /news`
- `GET /leaderboard`
- `POST /events/{event_id}/register` (body: `{ "userId": "..." }`)
- `POST /jobs/{job_id}/apply` (body: `{ "userId": "...", "coverLetter"?: "..." }`)

## Tài khoản seed (dev)
- `admin@admin` / `admin`
- `thuy@neu` / `123456`
- `minh.anh@neu.edu.vn` / `123456`
- `tran.linh@neu.edu.vn` / `123456`

