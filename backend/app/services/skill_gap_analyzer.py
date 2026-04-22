"""
Skill Gap Analysis Service
Analyzes detected skills and identifies missing skills needed for target roles
"""

import re
from typing import List, Dict, Any, Tuple

class SkillGapAnalyzer:
    def __init__(self):
        # Define skill categories and their importance
        self.skill_categories = {
            "programming_languages": {
                "python": {"weight": 5, "roles": ["Backend", "Data Science", "ML"]},
                "java": {"weight": 5, "roles": ["Backend", "Android"]},
                "javascript": {"weight": 5, "roles": ["Frontend", "Full Stack"]},
                "typescript": {"weight": 4, "roles": ["Frontend", "Full Stack"]},
                "c++": {"weight": 4, "roles": ["Backend", "Systems"]},
                "c#": {"weight": 3, "roles": ["Backend", "Game Dev"]},
                "ruby": {"weight": 3, "roles": ["Backend"]},
                "php": {"weight": 3, "roles": ["Backend"]},
                "swift": {"weight": 3, "roles": ["iOS"]},
                "kotlin": {"weight": 3, "roles": ["Android"]},
                "go": {"weight": 4, "roles": ["Backend"]},
                "rust": {"weight": 3, "roles": ["Systems"]}
            },
            "frameworks": {
                "react": {"weight": 5, "roles": ["Frontend", "Full Stack"]},
                "angular": {"weight": 4, "roles": ["Frontend"]},
                "vue": {"weight": 4, "roles": ["Frontend"]},
                "django": {"weight": 4, "roles": ["Backend"]},
                "flask": {"weight": 3, "roles": ["Backend"]},
                "spring": {"weight": 4, "roles": ["Backend"]},
                "node.js": {"weight": 5, "roles": ["Backend", "Full Stack"]},
                "express": {"weight": 4, "roles": ["Backend"]},
                "fastapi": {"weight": 3, "roles": ["Backend"]},
                "tensorflow": {"weight": 4, "roles": ["ML", "Data Science"]},
                "pytorch": {"weight": 4, "roles": ["ML", "Data Science"]},
                "scikit-learn": {"weight": 3, "roles": ["ML", "Data Science"]}
            },
            "databases": {
                "sql": {"weight": 5, "roles": ["All"]},
                "mysql": {"weight": 4, "roles": ["Backend"]},
                "postgresql": {"weight": 4, "roles": ["Backend"]},
                "mongodb": {"weight": 4, "roles": ["Backend", "Full Stack"]},
                "redis": {"weight": 3, "roles": ["Backend"]},
                "elasticsearch": {"weight": 3, "roles": ["Backend"]},
                "cassandra": {"weight": 2, "roles": ["Backend"]}
            },
            "cloud_devops": {
                "aws": {"weight": 5, "roles": ["DevOps", "Backend"]},
                "azure": {"weight": 4, "roles": ["DevOps", "Backend"]},
                "gcp": {"weight": 4, "roles": ["DevOps", "Backend"]},
                "docker": {"weight": 5, "roles": ["DevOps", "Backend"]},
                "kubernetes": {"weight": 4, "roles": ["DevOps"]},
                "jenkins": {"weight": 3, "roles": ["DevOps"]},
                "terraform": {"weight": 3, "roles": ["DevOps"]}
            },
            "data_science": {
                "pandas": {"weight": 4, "roles": ["Data Science"]},
                "numpy": {"weight": 4, "roles": ["Data Science"]},
                "matplotlib": {"weight": 3, "roles": ["Data Science"]},
                "seaborn": {"weight": 3, "roles": ["Data Science"]},
                "tableau": {"weight": 3, "roles": ["Data Science"]},
                "powerbi": {"weight": 3, "roles": ["Data Science"]}
            },
            "core_concepts": {
                "data structures": {"weight": 5, "roles": ["All"]},
                "algorithms": {"weight": 5, "roles": ["All"]},
                "system design": {"weight": 5, "roles": ["Senior Roles"]},
                "oop": {"weight": 4, "roles": ["All"]},
                "rest api": {"weight": 4, "roles": ["Backend"]},
                "microservices": {"weight": 4, "roles": ["Backend"]},
                "design patterns": {"weight": 3, "roles": ["All"]}
            },
            "soft_skills": {
                "communication": {"weight": 4, "roles": ["All"]},
                "teamwork": {"weight": 4, "roles": ["All"]},
                "leadership": {"weight": 3, "roles": ["Senior Roles"]},
                "problem solving": {"weight": 5, "roles": ["All"]},
                "time management": {"weight": 3, "roles": ["All"]}
            }
        }

        # Role-specific skill requirements
        self.role_requirements = {
            "Frontend Developer": {
                "essential": ["javascript", "html", "css", "react", "git"],
                "recommended": ["typescript", "next.js", "webpack", "jest"]
            },
            "Backend Developer": {
                "essential": ["python", "java", "sql", "rest api", "git"],
                "recommended": ["docker", "aws", "mongodb", "system design"]
            },
            "Full Stack Developer": {
                "essential": ["javascript", "python", "react", "sql", "git"],
                "recommended": ["node.js", "mongodb", "docker", "aws"]
            },
            "Data Scientist": {
                "essential": ["python", "sql", "pandas", "machine learning"],
                "recommended": ["tensorflow", "pytorch", "scikit-learn", "tableau"]
            },
            "Machine Learning Engineer": {
                "essential": ["python", "machine learning", "tensorflow", "sql"],
                "recommended": ["pytorch", "docker", "aws", "kubernetes"]
            },
            "DevOps Engineer": {
                "essential": ["linux", "docker", "kubernetes", "aws", "git"],
                "recommended": ["jenkins", "terraform", "python", "monitoring"]
            },
            "Data Engineer": {
                "essential": ["python", "sql", "etl", "spark", "aws"],
                "recommended": ["kafka", "airflow", "hadoop", "mongodb"]
            },
            "Android Developer": {
                "essential": ["kotlin", "java", "android sdk", "xml", "git"],
                "recommended": ["jetpack", "room", "retrofit", "firebase"]
            },
            "iOS Developer": {
                "essential": ["swift", "ios sdk", "xcode", "git"],
                "recommended": ["swiftui", "coredata", "alamofire", "firebase"]
            }
        }

        # Learning resources mapping
        self.learning_resources = {
            "python": {"platform": "Python.org", "course": "Automate the Boring Stuff"},
            "javascript": {"platform": "MDN Web Docs", "course": "JavaScript.info"},
            "react": {"platform": "React.dev", "course": "Epic React"},
            "sql": {"platform": "Mode Analytics", "course": "SQL Tutorial"},
            "docker": {"platform": "Docker.com", "course": "Docker Mastery"},
            "aws": {"platform": "AWS Training", "course": "Solutions Architect"},
            "system design": {"platform": "Grokking", "course": "System Design Interview"},
            "data structures": {"platform": "LeetCode", "course": "DSA Course"},
            "algorithms": {"platform": "LeetCode", "course": "Algorithm Specialization"},
            "machine learning": {"platform": "Coursera", "course": "ML by Andrew Ng"}
        }

    def analyze_skill_gaps(self, detected_skills: List[str], target_roles: List[str] = None) -> Dict[str, Any]:
        """
        Main function to analyze skill gaps
        
        Args:
            detected_skills: List of skills detected from resume
            target_roles: Optional list of target roles
            
        Returns:
            Dictionary with gap analysis results
        """
        
        # Normalize skills to lowercase for matching
        detected_lower = [skill.lower() for skill in detected_skills]
        
        # If no target roles specified, recommend based on detected skills
        if not target_roles:
            target_roles = self._recommend_roles(detected_lower)
        
        # Calculate skill coverage by category
        category_coverage = self._calculate_category_coverage(detected_lower)
        
        # Identify missing skills
        missing_skills = self._identify_missing_skills(detected_lower, target_roles)
        
        # Prioritize missing skills
        prioritized_gaps = self._prioritize_skills(missing_skills, target_roles)
        
        # Generate learning path
        learning_path = self._generate_learning_path(prioritized_gaps)
        
        # Calculate skill gap score
        gap_score = self._calculate_gap_score(detected_lower, target_roles)
        
        return {
            "gap_analysis": {
                "overall_gap_score": gap_score,
                "category_coverage": category_coverage,
                "missing_skills": prioritized_gaps[:10],  # Top 10 missing skills
                "critical_gaps": [s for s in prioritized_gaps if s["priority"] == "Critical"][:5],
                "recommended_gaps": [s for s in prioritized_gaps if s["priority"] == "Recommended"][:5]
            },
            "role_based_analysis": {
                target_role: self._analyze_role_gaps(detected_lower, target_role)
                for target_role in target_roles[:3]  # Top 3 roles
            },
            "learning_recommendations": {
                "quick_wins": self._get_quick_wins(detected_lower),
                "learning_path": learning_path,
                "resources": self._get_learning_resources(prioritized_gaps[:5])
            }
        }

    def _recommend_roles(self, detected_skills: List[str]) -> List[str]:
        """Recommend suitable roles based on detected skills"""
        role_scores = {}
        
        for role, requirements in self.role_requirements.items():
            score = 0
            essential_match = 0
            recommended_match = 0
            
            # Check essential skills
            for skill in requirements["essential"]:
                if any(skill in det_skill for det_skill in detected_skills):
                    score += 3
                    essential_match += 1
            
            # Check recommended skills
            for skill in requirements["recommended"]:
                if any(skill in det_skill for det_skill in detected_skills):
                    score += 1
                    recommended_match += 1
            
            # Normalize score
            if essential_match > 0:
                role_scores[role] = (score / (len(requirements["essential"]) * 3 + len(requirements["recommended"]))) * 100
        
        # Sort roles by score
        sorted_roles = sorted(role_scores.items(), key=lambda x: x[1], reverse=True)
        return [role for role, score in sorted_roles[:5]]

    def _calculate_category_coverage(self, detected_skills: List[str]) -> Dict[str, float]:
        """Calculate skill coverage by category"""
        coverage = {}
        
        for category, skills in self.skill_categories.items():
            total_skills = len(skills)
            matched_skills = 0
            
            for skill in skills:
                if any(skill_name in det_skill for det_skill in detected_skills for skill_name in [skill]):
                    matched_skills += 1
            
            coverage[category] = round((matched_skills / total_skills) * 100, 1) if total_skills > 0 else 0
        
        return coverage

    def _identify_missing_skills(self, detected_skills: List[str], target_roles: List[str]) -> List[Dict]:
        """Identify missing skills for target roles"""
        missing_skills = []
        
        for role in target_roles:
            if role in self.role_requirements:
                requirements = self.role_requirements[role]
                
                # Check essential skills
                for skill in requirements["essential"]:
                    if not any(skill in det_skill for det_skill in detected_skills):
                        missing_skills.append({
                            "skill": skill,
                            "role": role,
                            "importance": "Essential",
                            "category": self._categorize_skill(skill)
                        })
                
                # Check recommended skills
                for skill in requirements["recommended"]:
                    if not any(skill in det_skill for det_skill in detected_skills):
                        missing_skills.append({
                            "skill": skill,
                            "role": role,
                            "importance": "Recommended",
                            "category": self._categorize_skill(skill)
                        })
        
        return missing_skills

    def _categorize_skill(self, skill: str) -> str:
        """Categorize a skill"""
        for category, skills in self.skill_categories.items():
            if skill in skills:
                return category
        return "other"

    def _prioritize_skills(self, missing_skills: List[Dict], target_roles: List[str]) -> List[Dict]:
        """Prioritize missing skills based on importance and role"""
        # Remove duplicates while keeping highest priority
        unique_skills = {}
        
        for skill_info in missing_skills:
            skill_name = skill_info["skill"]
            if skill_name not in unique_skills:
                unique_skills[skill_name] = skill_info
            else:
                # If we already have this skill, keep the higher importance
                if skill_info["importance"] == "Essential" and unique_skills[skill_name]["importance"] == "Recommended":
                    unique_skills[skill_name] = skill_info
        
        # Add priority level
        prioritized = []
        for skill_info in unique_skills.values():
            priority = self._calculate_priority(skill_info, target_roles)
            skill_info["priority"] = priority
            prioritized.append(skill_info)
        
        # Sort by priority
        priority_order = {"Critical": 3, "High": 2, "Medium": 1, "Low": 0}
        prioritized.sort(key=lambda x: priority_order[x["priority"]], reverse=True)
        
        return prioritized

    def _calculate_priority(self, skill_info: Dict, target_roles: List[str]) -> str:
        """Calculate priority level for a skill"""
        if skill_info["importance"] == "Essential":
            return "Critical"
        
        # Check if skill is in high-demand categories
        high_demand = ["programming_languages", "core_concepts", "cloud_devops"]
        if skill_info.get("category") in high_demand:
            return "High"
        
        # Check if skill is relevant to multiple target roles
        relevant_roles = 0
        for role in target_roles:
            if role in self.role_requirements:
                all_requirements = (self.role_requirements[role]["essential"] + 
                                   self.role_requirements[role]["recommended"])
                if skill_info["skill"] in all_requirements:
                    relevant_roles += 1
        
        if relevant_roles > 1:
            return "High"
        elif relevant_roles == 1:
            return "Medium"
        else:
            return "Low"

    def _analyze_role_gaps(self, detected_skills: List[str], role: str) -> Dict[str, Any]:
        """Analyze gaps for a specific role"""
        if role not in self.role_requirements:
            return {}
        
        requirements = self.role_requirements[role]
        
        essential_present = []
        essential_missing = []
        recommended_present = []
        recommended_missing = []
        
        for skill in requirements["essential"]:
            if any(skill in det_skill for det_skill in detected_skills):
                essential_present.append(skill)
            else:
                essential_missing.append(skill)
        
        for skill in requirements["recommended"]:
            if any(skill in det_skill for det_skill in detected_skills):
                recommended_present.append(skill)
            else:
                recommended_missing.append(skill)
        
        readiness = len(essential_present) / len(requirements["essential"]) * 100 if requirements["essential"] else 0
        
        return {
            "readiness": round(readiness, 1),
            "essential_present": essential_present,
            "essential_missing": essential_missing,
            "recommended_present": recommended_present,
            "recommended_missing": recommended_missing,
            "match_level": "High" if readiness >= 80 else "Medium" if readiness >= 50 else "Low"
        }

    def _calculate_gap_score(self, detected_skills: List[str], target_roles: List[str]) -> float:
        """Calculate overall skill gap score"""
        if not target_roles:
            return 50.0
        
        total_score = 0
        role_count = 0
        
        for role in target_roles[:3]:  # Consider top 3 roles
            if role in self.role_requirements:
                role_gaps = self._analyze_role_gaps(detected_skills, role)
                total_score += role_gaps.get("readiness", 0)
                role_count += 1
        
        return round(total_score / role_count if role_count > 0 else 50, 1)

    def _get_quick_wins(self, detected_skills: List[str]) -> List[str]:
        """Identify quick win skills to learn"""
        quick_wins = []
        
        # Skills that are easy to learn and high impact
        easy_high_impact = ["git", "docker", "sql", "rest api", "python"]
        
        for skill in easy_high_impact:
            if not any(skill in det_skill for det_skill in detected_skills):
                quick_wins.append(f"Learn {skill} - high demand, beginner friendly")
        
        return quick_wins[:3]  # Top 3 quick wins

    def _generate_learning_path(self, prioritized_gaps: List[Dict]) -> List[str]:
        """Generate a structured learning path"""
        path = []
        
        for i, gap in enumerate(prioritized_gaps[:5]):  # Top 5 gaps
            skill = gap["skill"]
            if i == 0:
                path.append(f"1. Start with {skill} - {gap['priority']} priority")
            elif i == 1:
                path.append(f"2. Next, learn {skill}")
            elif i == 2:
                path.append(f"3. Then focus on {skill}")
            else:
                path.append(f"   • Build {skill} skills")
        
        return path

    def _get_learning_resources(self, prioritized_gaps: List[Dict]) -> List[Dict]:
        """Get learning resources for top priority gaps"""
        resources = []
        
        for gap in prioritized_gaps:
            skill = gap["skill"]
            if skill in self.learning_resources:
                resources.append({
                    "skill": skill,
                    "platform": self.learning_resources[skill]["platform"],
                    "course": self.learning_resources[skill]["course"]
                })
            else:
                resources.append({
                    "skill": skill,
                    "platform": "Search online",
                    "course": f"Learn {skill} fundamentals"
                })
        
        return resources[:5]  # Top 5 resources

    def generate_skill_gap_summary(self, detected_skills: List[str], target_roles: List[str] = None) -> Dict[str, Any]:
        """
        Generate a comprehensive skill gap summary (public method to be called from routes)
        """
        analysis = self.analyze_skill_gaps(detected_skills, target_roles)
        
        # Extract missing skills for easy access
        missing_skills_list = [gap["skill"] for gap in analysis["gap_analysis"]["missing_skills"]]
        
        return {
            "missing_skills": missing_skills_list,
            "gap_score": analysis["gap_analysis"]["overall_gap_score"],
            "category_coverage": analysis["gap_analysis"]["category_coverage"],
            "critical_gaps": [gap["skill"] for gap in analysis["gap_analysis"]["critical_gaps"]],
            "recommended_gaps": [gap["skill"] for gap in analysis["gap_analysis"]["recommended_gaps"]],
            "quick_wins": analysis["learning_recommendations"]["quick_wins"],
            "learning_path": analysis["learning_recommendations"]["learning_path"],
            "resources": analysis["learning_recommendations"]["resources"],
            "role_readiness": {
                role: data["readiness"] 
                for role, data in analysis["role_based_analysis"].items()
            }
        }

# Create a singleton instance
skill_gap_analyzer = SkillGapAnalyzer()