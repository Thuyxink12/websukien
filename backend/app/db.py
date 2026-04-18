import os
import sqlite3
from pathlib import Path
from typing import Iterator


def get_db_path() -> str:
  db_path = os.getenv("TEVENTS_DB_PATH", "backend/data/tevents.sqlite")
  Path(db_path).parent.mkdir(parents=True, exist_ok=True)
  return db_path


def connect() -> sqlite3.Connection:
  conn = sqlite3.connect(get_db_path(), check_same_thread=False)
  conn.row_factory = sqlite3.Row
  return conn


def init_db() -> None:
  schema_sql = """
  PRAGMA journal_mode=WAL;

  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    points INTEGER NOT NULL DEFAULT 0,
    school TEXT NOT NULL,
    major TEXT NOT NULL,
    avatar TEXT,
    createdAt TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS events (
    id TEXT PRIMARY KEY,
    img TEXT NOT NULL,
    category TEXT NOT NULL,
    field TEXT NOT NULL DEFAULT '',
    locationType TEXT NOT NULL DEFAULT '',
    benefitType TEXT NOT NULL DEFAULT '',
    formatType TEXT NOT NULL DEFAULT '',
    name TEXT NOT NULL,
    address TEXT NOT NULL,
    hours INTEGER NOT NULL,
    datetime TEXT NOT NULL,
    description TEXT NOT NULL,
    schedule TEXT NOT NULL,
    requirements TEXT NOT NULL,
    benefits TEXT NOT NULL,
    contact TEXT NOT NULL,
    maxAttendees INTEGER NOT NULL,
    registeredCount INTEGER NOT NULL DEFAULT 0,
    pointsReward INTEGER NOT NULL,
    createdBy TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS jobs (
    id TEXT PRIMARY KEY,
    img TEXT NOT NULL,
    name TEXT NOT NULL,
    company TEXT NOT NULL,
    field TEXT NOT NULL DEFAULT '',
    locationType TEXT NOT NULL DEFAULT '',
    benefitType TEXT NOT NULL DEFAULT '',
    formatType TEXT NOT NULL DEFAULT '',
    location TEXT NOT NULL,
    targetAudience TEXT NOT NULL,
    type TEXT NOT NULL,
    salary TEXT NOT NULL,
    description TEXT NOT NULL,
    responsibilities TEXT NOT NULL,
    requirements TEXT NOT NULL,
    benefits TEXT NOT NULL,
    contact TEXT NOT NULL,
    deadline TEXT NOT NULL,
    pointsReward INTEGER NOT NULL,
    createdBy TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS news (
    id TEXT PRIMARY KEY,
    tag TEXT NOT NULL,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    img TEXT NOT NULL,
    author TEXT NOT NULL,
    createdAt TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS registrations (
    id TEXT PRIMARY KEY,
    userId TEXT NOT NULL,
    eventId TEXT NOT NULL,
    datetime TEXT NOT NULL,
    pointsEarned INTEGER NOT NULL,
    UNIQUE(userId, eventId)
  );

  CREATE TABLE IF NOT EXISTS job_applications (
    id TEXT PRIMARY KEY,
    userId TEXT NOT NULL,
    jobId TEXT NOT NULL,
    datetime TEXT NOT NULL,
    pointsEarned INTEGER NOT NULL,
    coverLetter TEXT,
    UNIQUE(userId, jobId)
  );

  CREATE TABLE IF NOT EXISTS reports (
    id TEXT PRIMARY KEY,
    reporterId TEXT NOT NULL,
    targetType TEXT NOT NULL,
    targetId TEXT NOT NULL,
    targetName TEXT NOT NULL,
    reason TEXT NOT NULL,
    status TEXT NOT NULL,
    createdAt TEXT NOT NULL
  );
  """

  conn = connect()
  try:
    conn.executescript(schema_sql)
    _ensure_column(conn, "events", "field", "TEXT NOT NULL DEFAULT ''")
    _ensure_column(conn, "events", "locationType", "TEXT NOT NULL DEFAULT ''")
    _ensure_column(conn, "events", "benefitType", "TEXT NOT NULL DEFAULT ''")
    _ensure_column(conn, "events", "formatType", "TEXT NOT NULL DEFAULT ''")
    _ensure_column(conn, "jobs", "field", "TEXT NOT NULL DEFAULT ''")
    _ensure_column(conn, "jobs", "locationType", "TEXT NOT NULL DEFAULT ''")
    _ensure_column(conn, "jobs", "benefitType", "TEXT NOT NULL DEFAULT ''")
    _ensure_column(conn, "jobs", "formatType", "TEXT NOT NULL DEFAULT ''")
    conn.commit()
  finally:
    conn.close()


def _ensure_column(conn: sqlite3.Connection, table: str, column: str, definition: str) -> None:
  existing_columns = {row["name"] for row in conn.execute(f"PRAGMA table_info({table})").fetchall()}
  if column not in existing_columns:
    conn.execute(f"ALTER TABLE {table} ADD COLUMN {column} {definition}")


def iter_rows(conn: sqlite3.Connection, query: str, params: tuple = ()) -> Iterator[sqlite3.Row]:
  cur = conn.execute(query, params)
  rows = cur.fetchall()
  yield from rows

