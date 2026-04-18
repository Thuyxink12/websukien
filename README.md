
# Tevents website builder

## Running the code

This project has:

- a Vite frontend
- a FastAPI backend that serves the seeded data

### 1. Start the frontend

```bash
npm i
npm run dev
```

### 2. Start the backend

Open another terminal and run:

```bash
cd backend
.venv\Scripts\activate
uvicorn app.main:app --reload --port 8000
```

Frontend requests data from `http://127.0.0.1:8000` by default, so if the backend is not running the app can appear empty.

You can verify the backend is running by opening:

```text
http://127.0.0.1:8000/health
```

Expected response:

```json
{"ok": true}
```

### Seed accounts

- `admin@admin` / `admin`
- `thuy@neu` / `123456`
- `minh.anh@neu.edu.vn` / `123456`
- `tran.linh@neu.edu.vn` / `123456`
  
