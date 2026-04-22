import joblib
import numpy as np
import os
from pathlib import Path

# Get paths
BASE_DIR = Path(__file__).resolve().parent.parent.parent

# Model paths
MODEL_PATHS = [
    BASE_DIR / "model" / "readiness_model.pkl",
    BASE_DIR / "ml" / "model" / "readiness_model.pkl",
]

MODEL_PATH = None
for path in MODEL_PATHS:
    if path.exists():
        MODEL_PATH = path
        print(f"✅ Found model at: {MODEL_PATH}")
        break

class MLPredictor:
    def __init__(self):
        self.model = None
        self.load_model()
    
    def load_model(self):
        try:
            if MODEL_PATH and MODEL_PATH.exists():
                self.model = joblib.load(MODEL_PATH)
                print(f"✅ Random Forest model loaded successfully")
                return True
            else:
                print(f"⚠️ Model not found, using enhanced fallback scoring")
                return False
        except Exception as e:
            print(f"❌ Error loading model: {e}")
            return False
    
    def calculate_skill_score(self, detected_skills):
        """Calculate comprehensive skill score based on quality and quantity"""
        
        skill_count = len(detected_skills)
        
        # Skill category weights
        skill_categories = {
            "programming_languages": ["Python", "Java", "JavaScript", "C++", "TypeScript", "Go", "Rust", "Swift", "Kotlin", "MATLAB"],
            "frameworks_libraries": ["PyTorch", "TensorFlow", "React", "Angular", "Django", "Spring", "Node.js", "ROS", "OpenCV"],
            "robotics_ml": ["Robot Learning", "Computer Vision", "Machine Learning", "Deep Learning", "ROS", "SLAM", "Motion Planning"],
            "cloud_devops": ["AWS", "Docker", "Kubernetes", "Git", "Linux", "Jenkins", "Terraform"],
            "databases": ["SQL", "MongoDB", "PostgreSQL", "Redis"],
            "core_concepts": ["Data Structures", "Algorithms", "System Design", "OOP", "REST API"]
        }
        
        # Calculate category scores
        category_scores = {}
        for category, skills in skill_categories.items():
            matched = sum(1 for s in detected_skills if s in skills)
            category_scores[category] = matched
        
        # Base skill score (0-30)
        base_score = min(skill_count * 3, 30)
        
        # Diversity bonus (0-15)
        categories_with_skills = sum(1 for count in category_scores.values() if count > 0)
        diversity_bonus = min(categories_with_skills * 3, 15)
        
        # High-value skill bonus (0-20)
        high_value_skills = ["PyTorch", "TensorFlow", "Machine Learning", "Deep Learning", 
                            "Computer Vision", "ROS", "Robotics", "System Design", "AWS"]
        high_value_count = sum(1 for s in detected_skills if s in high_value_skills)
        high_value_bonus = min(high_value_count * 4, 20)
        
        # Depth bonus (multiple skills in same category) (0-10)
        depth_bonus = 0
        for count in category_scores.values():
            if count >= 3:
                depth_bonus += 5
            elif count >= 2:
                depth_bonus += 2
        depth_bonus = min(depth_bonus, 10)
        
        skill_score = base_score + diversity_bonus + high_value_bonus + depth_bonus
        return min(skill_score, 75)
    
    def calculate_experience_score(self, projects, internships):
        """Calculate experience score based on projects and internships"""
        
        # Projects score (0-15)
        if projects >= 5:
            project_score = 15
        elif projects >= 4:
            project_score = 13
        elif projects >= 3:
            project_score = 10
        elif projects >= 2:
            project_score = 7
        elif projects >= 1:
            project_score = 4
        else:
            project_score = 0
        
        # Internships score (0-15)
        if internships >= 3:
            internship_score = 15
        elif internships >= 2:
            internship_score = 12
        elif internships >= 1:
            internship_score = 8
        else:
            internship_score = 0
        
        # Experience bonus (0-5)
        total_exp = projects + internships
        if total_exp >= 6:
            exp_bonus = 5
        elif total_exp >= 4:
            exp_bonus = 3
        elif total_exp >= 2:
            exp_bonus = 2
        else:
            exp_bonus = 0
        
        experience_score = project_score + internship_score + exp_bonus
        return min(experience_score, 30)
    
    def calculate_academic_score(self, detected_skills):
        """Calculate academic score based on skill sophistication"""
        
        # Advanced academic indicators
        advanced_topics = ["Machine Learning", "Deep Learning", "Computer Vision", "Robotics", 
                          "Reinforcement Learning", "NLP", "System Design", "Algorithms"]
        advanced_count = sum(1 for s in detected_skills if s in advanced_topics)
        
        # Research indicators
        research_topics = ["Research", "Publication", "Thesis", "Conference", "Journal"]
        research_count = sum(1 for s in detected_skills if s in research_topics)
        
        academic_score = min(advanced_count * 3 + research_count * 5, 20)
        return academic_score
    
    def calculate_soft_skill_score(self, detected_skills):
        """Calculate soft skills score"""
        
        soft_skills = ["Communication", "Leadership", "Team Collaboration", "Problem Solving", 
                      "Research", "Time Management", "Innovation"]
        soft_count = sum(1 for s in detected_skills if s in soft_skills)
        
        soft_skill_score = min(soft_count * 3, 15)
        return soft_skill_score
    
    def calculate_readiness_score(self, detected_skills, projects, internships):
        """Calculate overall placement readiness score (0-100)"""
        
        # Calculate individual components
        skill_score = self.calculate_skill_score(detected_skills)
        experience_score = self.calculate_experience_score(projects, internships)
        academic_score = self.calculate_academic_score(detected_skills)
        soft_skill_score = self.calculate_soft_skill_score(detected_skills)
        
        # Weight distribution
        weights = {
            "skill": 0.45,
            "experience": 0.25,
            "academic": 0.15,
            "soft_skill": 0.15
        }
        
        # Calculate weighted score
        raw_score = (
            skill_score * weights["skill"] +
            experience_score * weights["experience"] +
            academic_score * weights["academic"] +
            soft_skill_score * weights["soft_skill"]
        ) * 100 / 75  # Normalize to 100
        
        # Apply minimum score based on skill count
        skill_count = len(detected_skills)
        if skill_count >= 10:
            raw_score = max(raw_score, 80)
        elif skill_count >= 7:
            raw_score = max(raw_score, 65)
        elif skill_count >= 4:
            raw_score = max(raw_score, 45)
        elif skill_count >= 2:
            raw_score = max(raw_score, 30)
        
        # Cap at 100
        final_score = min(int(raw_score), 100)
        
        return final_score
    
    def get_readiness_level(self, score):
        """Get readiness level based on score"""
        if score >= 80:
            return "HIGH"
        elif score >= 50:
            return "MEDIUM"
        else:
            return "LOW"
    
    def predict_readiness(self, detected_skills, projects=1, internships=0):
        """Predict placement readiness - returns (score, level, probability)"""
        
        # Calculate comprehensive score
        score = self.calculate_readiness_score(detected_skills, projects, internships)
        level = self.get_readiness_level(score)
        probability = score / 100
        
        # Print debug info
        print(f"\n📊 Readiness Calculation Debug:")
        print(f"   Skills detected: {len(detected_skills)}")
        print(f"   Top skills: {detected_skills[:8] if detected_skills else 'None'}")
        print(f"   Projects: {projects}, Internships: {internships}")
        print(f"   Final Score: {score}% ({level})")
        
        return score, level, probability


# Create singleton instance
ml_predictor = MLPredictor()

def predict_readiness(detected_skills, projects=1, internships=0):
    """Wrapper function - returns 3 values: (score, level, probability)"""
    return ml_predictor.predict_readiness(detected_skills, projects, internships)