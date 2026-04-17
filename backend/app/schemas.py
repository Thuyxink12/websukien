from typing import Optional

from pydantic import BaseModel


class AuthLoginRequest(BaseModel):
  email: str
  password: str


class AuthRegisterRequest(BaseModel):
  email: str
  password: str
  name: str
  school: str
  major: str


class UserOut(BaseModel):
  id: str
  email: str
  name: str
  role: str
  points: int
  school: str
  major: str
  avatar: Optional[str] = None
  createdAt: str


class RegisterEventRequest(BaseModel):
  userId: str


class ApplyJobRequest(BaseModel):
  userId: str
  coverLetter: Optional[str] = None


class ActionResponse(BaseModel):
  success: bool
  message: str

