# Tevents Backend (SQLite + FastAPI)

Backend nay dung SQLite de luu du lieu su kien, viec lam, tin tuc, bao cao va diem doan.

## Thu muc dung de chay lenh

Tat ca lenh ben duoi can duoc chay trong thu muc `g:\Tevents\backend`.

Neu ban dang o thu muc goc `g:\Tevents`, hay chay:

```powershell
cd backend
```

## Cai dat

```powershell
cd g:\Tevents\backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

Neu da co san `.venv` thi chi can:

```powershell
cd g:\Tevents\backend
.venv\Scripts\activate
pip install -r requirements.txt
```

## Chay server

```powershell
cd g:\Tevents\backend
.venv\Scripts\activate
uvicorn app.main:app --reload --port 8000
```

## Kiem tra backend da chay chua

Mo trinh duyet tai:

```text
http://127.0.0.1:8000/health
```

Neu thay:

```json
{"ok": true}
```

thi backend da chay thanh cong.

## Luu y

- Frontend mac dinh goi API toi `http://127.0.0.1:8000`.
- Neu chi chay `npm run dev` ma khong chay backend, giao dien co the khong hien du lieu.

## API chinh
- `GET /health`
- `POST /auth/login`
- `POST /auth/register`
- `GET /users`
- `GET /users/{user_id}`
- `PUT /users/{user_id}`
- `DELETE /users/{user_id}`
- `GET /events`
- `POST /events`
- `PUT /events/{event_id}`
- `DELETE /events/{event_id}`
- `POST /events/{event_id}/register`
- `GET /jobs`
- `POST /jobs`
- `PUT /jobs/{job_id}`
- `DELETE /jobs/{job_id}`
- `POST /jobs/{job_id}/apply`
- `GET /news`
- `POST /news`
- `PUT /news/{news_id}`
- `DELETE /news/{news_id}`
- `GET /leaderboard`
- `GET /registrations`
- `GET /job-applications`
- `GET /reports`
- `POST /reports`
- `PATCH /reports/{report_id}`

## Seed accounts
- `admin@admin` / `admin`
- `thuy@neu` / `123456`
- `minh.anh@neu.edu.vn` / `123456`
- `tran.linh@neu.edu.vn` / `123456`
