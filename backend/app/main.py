import datetime as dt
import sqlite3
import time
from contextlib import asynccontextmanager
from typing import Any, Dict, List, Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from .db import connect, init_db
from .seed import seed_if_empty
from .schemas import (
  ActionResponse,
  ApplyJobRequest,
  AuthLoginRequest,
  AuthRegisterRequest,
  RegisterEventRequest,
  UserOut,
)


def _row_to_dict(row: sqlite3.Row) -> Dict[str, Any]:
  return {k: row[k] for k in row.keys()}


@asynccontextmanager
async def lifespan(app: FastAPI):
  init_db()
  seed_if_empty()
  yield


app = FastAPI(title="Tevents Backend (SQLite)")

app.add_middleware(
  CORSMiddleware,
  allow_origins=["*"],
  allow_credentials=True,
  allow_methods=["*"],
  allow_headers=["*"],
)


@app.get("/health")
def health() -> Dict[str, Any]:
  return {"ok": True}


@app.get("/events")
def get_events() -> List[Dict[str, Any]]:
  conn = connect()
  try:
    rows = conn.execute("SELECT * FROM events ORDER BY datetime ASC").fetchall()
    return [_row_to_dict(r) for r in rows]
  finally:
    conn.close()


@app.get("/jobs")
def get_jobs() -> List[Dict[str, Any]]:
  conn = connect()
  try:
    rows = conn.execute("SELECT * FROM jobs ORDER BY deadline ASC").fetchall()
    return [_row_to_dict(r) for r in rows]
  finally:
    conn.close()


@app.get("/news")
def get_news() -> List[Dict[str, Any]]:
  conn = connect()
  try:
    rows = conn.execute("SELECT * FROM news ORDER BY createdAt DESC").fetchall()
    return [_row_to_dict(r) for r in rows]
  finally:
    conn.close()


def _get_user_by_id(conn: sqlite3.Connection, user_id: str) -> Optional[sqlite3.Row]:
  return conn.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()


@app.post("/auth/login")
def login(payload: AuthLoginRequest) -> Dict[str, Any]:
  conn = connect()
  try:
    row = conn.execute(
      "SELECT * FROM users WHERE email = ? AND password = ?",
      (payload.email, payload.password),
    ).fetchone()
    if not row:
      raise HTTPException(status_code=401, detail="Email hoặc mật khẩu không đúng!")

    user_out = UserOut(
      id=row["id"],
      email=row["email"],
      name=row["name"],
      role=row["role"],
      points=row["points"],
      school=row["school"],
      major=row["major"],
      avatar=row["avatar"],
      createdAt=row["createdAt"],
    )

    return {"success": True, "message": f"Chào mừng {row['name']}!", "user": user_out}
  finally:
    conn.close()


@app.post("/auth/register")
def register(payload: AuthRegisterRequest) -> Dict[str, Any]:
  conn = connect()
  try:
    existing = conn.execute("SELECT id FROM users WHERE email = ?", (payload.email,)).fetchone()
    if existing:
      raise HTTPException(status_code=400, detail="Email đã được sử dụng!")

    user_id = f"u{int(time.time() * 1000)}"
    created_at = dt.date.today().isoformat()

    conn.execute(
      """
      INSERT INTO users (id, email, password, name, role, points, school, major, avatar, createdAt)
      VALUES (?, ?, ?, ?, 'user', 0, ?, ?, NULL, ?)
      """,
      (user_id, payload.email, payload.password, payload.name, payload.school, payload.major, created_at),
    )
    conn.commit()

    user_out = UserOut(
      id=user_id,
      email=payload.email,
      name=payload.name,
      role="user",
      points=0,
      school=payload.school,
      major=payload.major,
      avatar=None,
      createdAt=created_at,
    )

    return {"success": True, "message": "Đăng ký thành công! Chào mừng bạn đến với Tevents 🎉", "user": user_out}
  finally:
    conn.close()


