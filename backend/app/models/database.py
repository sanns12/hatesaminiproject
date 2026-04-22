from datetime import datetime
from typing import List, Dict, Optional
import json
from pathlib import Path
import hashlib

# Use relative import instead of absolute
from ..database.mongodb import (
    students_collection, 
    admins_collection,
    feedback_collection, 
    votes_collection
)

# JSON file paths
BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "data"
STUDENTS_FILE = DATA_DIR / "students.json"
ADMIN_FILE = DATA_DIR / "admins.json"

DATA_DIR.mkdir(exist_ok=True)

def init_data_files():
    if not STUDENTS_FILE.exists():
        with open(STUDENTS_FILE, 'w') as f:
            json.dump([], f)
    if not ADMIN_FILE.exists():
        with open(ADMIN_FILE, 'w') as f:
            json.dump([
                {
                    "id": 1,
                    "email": "admin@forward.ai",
                    "password": "admin123",
                    "name": "Admin User",
                    "role": "super_admin"
                }
            ], f, indent=2)

init_data_files()

class StudentDatabase:
    def __init__(self):
        self.students = self._load_students()
    
    def _load_students(self):
        try:
            with open(STUDENTS_FILE, 'r') as f:
                return json.load(f)
        except:
            return []
    
    def _save_students(self):
        # Save to JSON
        with open(STUDENTS_FILE, 'w') as f:
            json.dump(self.students, f, indent=2)
        
        # Sync to MongoDB
        for student in self.students:
            try:
                students_collection.update_one(
                    {"id": student.get("id")},
                    {"$set": student},
                    upsert=True
                )
            except:
                pass
    
    def get_all_students(self) -> List[Dict]:
        return self.students
    
    def get_student_by_id(self, student_id: int) -> Optional[Dict]:
        for student in self.students:
            if student.get('id') == student_id:
                return student
        return None
    
    def get_student_by_email(self, email: str) -> Optional[Dict]:
        for student in self.students:
            if student.get('email') == email:
                return student
        return None
    
    def add_student(self, student_data: Dict) -> Dict:
        if self.students:
            student_id = max([s.get('id', 0) for s in self.students]) + 1
        else:
            student_id = 1
        
        student_data['id'] = student_id
        student_data['created_at'] = datetime.now().isoformat()
        student_data['updated_at'] = datetime.now().isoformat()
        
        student_data.setdefault('skills', [])
        student_data.setdefault('weak_skills', [])
        student_data.setdefault('recommended_roles', [])
        student_data.setdefault('level', 'MEDIUM')
        student_data.setdefault('readiness_score', 50)
        student_data.setdefault('department', 'Not Specified')
        
        self.students.append(student_data)
        self._save_students()
        return student_data
    
    def update_student(self, student_id: int, update_data: Dict) -> Optional[Dict]:
        for i, student in enumerate(self.students):
            if student.get('id') == student_id:
                update_data['updated_at'] = datetime.now().isoformat()
                self.students[i].update(update_data)
                self._save_students()
                return self.students[i]
        return None
    
    def delete_student(self, student_id: int) -> bool:
        for i, student in enumerate(self.students):
            if student.get('id') == student_id:
                self.students.pop(i)
                self._save_students()
                try:
                    students_collection.delete_one({"id": student_id})
                except:
                    pass
                return True
        return False
    
    def get_stats(self) -> Dict:
        students = self.students
        
        if not students:
            return {
                "total_students": 0,
                "active_this_week": 0,
                "placement_ready": 0,
                "average_score": 0,
                "level_distribution": {"HIGH": 0, "MEDIUM": 0, "LOW": 0},
                "top_skills": [],
                "interviews_scheduled": 0
            }
        
        high_ready = sum(1 for s in students if s.get('readiness_score', 0) >= 80)
        medium_ready = sum(1 for s in students if 50 <= s.get('readiness_score', 0) < 80)
        low_ready = sum(1 for s in students if s.get('readiness_score', 0) < 50)
        avg_score = sum(s.get('readiness_score', 0) for s in students) / len(students)
        
        skill_count = {}
        for student in students:
            for skill in student.get('skills', []):
                skill_lower = skill.lower()
                skill_count[skill_lower] = skill_count.get(skill_lower, 0) + 1
        
        top_skills = sorted(skill_count.items(), key=lambda x: x[1], reverse=True)[:5]
        
        return {
            "total_students": len(students),
            "active_this_week": len(students),
            "placement_ready": high_ready,
            "average_score": round(avg_score, 1),
            "level_distribution": {"HIGH": high_ready, "MEDIUM": medium_ready, "LOW": low_ready},
            "top_skills": [{"name": skill, "count": count} for skill, count in top_skills],
            "interviews_scheduled": 0
        }
    
    def get_skill_analytics(self) -> Dict:
        skill_data = {}
        for student in self.students:
            for skill in student.get('skills', []):
                skill_lower = skill.lower()
                if skill_lower not in skill_data:
                    skill_data[skill_lower] = {"name": skill, "count": 0, "students": []}
                skill_data[skill_lower]["count"] += 1
                skill_data[skill_lower]["students"].append(student.get('name', 'Unknown'))
        return {"skills": list(skill_data.values()), "total_unique_skills": len(skill_data)}
    
    def get_placement_stats(self) -> Dict:
        students = self.students
        interview_status = {"Offer Received": 0, "Final Round": 0, "Technical Round": 0, "Phone Screen": 0, "Not Started": len(students)}
        
        for student in students:
            status = student.get('interview_status', 'Not Started')
            if status in interview_status:
                interview_status[status] += 1
                if status != 'Not Started':
                    interview_status['Not Started'] -= 1
        
        return {
            "companies": [],
            "interview_status": interview_status,
            "total_applications": 0
        }
    
    def update_or_create_from_analysis(self, student_email: str, analysis_data: Dict) -> Dict:
        existing = self.get_student_by_email(student_email)
        
        student_data = {
            "email": student_email,
            "name": student_email.split('@')[0].capitalize(),
            "skills": analysis_data.get('detected_skills', []),
            "weak_skills": analysis_data.get('missing_skills', []),
            "readiness_score": analysis_data.get('readiness_score', 0),
            "level": analysis_data.get('level', 'MEDIUM'),
            "recommended_roles": analysis_data.get('recommended_roles', []),
            "last_analysis": datetime.now().isoformat(),
            "department": analysis_data.get('department', 'Not Specified')
        }
        
        if existing:
            existing_skills = set(existing.get('skills', []))
            new_skills = set(student_data.get('skills', []))
            student_data['skills'] = list(existing_skills.union(new_skills))
            
            existing_weak = set(existing.get('weak_skills', []))
            new_weak = set(student_data.get('weak_skills', []))
            student_data['weak_skills'] = list(existing_weak.union(new_weak))
            
            return self.update_student(existing.get('id'), student_data)
        else:
            return self.add_student(student_data)


class AdminDatabase:
    def __init__(self):
        self.admins = self._load_admins()
    
    def _load_admins(self):
        try:
            with open(ADMIN_FILE, 'r') as f:
                return json.load(f)
        except:
            return []
    
    def authenticate(self, email: str, password: str) -> Optional[Dict]:
        for admin in self.admins:
            if admin.get('email') == email and admin.get('password') == password:
                return {k: v for k, v in admin.items() if k != 'password'}
        return None


student_db = StudentDatabase()
admin_db = AdminDatabase()

print(f"Database initialized. Found {len(student_db.get_all_students())} students.")