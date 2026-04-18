from typing import Literal, Optional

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


class EventBase(BaseModel):
  img: str
  category: str
  field: str = "Khac"
  locationType: str = "Trong truong"
  benefitType: str = "+3 diem"
  formatType: str = "Cong dong"
  name: str
  address: str
  hours: int
  datetime: str
  description: str
  schedule: str
  requirements: str
  benefits: str
  contact: str
  maxAttendees: int
  pointsReward: int


class EventCreateRequest(EventBase):
  createdBy: str


class EventUpdateRequest(BaseModel):
  img: Optional[str] = None
  category: Optional[str] = None
  field: Optional[str] = None
  locationType: Optional[str] = None
  benefitType: Optional[str] = None
  formatType: Optional[str] = None
  name: Optional[str] = None
  address: Optional[str] = None
  hours: Optional[int] = None
  datetime: Optional[str] = None
  description: Optional[str] = None
  schedule: Optional[str] = None
  requirements: Optional[str] = None
  benefits: Optional[str] = None
  contact: Optional[str] = None
  maxAttendees: Optional[int] = None
  registeredCount: Optional[int] = None
  pointsReward: Optional[int] = None
  createdBy: Optional[str] = None


class JobBase(BaseModel):
  img: str
  name: str
  company: str
  field: str = "Su kien"
  locationType: str = "Trong truong"
  benefitType: str = "+3 diem"
  formatType: str = "Cong tac vien"
  location: str
  targetAudience: str
  type: str
  salary: str
  description: str
  responsibilities: str
  requirements: str
  benefits: str
  contact: str
  deadline: str
  pointsReward: int


class JobCreateRequest(JobBase):
  createdBy: str


class JobUpdateRequest(BaseModel):
  img: Optional[str] = None
  name: Optional[str] = None
  company: Optional[str] = None
  field: Optional[str] = None
  locationType: Optional[str] = None
  benefitType: Optional[str] = None
  formatType: Optional[str] = None
  location: Optional[str] = None
  targetAudience: Optional[str] = None
  type: Optional[str] = None
  salary: Optional[str] = None
  description: Optional[str] = None
  responsibilities: Optional[str] = None
  requirements: Optional[str] = None
  benefits: Optional[str] = None
  contact: Optional[str] = None
  deadline: Optional[str] = None
  pointsReward: Optional[int] = None
  createdBy: Optional[str] = None


class NewsCreateRequest(BaseModel):
  tag: str
  title: str
  content: str
  img: str
  author: str


class NewsUpdateRequest(BaseModel):
  tag: Optional[str] = None
  title: Optional[str] = None
  content: Optional[str] = None
  img: Optional[str] = None
  author: Optional[str] = None
  createdAt: Optional[str] = None


class UserUpdateRequest(BaseModel):
  email: Optional[str] = None
  password: Optional[str] = None
  name: Optional[str] = None
  role: Optional[str] = None
  points: Optional[int] = None
  school: Optional[str] = None
  major: Optional[str] = None
  avatar: Optional[str] = None
  createdAt: Optional[str] = None


class ReportCreateRequest(BaseModel):
  reporterId: str
  targetType: Literal["event", "job", "news", "user"]
  targetId: str
  targetName: str
  reason: str


class ReportResolveRequest(BaseModel):
  status: Literal["resolved", "dismissed"]

