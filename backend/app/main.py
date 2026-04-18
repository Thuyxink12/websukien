import datetime as dt
import sqlite3
import time
from contextlib import asynccontextmanager
from typing import Any, Dict, List, Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from .db import connect, init_db
from .schemas import (
  ActionResponse,
  ApplyJobRequest,
  AuthLoginRequest,
  AuthRegisterRequest,
  EventCreateRequest,
  EventUpdateRequest,
  JobCreateRequest,
  JobUpdateRequest,
  NewsCreateRequest,
  NewsUpdateRequest,
  RegisterEventRequest,
  ReportCreateRequest,
  ReportResolveRequest,
  UserOut,
  UserUpdateRequest,
)
from .seed import seed_if_empty


def _row_to_dict(row: sqlite3.Row) -> Dict[str, Any]:
  return {k: row[k] for k in row.keys()}


def _fetch_one_or_404(conn: sqlite3.Connection, table: str, item_id: str) -> sqlite3.Row:
  row = conn.execute(f"SELECT * FROM {table} WHERE id = ?", (item_id,)).fetchone()
  if not row:
    raise HTTPException(status_code=404, detail=f"{table[:-1].title()} not found")
  return row


def _build_update_query(table: str, item_id: str, payload: Dict[str, Any]) -> tuple[str, List[Any]]:
  fields = list(payload.keys())
  assignments = ", ".join(f"{field} = ?" for field in fields)
  values = list(payload.values())
  values.append(item_id)
  return f"UPDATE {table} SET {assignments} WHERE id = ?", values


def _get_user_by_id(conn: sqlite3.Connection, user_id: str) -> Optional[sqlite3.Row]:
  return conn.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()


@asynccontextmanager
async def lifespan(app: FastAPI):
  init_db()
  seed_if_empty()
  yield


app = FastAPI(title="Tevents Backend (SQLite)", lifespan=lifespan)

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


@app.post("/events")
def create_event(payload: EventCreateRequest) -> Dict[str, Any]:
  conn = connect()
  try:
    if not _get_user_by_id(conn, payload.createdBy):
      raise HTTPException(status_code=400, detail="Creator not found")

    event_id = f"ev{int(time.time() * 1000)}"
    conn.execute(
      """
      INSERT INTO events
      (id, img, category, field, locationType, benefitType, formatType, name, address, hours, datetime, description, schedule, requirements, benefits, contact, maxAttendees, registeredCount, pointsReward, createdBy)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)
      """,
      (
        event_id,
        payload.img,
        payload.category,
        payload.field,
        payload.locationType,
        payload.benefitType,
        payload.formatType,
        payload.name,
        payload.address,
        payload.hours,
        payload.datetime,
        payload.description,
        payload.schedule,
        payload.requirements,
        payload.benefits,
        payload.contact,
        payload.maxAttendees,
        payload.pointsReward,
        payload.createdBy,
      ),
    )
    conn.commit()
    return _row_to_dict(_fetch_one_or_404(conn, "events", event_id))
  finally:
    conn.close()


@app.put("/events/{event_id}")
def update_event(event_id: str, payload: EventUpdateRequest) -> Dict[str, Any]:
  conn = connect()
  try:
    event = _fetch_one_or_404(conn, "events", event_id)
    changes = payload.model_dump(exclude_unset=True)
    if not changes:
      return _row_to_dict(event)

    max_attendees = changes.get("maxAttendees", event["maxAttendees"])
    registered_count = changes.get("registeredCount", event["registeredCount"])
    if int(registered_count) > int(max_attendees):
      raise HTTPException(status_code=400, detail="registeredCount cannot exceed maxAttendees")

    query, values = _build_update_query("events", event_id, changes)
    conn.execute(query, values)
    conn.commit()
    return _row_to_dict(_fetch_one_or_404(conn, "events", event_id))
  finally:
    conn.close()


@app.delete("/events/{event_id}")
def delete_event(event_id: str) -> ActionResponse:
  conn = connect()
  try:
    _fetch_one_or_404(conn, "events", event_id)
    conn.execute("DELETE FROM registrations WHERE eventId = ?", (event_id,))
    conn.execute("DELETE FROM events WHERE id = ?", (event_id,))
    conn.commit()
    return ActionResponse(success=True, message="Event deleted")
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


@app.post("/jobs")
def create_job(payload: JobCreateRequest) -> Dict[str, Any]:
  conn = connect()
  try:
    if not _get_user_by_id(conn, payload.createdBy):
      raise HTTPException(status_code=400, detail="Creator not found")

    job_id = f"j{int(time.time() * 1000)}"
    conn.execute(
      """
      INSERT INTO jobs
      (id, img, name, company, field, locationType, benefitType, formatType, location, targetAudience, type, salary, description, responsibilities, requirements, benefits, contact, deadline, pointsReward, createdBy)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      """,
      (
        job_id,
        payload.img,
        payload.name,
        payload.company,
        payload.field,
        payload.locationType,
        payload.benefitType,
        payload.formatType,
        payload.location,
        payload.targetAudience,
        payload.type,
        payload.salary,
        payload.description,
        payload.responsibilities,
        payload.requirements,
        payload.benefits,
        payload.contact,
        payload.deadline,
        payload.pointsReward,
        payload.createdBy,
      ),
    )
    conn.commit()
    return _row_to_dict(_fetch_one_or_404(conn, "jobs", job_id))
  finally:
    conn.close()


