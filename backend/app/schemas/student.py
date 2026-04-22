from pydantic import BaseModel
from typing import List, Optional

class Student(BaseModel):
    name: str
    email: str
    branch: str
    cgpa: float
    skills: List[str]
    projects: List[str]
    experience: Optional[str] = None
