from datetime import datetime
from typing import List, Dict, Optional
import json
from pathlib import Path
import hashlib

from app.database.mongodb import feedback_collection, votes_collection

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "data"
FEEDBACK_FILE = DATA_DIR / "feedback.json"
VOTES_FILE = DATA_DIR / "votes.json"

DATA_DIR.mkdir(exist_ok=True)

def init_feedback_files():
    if not FEEDBACK_FILE.exists():
        with open(FEEDBACK_FILE, 'w') as f:
            json.dump([], f)
    if not VOTES_FILE.exists():
        with open(VOTES_FILE, 'w') as f:
            json.dump({}, f)

init_feedback_files()

class FeedbackDatabase:
    def __init__(self):
        self.feedback = self._load_feedback()
        self.votes = self._load_votes()
    
    def _load_feedback(self):
        try:
            with open(FEEDBACK_FILE, 'r') as f:
                return json.load(f)
        except:
            return []
    
    def _save_feedback(self):
        # Save to JSON
        with open(FEEDBACK_FILE, 'w') as f:
            json.dump(self.feedback, f, indent=2)
        
        # Sync to MongoDB
        try:
            for item in self.feedback:
                feedback_collection.update_one(
                    {"id": item.get("id")},
                    {"$set": item},
                    upsert=True
                )
        except Exception as e:
            print(f"⚠️ MongoDB feedback sync failed: {e}")
    
    def _load_votes(self):
        try:
            with open(VOTES_FILE, 'r') as f:
                return json.load(f)
        except:
            return {}
    
    def _save_votes(self):
        # Save to JSON
        with open(VOTES_FILE, 'w') as f:
            json.dump(self.votes, f, indent=2)
        
        # Sync to MongoDB
        try:
            for vote_key, vote_type in self.votes.items():
                votes_collection.update_one(
                    {"vote_key": vote_key},
                    {"$set": {"vote_key": vote_key, "vote_type": vote_type}},
                    upsert=True
                )
        except Exception as e:
            print(f"⚠️ MongoDB votes sync failed: {e}")
    
    def _get_anonymous_id(self, student_email: str) -> str:
        return hashlib.sha256(student_email.encode()).hexdigest()[:16]
    
    def add_feedback(self, title: str, description: str, category: str, student_email: str) -> Dict:
        feedback_id = len(self.feedback) + 1
        new_feedback = {
            "id": feedback_id,
            "title": title,
            "description": description,
            "category": category,
            "status": "Pending",
            "upvotes": 0,
            "downvotes": 0,
            "net_votes": 0,
            "created_at": datetime.now().isoformat(),
            "updated_at": datetime.now().isoformat(),
            "submitted_by": self._get_anonymous_id(student_email)
        }
        self.feedback.append(new_feedback)
        self._save_feedback()
        return new_feedback
    
    def get_all_feedback(self, sort_by: str = "net_votes") -> List[Dict]:
        if sort_by == "votes":
            return sorted(self.feedback, key=lambda x: x.get("net_votes", 0), reverse=True)
        else:
            return sorted(self.feedback, key=lambda x: x.get("created_at", ""), reverse=True)
    
    def get_feedback_by_category(self, category: str) -> List[Dict]:
        if category == "all":
            return self.feedback
        return [f for f in self.feedback if f.get("category") == category]
    
    def vote_feedback(self, feedback_id: int, student_email: str, vote_type: str) -> Dict:
        student_hash = self._get_anonymous_id(student_email)
        vote_key = f"{feedback_id}_{student_hash}"
        
        if vote_key in self.votes:
            old_vote = self.votes[vote_key]
            if old_vote == vote_type:
                return {"success": False, "message": "Already voted", "vote_type": old_vote}
            
            for feedback in self.feedback:
                if feedback.get("id") == feedback_id:
                    if old_vote == "upvote":
                        feedback["upvotes"] = feedback.get("upvotes", 0) - 1
                    else:
                        feedback["downvotes"] = feedback.get("downvotes", 0) - 1
                    feedback["net_votes"] = feedback["upvotes"] - feedback["downvotes"]
                    break
            
            self.votes[vote_key] = vote_type
            for feedback in self.feedback:
                if feedback.get("id") == feedback_id:
                    if vote_type == "upvote":
                        feedback["upvotes"] = feedback.get("upvotes", 0) + 1
                    else:
                        feedback["downvotes"] = feedback.get("downvotes", 0) + 1
                    feedback["net_votes"] = feedback["upvotes"] - feedback["downvotes"]
                    self._save_feedback()
                    self._save_votes()
                    return {
                        "success": True, 
                        "upvotes": feedback["upvotes"], 
                        "downvotes": feedback["downvotes"], 
                        "net_votes": feedback["net_votes"],
                        "vote_type": vote_type,
                        "message": "Vote updated successfully"
                    }
        
        self.votes[vote_key] = vote_type
        for feedback in self.feedback:
            if feedback.get("id") == feedback_id:
                if vote_type == "upvote":
                    feedback["upvotes"] = feedback.get("upvotes", 0) + 1
                else:
                    feedback["downvotes"] = feedback.get("downvotes", 0) + 1
                feedback["net_votes"] = feedback["upvotes"] - feedback["downvotes"]
                self._save_feedback()
                self._save_votes()
                return {
                    "success": True, 
                    "upvotes": feedback["upvotes"], 
                    "downvotes": feedback["downvotes"], 
                    "net_votes": feedback["net_votes"],
                    "vote_type": vote_type,
                    "message": "Vote recorded successfully"
                }
        
        return {"success": False, "message": "Feedback not found"}
    
    def update_feedback_status(self, feedback_id: int, status: str) -> Optional[Dict]:
        for feedback in self.feedback:
            if feedback.get("id") == feedback_id:
                feedback["status"] = status
                feedback["updated_at"] = datetime.now().isoformat()
                self._save_feedback()
                return feedback
        return None
    
    def add_admin_response(self, feedback_id: int, response: str) -> Optional[Dict]:
        for feedback in self.feedback:
            if feedback.get("id") == feedback_id:
                feedback["admin_response"] = response
                feedback["updated_at"] = datetime.now().isoformat()
                self._save_feedback()
                return feedback
        return None
    
    def delete_feedback(self, feedback_id: int) -> bool:
        for i, feedback in enumerate(self.feedback):
            if feedback.get("id") == feedback_id:
                votes_to_remove = []
                for vote_key in self.votes:
                    if vote_key.startswith(f"{feedback_id}_"):
                        votes_to_remove.append(vote_key)
                for vote_key in votes_to_remove:
                    del self.votes[vote_key]
                
                self.feedback.pop(i)
                self._save_feedback()
                self._save_votes()
                
                # Delete from MongoDB
                try:
                    feedback_collection.delete_one({"id": feedback_id})
                    votes_collection.delete_many({"vote_key": {"$regex": f"^{feedback_id}_"}})
                except Exception as e:
                    print(f"⚠️ MongoDB delete failed: {e}")
                
                return True
        return False
    
    def get_stats(self) -> Dict:
        total = len(self.feedback)
        pending = sum(1 for f in self.feedback if f.get("status") == "Pending")
        in_progress = sum(1 for f in self.feedback if f.get("status") == "In Progress")
        resolved = sum(1 for f in self.feedback if f.get("status") == "Resolved")
        
        categories = {}
        for f in self.feedback:
            cat = f.get("category", "Other")
            categories[cat] = categories.get(cat, 0) + 1
        
        return {
            "total": total,
            "pending": pending,
            "in_progress": in_progress,
            "resolved": resolved,
            "categories": categories
        }

feedback_db = FeedbackDatabase()