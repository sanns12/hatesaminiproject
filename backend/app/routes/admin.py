from fastapi import APIRouter, HTTPException, Query
from typing import Optional
from datetime import datetime
from app.models.database import student_db, admin_db

router = APIRouter(prefix="/admin", tags=["Admin"])

@router.post("/login")
async def admin_login(email: str, password: str):
    """Admin login endpoint"""
    admin = admin_db.authenticate(email, password)
    if not admin:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    return {
        "success": True,
        "admin": admin,
        "token": "demo-jwt-token"
    }

@router.get("/dashboard/stats")
async def get_dashboard_stats():
    """Get overall dashboard statistics"""
    return student_db.get_stats()

@router.get("/analytics/skills")
async def get_skill_analytics():
    """Get skill distribution analytics"""
    return student_db.get_skill_analytics()

@router.get("/analytics/placement")
async def get_placement_stats():
    """Get placement statistics"""
    return student_db.get_placement_stats()

@router.get("/students")
async def get_all_students(
    search: Optional[str] = None,
    skill: Optional[str] = None,
    level: Optional[str] = None,
    department: Optional[str] = None,
    limit: int = 100,
    offset: int = 0
):
    """Get all students with filters"""
    students = student_db.get_all_students()
    
    # Filter by search
    if search:
        search_lower = search.lower()
        students = [s for s in students if search_lower in s.get('name', '').lower() or search_lower in s.get('email', '').lower()]
    
    # Filter by skill
    if skill:
        skill_lower = skill.lower()
        students = [s for s in students if any(skill_lower in sk.lower() for sk in s.get('skills', []))]
    
    # Filter by level
    if level:
        students = [s for s in students if s.get('level') == level]
    
    # Filter by department
    if department:
        students = [s for s in students if s.get('department') == department]
    
    total = len(students)
    paginated = students[offset:offset + limit]
    
    return {
        "total": total,
        "limit": limit,
        "offset": offset,
        "students": paginated
    }

@router.get("/students/{student_id}")
async def get_student_by_id(student_id: int):
    student = student_db.get_student_by_id(student_id)
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    return student

@router.post("/students")
async def create_student(
    name: str,
    email: str,
    skills: str = "",
    department: str = "Not Specified",
    readiness_score: int = 50,
    level: str = "MEDIUM"
):
    """Create a new student"""
    try:
        skills_list = [s.strip() for s in skills.split(",") if s.strip()]
        
        student_data = {
            "name": name,
            "email": email,
            "skills": skills_list,
            "weak_skills": [],
            "readiness_score": readiness_score,
            "level": level,
            "recommended_roles": [],
            "last_analysis": datetime.now().isoformat(),
            "department": department
        }
        
        student = student_db.add_student(student_data)
        return {"success": True, "student": student}
    except Exception as e:
        print(f"Error adding student: {e}")
        return {"success": False, "error": str(e)}

@router.delete("/students/{student_id}")
async def delete_student(student_id: int):
    deleted = student_db.delete_student(student_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Student not found")
    return {"success": True, "message": "Student deleted"}

@router.post("/demo/generate")
async def generate_demo_data():
    """Generate demo student data with departments"""
    try:
        demo_students = [
            {
                "name": "Daniel Johnson",
                "email": "daniel@forward.ai",
                "skills": ["Python", "JavaScript", "React", "SQL", "Node.js"],
                "weak_skills": ["Docker", "AWS", "System Design"],
                "readiness_score": 78,
                "level": "MEDIUM",
                "recommended_roles": ["Frontend Developer", "Backend Developer"],
                "department": "Computer Science"
            },
            {
                "name": "Sarah Williams",
                "email": "sarah@forward.ai",
                "skills": ["Python", "Machine Learning", "TensorFlow", "Pandas", "NumPy"],
                "weak_skills": ["System Design", "Cloud Architecture"],
                "readiness_score": 92,
                "level": "HIGH",
                "recommended_roles": ["Machine Learning Engineer", "Data Scientist"],
                "department": "Data Science"
            },
            {
                "name": "Michael Chen",
                "email": "michael@forward.ai",
                "skills": ["Java", "SQL", "HTML", "CSS"],
                "weak_skills": ["React", "Node.js", "Docker"],
                "readiness_score": 45,
                "level": "LOW",
                "recommended_roles": ["Backend Developer"],
                "department": "Computer Science"
            },
            {
                "name": "Emily Rodriguez",
                "email": "emily@forward.ai",
                "skills": ["JavaScript", "React", "Node.js", "MongoDB"],
                "weak_skills": ["AWS", "Docker"],
                "readiness_score": 68,
                "level": "MEDIUM",
                "recommended_roles": ["Full Stack Developer"],
                "department": "Information Technology"
            },
            {
                "name": "David Kim",
                "email": "david@forward.ai",
                "skills": ["Python", "Docker", "Kubernetes", "AWS"],
                "weak_skills": ["React", "Frontend"],
                "readiness_score": 85,
                "level": "HIGH",
                "recommended_roles": ["DevOps Engineer", "Backend Developer"],
                "department": "Computer Science"
            }
        ]
        
        created = 0
        for student in demo_students:
            existing = student_db.get_student_by_email(student["email"])
            if not existing:
                student_db.add_student(student)
                created += 1
        
        return {"message": f"Created {created} new demo students", "success": True}
    except Exception as e:
        print(f"Error generating demo data: {e}")
        return {"message": f"Error: {str(e)}", "success": False}

@router.get("/health")
async def health_check():
    return {"status": "healthy", "service": "admin", "student_count": len(student_db.get_all_students())}