@app.put("/jobs/{job_id}")
def update_job(job_id: str, payload: JobUpdateRequest) -> Dict[str, Any]:
  conn = connect()
  try:
    job = _fetch_one_or_404(conn, "jobs", job_id)
    changes = payload.model_dump(exclude_unset=True)
    if not changes:
      return _row_to_dict(job)

    query, values = _build_update_query("jobs", job_id, changes)
    conn.execute(query, values)
    conn.commit()
    return _row_to_dict(_fetch_one_or_404(conn, "jobs", job_id))
  finally:
    conn.close()


@app.delete("/jobs/{job_id}")
def delete_job(job_id: str) -> ActionResponse:
  conn = connect()
  try:
    _fetch_one_or_404(conn, "jobs", job_id)
    conn.execute("DELETE FROM job_applications WHERE jobId = ?", (job_id,))
    conn.execute("DELETE FROM jobs WHERE id = ?", (job_id,))
    conn.commit()
    return ActionResponse(success=True, message="Job deleted")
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


@app.post("/news")
def create_news(payload: NewsCreateRequest) -> Dict[str, Any]:
  conn = connect()
  try:
    news_id = f"n{int(time.time() * 1000)}"
    created_at = dt.date.today().isoformat()
    conn.execute(
      """
      INSERT INTO news (id, tag, title, content, img, author, createdAt)
      VALUES (?, ?, ?, ?, ?, ?, ?)
      """,
      (news_id, payload.tag, payload.title, payload.content, payload.img, payload.author, created_at),
    )
    conn.commit()
    return _row_to_dict(_fetch_one_or_404(conn, "news", news_id))
  finally:
    conn.close()


@app.put("/news/{news_id}")
def update_news(news_id: str, payload: NewsUpdateRequest) -> Dict[str, Any]:
  conn = connect()
  try:
    news_item = _fetch_one_or_404(conn, "news", news_id)
    changes = payload.model_dump(exclude_unset=True)
    if not changes:
      return _row_to_dict(news_item)

    query, values = _build_update_query("news", news_id, changes)
    conn.execute(query, values)
    conn.commit()
    return _row_to_dict(_fetch_one_or_404(conn, "news", news_id))
  finally:
    conn.close()


@app.delete("/news/{news_id}")
def delete_news(news_id: str) -> ActionResponse:
  conn = connect()
  try:
    _fetch_one_or_404(conn, "news", news_id)
    conn.execute("DELETE FROM news WHERE id = ?", (news_id,))
    conn.commit()
    return ActionResponse(success=True, message="News deleted")
  finally:
    conn.close()


@app.post("/auth/login")
def login(payload: AuthLoginRequest) -> Dict[str, Any]:
  conn = connect()
  try:
    row = conn.execute(
      "SELECT * FROM users WHERE email = ? AND password = ?",
      (payload.email, payload.password),
    ).fetchone()
    if not row:
      raise HTTPException(status_code=401, detail="Email or password is incorrect")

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

    return {"success": True, "message": f"Welcome {row['name']}!", "user": user_out}
  finally:
    conn.close()


@app.post("/auth/register")
def register(payload: AuthRegisterRequest) -> Dict[str, Any]:
  conn = connect()
  try:
    existing = conn.execute("SELECT id FROM users WHERE email = ?", (payload.email,)).fetchone()
    if existing:
      raise HTTPException(status_code=400, detail="Email already exists")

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

    return {"success": True, "message": "Registration successful", "user": user_out}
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


@app.get("/users/{user_id}")
def get_user(user_id: str) -> Dict[str, Any]:
  conn = connect()
  try:
    row = conn.execute(
      "SELECT id, email, name, role, points, school, major, avatar, createdAt FROM users WHERE id = ?",
      (user_id,),
    ).fetchone()
    if not row:
      raise HTTPException(status_code=404, detail="User not found")
    return _row_to_dict(row)
  finally:
    conn.close()


@app.put("/users/{user_id}")
def update_user(user_id: str, payload: UserUpdateRequest) -> Dict[str, Any]:
  conn = connect()
  try:
    _fetch_one_or_404(conn, "users", user_id)
    changes = payload.model_dump(exclude_unset=True)
    if not changes:
      return get_user(user_id)

    if "email" in changes:
      existing = conn.execute("SELECT id FROM users WHERE email = ? AND id <> ?", (changes["email"], user_id)).fetchone()
      if existing:
        raise HTTPException(status_code=400, detail="Email already exists")

    query, values = _build_update_query("users", user_id, changes)
    conn.execute(query, values)
    conn.commit()
    row = conn.execute(
      "SELECT id, email, name, role, points, school, major, avatar, createdAt FROM users WHERE id = ?",
      (user_id,),
    ).fetchone()
    return _row_to_dict(row)
  finally:
    conn.close()