@app.get("/users")
def get_users() -> List[Dict[str, Any]]:
  conn = connect()
  try:
    rows = conn.execute("SELECT id, email, name, role, points, school, major, avatar, createdAt FROM users").fetchall()
    return [_row_to_dict(r) for r in rows]
  finally:
    conn.close()


@app.get("/leaderboard")
def leaderboard() -> List[Dict[str, Any]]:
  conn = connect()
  try:
    rows = conn.execute(
      "SELECT id, email, name, role, points, school, major, avatar, createdAt FROM users WHERE role = 'user' ORDER BY points DESC"
    ).fetchall()
    return [_row_to_dict(r) for r in rows]
  finally:
    conn.close()


@app.post("/events/{event_id}/register")
def register_event(event_id: str, payload: RegisterEventRequest) -> ActionResponse:
  conn = connect()
  try:
    user = _get_user_by_id(conn, payload.userId)
    if not user:
      return ActionResponse(success=False, message="Người dùng không tồn tại!")

    event = conn.execute("SELECT * FROM events WHERE id = ?", (event_id,)).fetchone()
    if not event:
      return ActionResponse(success=False, message="Sự kiện không tồn tại!")

    already = conn.execute(
      "SELECT id FROM registrations WHERE userId = ? AND eventId = ?",
      (payload.userId, event_id),
    ).fetchone()
    if already:
      return ActionResponse(success=False, message="Bạn đã đăng ký sự kiện này rồi!")

    registered_count = int(event["registeredCount"])
    max_attendees = int(event["maxAttendees"])
    if registered_count >= max_attendees:
      return ActionResponse(success=False, message="Sự kiện đã đủ người tham gia!")

    reg_id = f"r{int(time.time() * 1000)}"
    datetime_str = dt.datetime.utcnow().isoformat()
    points_earned = int(event["pointsReward"])

    conn.execute(
      """
      INSERT INTO registrations (id, userId, eventId, datetime, pointsEarned)
      VALUES (?, ?, ?, ?, ?)
      """,
      (reg_id, payload.userId, event_id, datetime_str, points_earned),
    )
    conn.execute(
      "UPDATE events SET registeredCount = registeredCount + 1 WHERE id = ?",
      (event_id,),
    )
    conn.execute(
      "UPDATE users SET points = points + ? WHERE id = ?",
      (points_earned, payload.userId),
    )
    conn.commit()

    return ActionResponse(success=True, message=f"Đăng ký thành công! Bạn nhận được +{points_earned} điểm đoàn! 🎉")
  finally:
    conn.close()


@app.post("/jobs/{job_id}/apply")
def apply_job(job_id: str, payload: ApplyJobRequest) -> ActionResponse:
  conn = connect()
  try:
    user = _get_user_by_id(conn, payload.userId)
    if not user:
      return ActionResponse(success=False, message="Người dùng không tồn tại!")

    job = conn.execute("SELECT * FROM jobs WHERE id = ?", (job_id,)).fetchone()
    if not job:
      return ActionResponse(success=False, message="Vị trí không tồn tại!")

    already = conn.execute(
      "SELECT id FROM job_applications WHERE userId = ? AND jobId = ?",
      (payload.userId, job_id),
    ).fetchone()
    if already:
      return ActionResponse(success=False, message="Bạn đã ứng tuyển vị trí này rồi!")

    app_id = f"ja{int(time.time() * 1000)}"
    datetime_str = dt.datetime.utcnow().isoformat()
    points_earned = int(job["pointsReward"])

    conn.execute(
      """
      INSERT INTO job_applications (id, userId, jobId, datetime, pointsEarned, coverLetter)
      VALUES (?, ?, ?, ?, ?, ?)
      """,
      (app_id, payload.userId, job_id, datetime_str, points_earned, payload.coverLetter),
    )
    conn.execute(
      "UPDATE users SET points = points + ? WHERE id = ?",
      (points_earned, payload.userId),
    )
    conn.commit()

    return ActionResponse(success=True, message=f"Ứng tuyển thành công! Bạn nhận được +{points_earned} điểm đoàn! 🎉")
  finally:
    conn.close()

