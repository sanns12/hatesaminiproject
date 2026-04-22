from typing import List, Dict, Optional
from app.models.database import student_db, admin_db
from app.schemas.admin_schemas import StudentCreate, StudentUpdate

class AdminService:
    def __init__(self):
        self.student_db = student_db
        self.admin_db = admin_db
    
    # Authentication
    def authenticate_admin(self, email: str, password: str) -> Optional[Dict]:
        return self.admin_db.authenticate(email, password)
    
    # Student Management
    def get_all_students(self) -> List[Dict]:
        return self.student_db.get_all_students()
    
    def get_student_by_id(self, student_id: int) -> Optional[Dict]:
        return self.student_db.get_student_by_id(student_id)
    
    def create_student(self, student_data: StudentCreate) -> Dict:
        return self.student_db.add_student(student_data.model_dump())
    
    def update_student(self, student_id: int, student_data: StudentUpdate) -> Optional[Dict]:
        update_dict = {k: v for k, v in student_data.model_dump().items() if v is not None}
        return self.student_db.update_student(student_id, update_dict)
    
    def delete_student(self, student_id: int) -> bool:
        return self.student_db.delete_student(student_id)
    
    def bulk_import_students(self, students: List[StudentCreate]) -> Dict:
        success = 0
        failed = 0
        errors = []
        
        for student in students:
            try:
                self.create_student(student)
                success += 1
            except Exception as e:
                failed += 1
                errors.append(f"Error importing {student.name}: {str(e)}")
        
        return {
            "success": success,
            "failed": failed,
            "errors": errors
        }
    
    # Analytics
    def get_dashboard_stats(self) -> Dict:
        return self.student_db.get_stats()
    
    def get_skill_analytics(self) -> Dict:
        return self.student_db.get_skill_analytics()
    
    def get_placement_stats(self) -> Dict:
        return self.student_db.get_placement_stats()
    
    def get_students_by_skill(self, skill_name: str) -> List[Dict]:
        return self.student_db.get_students_by_skill(skill_name)
    
    # Export
    def export_students_data(self, format: str = "json") -> Dict:
        students = self.get_all_students()
        
        if format == "json":
            return {"data": students, "count": len(students)}
        elif format == "csv":
            # Convert to CSV format
            headers = ["id", "name", "email", "skills", "readiness_score", "level", "interview_status"]
            csv_data = [headers]
            for s in students:
                row = [
                    s.get('id'),
                    s.get('name'),
                    s.get('email'),
                    ", ".join(s.get('skills', [])),
                    s.get('readiness_score'),
                    s.get('level'),
                    s.get('interview_status')
                ]
                csv_data.append(row)
            return {"data": csv_data, "count": len(students)}
        
        return {"data": students, "count": len(students)}

admin_service = AdminService()