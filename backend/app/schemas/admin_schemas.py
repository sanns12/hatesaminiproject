from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import datetime

class StudentBase(BaseModel):
    name: str
    email: str
    phone: Optional[str] = None
    location: Optional[str] = None
    department: Optional[str] = None
    year: Optional[str] = None
    skills: List[str] = []
    weak_skills: List[str] = []
    projects: int = 0
    internships: int = 0
    applied_companies: List[str] = []
    interview_status: str = "Not Started"
    readiness_score: Optional[float] = None
    level: Optional[str] = None

class StudentCreate(StudentBase):
    pass

class StudentUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    department: Optional[str] = None
    year: Optional[str] = None
    skills: Optional[List[str]] = None
    weak_skills: Optional[List[str]] = None
    projects: Optional[int] = None
    internships: Optional[int] = None
    applied_companies: Optional[List[str]] = None
    interview_status: Optional[str] = None
    readiness_score: Optional[float] = None
    level: Optional[str] = None

class StudentResponse(StudentBase):
    id: int
    created_at: str
    updated_at: str
    
    class Config:
        from_attributes = True

class AdminLogin(BaseModel):
    email: str
    password: str

class AdminResponse(BaseModel):
    id: int
    email: str
    name: str
    role: str

class DashboardStats(BaseModel):
    total_students: int
    active_this_week: int
    placement_ready: int
    average_score: float
    level_distribution: Dict[str, int]
    top_skills: List[Dict[str, Any]]
    interviews_scheduled: int

class SkillAnalytics(BaseModel):
    skills: List[Dict[str, Any]]
    total_unique_skills: int

class PlacementStats(BaseModel):
    companies: List[Dict[str, Any]]
    interview_status: Dict[str, int]
    total_applications: int

class BulkImportResponse(BaseModel):
    success: int
    failed: int
    errors: List[str]