@app.delete("/users/{user_id}")
def delete_user(user_id: str) -> ActionResponse:
  conn = connect()
  try:
    _fetch_one_or_404(conn, "users", user_id)
    conn.execute("DELETE FROM registrations WHERE userId = ?", (user_id,))
    conn.execute("DELETE FROM job_applications WHERE userId = ?", (user_id,))
    conn.execute("DELETE FROM reports WHERE reporterId = ?", (user_id,))
    conn.execute("DELETE FROM users WHERE id = ?", (user_id,))
    conn.commit()
    return ActionResponse(success=True, message="User deleted")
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


@app.get("/registrations")
def get_registrations() -> List[Dict[str, Any]]:
  conn = connect()
  try:
    rows = conn.execute("SELECT * FROM registrations ORDER BY datetime DESC").fetchall()
    return [_row_to_dict(r) for r in rows]
  finally:
    conn.close()


@app.get("/job-applications")
def get_job_applications() -> List[Dict[str, Any]]:
  conn = connect()
  try:
    rows = conn.execute("SELECT * FROM job_applications ORDER BY datetime DESC").fetchall()
    return [_row_to_dict(r) for r in rows]
  finally:
    conn.close()


@app.get("/reports")
def get_reports() -> List[Dict[str, Any]]:
  conn = connect()
  try:
    rows = conn.execute("SELECT * FROM reports ORDER BY createdAt DESC").fetchall()
    return [_row_to_dict(r) for r in rows]
  finally:
    conn.close()


@app.post("/reports")
def create_report(payload: ReportCreateRequest) -> Dict[str, Any]:
  conn = connect()
  try:
    if not _get_user_by_id(conn, payload.reporterId):
      raise HTTPException(status_code=400, detail="Reporter not found")

    report_id = f"rep{int(time.time() * 1000)}"
    created_at = dt.datetime.utcnow().isoformat()
    conn.execute(
      """
      INSERT INTO reports (id, reporterId, targetType, targetId, targetName, reason, status, createdAt)
      VALUES (?, ?, ?, ?, ?, ?, 'pending', ?)
      """,
      (
        report_id,
        payload.reporterId,
        payload.targetType,
        payload.targetId,
        payload.targetName,
        payload.reason,
        created_at,
      ),
    )
    conn.commit()
    return _row_to_dict(_fetch_one_or_404(conn, "reports", report_id))
  finally:
    conn.close()


@app.patch("/reports/{report_id}")
def resolve_report(report_id: str, payload: ReportResolveRequest) -> Dict[str, Any]:
  conn = connect()
  try:
    _fetch_one_or_404(conn, "reports", report_id)
    conn.execute("UPDATE reports SET status = ? WHERE id = ?", (payload.status, report_id))
    conn.commit()
    return _row_to_dict(_fetch_one_or_404(conn, "reports", report_id))
  finally:
    conn.close()


@app.post("/events/{event_id}/register")
def register_event(event_id: str, payload: RegisterEventRequest) -> ActionResponse:
  conn = connect()
  try:
    user = _get_user_by_id(conn, payload.userId)
    if not user:
      return ActionResponse(success=False, message="User not found")

    event = conn.execute("SELECT * FROM events WHERE id = ?", (event_id,)).fetchone()
    if not event:
      return ActionResponse(success=False, message="Event not found")

    already = conn.execute(
      "SELECT id FROM registrations WHERE userId = ? AND eventId = ?",
      (payload.userId, event_id),
    ).fetchone()
    if already:
      return ActionResponse(success=False, message="Already registered for this event")

    registered_count = int(event["registeredCount"])
    max_attendees = int(event["maxAttendees"])
    if registered_count >= max_attendees:
      return ActionResponse(success=False, message="Event is full")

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
    conn.execute("UPDATE events SET registeredCount = registeredCount + 1 WHERE id = ?", (event_id,))
    conn.execute("UPDATE users SET points = points + ? WHERE id = ?", (points_earned, payload.userId))
    conn.commit()

    return ActionResponse(success=True, message=f"Registered successfully. +{points_earned} points")
  finally:
    conn.close()


@app.post("/jobs/{job_id}/apply")
def apply_job(job_id: str, payload: ApplyJobRequest) -> ActionResponse:
  conn = connect()
  try:
    user = _get_user_by_id(conn, payload.userId)
    if not user:
      return ActionResponse(success=False, message="User not found")

    job = conn.execute("SELECT * FROM jobs WHERE id = ?", (job_id,)).fetchone()
    if not job:
      return ActionResponse(success=False, message="Job not found")

    already = conn.execute(
      "SELECT id FROM job_applications WHERE userId = ? AND jobId = ?",
      (payload.userId, job_id),
    ).fetchone()
    if already:
      return ActionResponse(success=False, message="Already applied for this job")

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
    conn.execute("UPDATE users SET points = points + ? WHERE id = ?", (points_earned, payload.userId))
    conn.commit()

    return ActionResponse(success=True, message=f"Applied successfully. +{points_earned} points")
  finally:
    conn.close()
