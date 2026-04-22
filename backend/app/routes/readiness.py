from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from typing import Optional, List
import io
import PyPDF2
from datetime import datetime
import re

from app.services.skill_extractor import extract_skills, extract_missing_skills, extract_soft_skills, extract_department
from app.services.ml_predictor import predict_readiness
from app.services.role_recommender import recommend_roles
from app.services.feedback_generator import generate_feedback
from app.models.database import student_db

router = APIRouter(prefix="/readiness", tags=["Readiness"])

def extract_text_from_pdf(file) -> str:
    """Extract text from PDF file"""
    try:
        pdf_reader = PyPDF2.PdfReader(file)
        text = ""
        for page in pdf_reader.pages:
            extracted = page.extract_text()
            if extracted:
                text += extracted
        return text
    except Exception as e:
        print(f"Error extracting PDF: {e}")
        return ""

def extract_projects_and_internships(text: str) -> tuple:
    """Extract project and internship information from text"""
    text_lower = text.lower()
    
    project_keywords = ["project", "built", "developed", "created", "implemented", "designed"]
    project_count = sum(1 for keyword in project_keywords if keyword in text_lower)
    projects = min(max(project_count, 1), 5)
    
    internship_keywords = ["intern", "internship", "worked at", "summer intern", "trainee"]
    internship_count = sum(1 for keyword in internship_keywords if keyword in text_lower)
    internships = min(internship_count, 3)
    
    return projects, internships

@router.post("/analyze")
async def analyze_readiness(
    file: Optional[UploadFile] = File(None),
    text: Optional[str] = Form(None),
    student_email: Optional[str] = Form(None),
    department: Optional[str] = Form(None)
):
    """Analyze resume using Random Forest ML model"""
    
    if not file and not text:
        raise HTTPException(status_code=400, detail="Provide either resume file or text")
    
    extracted_text = ""
    
    if file:
        try:
            content = await file.read()
            filename = file.filename.lower()
            
            if filename.endswith(".pdf"):
                extracted_text = extract_text_from_pdf(io.BytesIO(content))
            else:
                raise HTTPException(status_code=400, detail="Only PDF files are supported")
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Error processing file: {str(e)}")
    
    full_text = extracted_text + " " + (text or "")
    
    # Extract department from resume if not provided by user
    if not department or department == "":
        department = extract_department(full_text)
    
    # Extract skills
    detected_skills = extract_skills(full_text)
    missing_technical_skills = extract_missing_skills(detected_skills)
    
    # Extract projects and internships
    projects, internships = extract_projects_and_internships(full_text)
    
    # Predict using Random Forest ML model - returns 3 values
    # If model not found, it will use fallback scoring
    try:
        score, level, probability = predict_readiness(detected_skills, projects, internships)
        ml_confidence = f"{probability * 100:.1f}%"
    except Exception as e:
        print(f"Prediction error: {e}")
        # Fallback calculation
        score = min(len(detected_skills) * 8 + projects * 6 + internships * 10, 100)
        if score >= 80:
            level = "HIGH"
        elif score >= 50:
            level = "MEDIUM"
        else:
            level = "LOW"
        probability = score / 100
        ml_confidence = "Model training pending"
    
    # Extract soft skills
    soft_skills = extract_soft_skills(full_text, detected_skills, score)
    
    # Recommend roles
    roles = recommend_roles(detected_skills)
    
    # Generate feedback
    feedback = generate_feedback(score, level, missing_technical_skills, roles, detected_skills, soft_skills)
    
    # Add ML confidence to feedback
    feedback['ml_confidence'] = ml_confidence
    
    response_data = {
        "readiness_score": score,
        "level": level,
        "detected_skills": detected_skills,
        "missing_skills": missing_technical_skills,
        "recommended_roles": roles,
        "department": department,
        "ml_confidence": ml_confidence,
        "personalized_feedback": feedback
    }
    
    if student_email:
        student_db.update_or_create_from_analysis(student_email, response_data)
    
    return response_data

@router.get("/test")
async def test():
    return {"message": "Readiness endpoint working with Random Forest ML model"}