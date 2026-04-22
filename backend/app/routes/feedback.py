from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from app.models.feedback import feedback_db

router = APIRouter(prefix="/feedback", tags=["Feedback"])

class FeedbackCreate(BaseModel):
    title: str
    description: str
    category: str = "Other"

class FeedbackStatusUpdate(BaseModel):
    status: str

class AdminResponse(BaseModel):
    response: str

class VoteRequest(BaseModel):
    vote_type: str  # "upvote" or "downvote"
    student_email: str  # Add student email to track votes per student

@router.post("/submit")
async def submit_feedback(request: Request, feedback: FeedbackCreate, student_email: str = None):
    """Submit new feedback with student email for tracking"""
    if not student_email:
        raise HTTPException(status_code=400, detail="Student email is required")
    
    new_feedback = feedback_db.add_feedback(
        title=feedback.title,
        description=feedback.description,
        category=feedback.category,
        student_email=student_email
    )
    return {"success": True, "feedback": new_feedback}

@router.post("/vote/{feedback_id}")
async def vote_feedback(feedback_id: int, vote: VoteRequest):
    """Vote for a feedback using student email for unique tracking"""
    if not vote.student_email:
        raise HTTPException(status_code=400, detail="Student email is required")
    
    result = feedback_db.vote_feedback(feedback_id, vote.student_email, vote.vote_type)
    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["message"])
    return result

@router.get("/all")
async def get_all_feedback(sort_by: str = "votes", category: Optional[str] = None):
    if category and category != "all":
        feedback_list = feedback_db.get_feedback_by_category(category)
    else:
        feedback_list = feedback_db.get_all_feedback(sort_by)
    return {"feedback": feedback_list, "stats": feedback_db.get_stats()}

@router.put("/status/{feedback_id}")
async def update_status(feedback_id: int, update: FeedbackStatusUpdate):
    updated = feedback_db.update_feedback_status(feedback_id, update.status)
    if not updated:
        raise HTTPException(status_code=404, detail="Feedback not found")
    return {"success": True, "feedback": updated}

@router.post("/respond/{feedback_id}")
async def add_response(feedback_id: int, response: AdminResponse):
    updated = feedback_db.add_admin_response(feedback_id, response.response)
    if not updated:
        raise HTTPException(status_code=404, detail="Feedback not found")
    return {"success": True, "feedback": updated}

@router.get("/stats")
async def get_stats():
    return feedback_db.get_stats()

@router.delete("/{feedback_id}")
async def delete_feedback(feedback_id: int):
    """Delete feedback by ID (Admin only)"""
    deleted = feedback_db.delete_feedback(feedback_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Feedback not found")
    return {"success": True, "message": "Feedback deleted successfully"}