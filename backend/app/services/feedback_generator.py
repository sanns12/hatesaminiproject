from typing import List, Dict, Any

def generate_feedback(score: int, level: str, missing_skills: List[str], roles: List[str], detected_skills: List[str], soft_skills: List[str]) -> Dict[str, Any]:
    """Generate personalized feedback based on analysis"""
    
    # Guidance based on level
    if level == "LOW":
        guidance = "You're in the early stages of placement preparation. Focus on building strong fundamentals in core programming languages, data structures, and algorithms. Start with Python or Java, then learn basic web development concepts. Don't forget to work on your communication and teamwork skills."
        timeline = "Recommended timeline: 4-6 months of dedicated preparation"
        learning_path = "Fundamentals → Data Structures → Basic Projects → Advanced DSA → System Design Basics → Soft Skills Development"
    elif level == "MEDIUM":
        guidance = "You have a solid foundation! Now focus on deepening your technical skills, building real-world projects, and preparing for technical interviews. Practice LeetCode problems daily and work on one substantial project. Also work on leadership and problem-solving skills to stand out."
        timeline = "Recommended timeline: 2-3 months for advanced preparation"
        learning_path = "Advanced DSA → System Design → Real-world Projects → Mock Interviews → Leadership Skills → Company-specific Prep"
    else:
        guidance = "Excellent progress! You're placement ready. Focus on system design, mock interviews, and company-specific preparation. Start applying to your target companies and practice behavioral interviews. Your strong technical skills combined with good soft skills make you a great candidate."
        timeline = "Ready for immediate applications with 1-2 months of focused preparation"
        learning_path = "System Design Deep Dive → Advanced Mock Interviews → Company-specific Prep → Resume Optimization → Mentoring Others"
    
    # Skill plan based on missing skills
    if missing_skills:
        skill_plan = f"Priority technical skills to learn next: {', '.join(missing_skills[:5])}. These are high-demand skills in the current job market."
    else:
        skill_plan = "You have strong core technical skills! Focus on advanced topics like System Design and building complex projects to stand out."
    
    # Role advice
    if roles:
        role_advice = f"Based on your technical skills, you're a great fit for: {', '.join(roles[:3])}. Focus on building projects relevant to these roles and prepare for role-specific interviews."
    else:
        role_advice = "Explore foundational roles like Software Engineer or Backend Developer to build experience."
    
    # Quick wins
    quick_wins = []
    if "git" not in [s.lower() for s in detected_skills]:
        quick_wins.append("Learn Git & GitHub - essential for version control and collaboration")
    if "docker" not in [s.lower() for s in detected_skills]:
        quick_wins.append("Learn Docker basics - containerization is a key industry skill")
    if len(detected_skills) < 3:
        quick_wins.append("Complete a full-stack project to showcase your skills")
    if not any(s in detected_skills for s in ["Data Structures", "Algorithms"]):
        quick_wins.append("Master Data Structures & Algorithms - crucial for technical interviews")
    if "Communication" in soft_skills:
        quick_wins.append("Practice explaining technical concepts - join a public speaking group")
    
    # Next milestone
    if score < 30:
        next_milestone = "Complete fundamental programming concepts and build your first project"
    elif score < 50:
        next_milestone = "Build 2-3 projects and start practicing LeetCode problems"
    elif score < 70:
        next_milestone = "Complete 50+ LeetCode problems and work on a significant project"
    elif score < 85:
        next_milestone = "Clear 5 mock interviews and optimize your resume"
    else:
        next_milestone = "Start applying to your target companies and prepare for behavioral interviews"
    
    # Learning resources based on missing skills
    learning_resources = []
    for skill in missing_skills[:3]:
        resources = {
            "Python": {"platform": "Python.org", "course": "Automate the Boring Stuff"},
            "JavaScript": {"platform": "MDN Web Docs", "course": "JavaScript.info"},
            "React": {"platform": "React.dev", "course": "React Official Tutorial"},
            "SQL": {"platform": "Mode Analytics", "course": "SQL Tutorial"},
            "AWS": {"platform": "AWS Training", "course": "Cloud Practitioner"},
            "Docker": {"platform": "Docker.com", "course": "Docker Mastery"},
            "Git": {"platform": "GitHub Skills", "course": "Git & GitHub Tutorial"},
            "Data Structures": {"platform": "LeetCode", "course": "DSA Course"},
            "System Design": {"platform": "Grokking", "course": "System Design Interview"},
            "Node.js": {"platform": "Node.js.dev", "course": "Node.js Official Guide"},
            "MongoDB": {"platform": "MongoDB University", "course": "MongoDB Basics"}
        }
        if skill in resources:
            learning_resources.append({
                "skill": skill,
                "platform": resources[skill]["platform"],
                "course": resources[skill]["course"]
            })
    
    # Soft skills resources
    soft_skills_resources = []
    for skill in soft_skills[:2]:
        resources = {
            "Communication": {"platform": "Toastmasters", "course": "Public Speaking Workshop"},
            "Leadership": {"platform": "Coursera", "course": "Leadership Skills"},
            "Team Collaboration": {"platform": "LinkedIn Learning", "course": "Teamwork Fundamentals"},
            "Problem Solving": {"platform": "Brilliant.org", "course": "Problem Solving Course"},
            "Time Management": {"platform": "Todoist Blog", "course": "Time Management Techniques"},
            "Strategic Thinking": {"platform": "Harvard Business Review", "course": "Strategic Thinking"},
            "Mentoring": {"platform": "Mentoring.org", "course": "Mentorship Guide"},
            "Adaptability": {"platform": "Adaptability Academy", "course": "Adaptability Skills"},
            "Critical Thinking": {"platform": "Critical Thinking Academy", "course": "Critical Thinking Course"},
            "Creativity": {"platform": "Creative Live", "course": "Creativity Workshop"}
        }
        if skill in resources:
            soft_skills_resources.append({
                "skill": skill,
                "platform": resources[skill]["platform"],
                "course": resources[skill]["course"]
            })
    
    return {
        "score_feedback": f"Your current readiness score is {score}/100. {_get_score_interpretation(score)}",
        "guidance": guidance,
        "skill_plan": skill_plan,
        "role_advice": role_advice,
        "company_advice": "Research target companies and their technical requirements. Tailor your preparation accordingly.",
        "timeline": timeline,
        "learning_path": learning_path,
        "next_milestone": next_milestone,
        "quick_wins": quick_wins[:4],
        "learning_resources": learning_resources,
        "soft_skills_resources": soft_skills_resources,
        "recommended_soft_skills": soft_skills,
        "progress_metrics": {
            "current_score": score,
            "skill_count": len(detected_skills),
            "technical_gaps": len(missing_skills),
            "soft_skills_count": len(soft_skills),
            "skill_gap_severity": "High" if len(missing_skills) > 4 else "Medium" if len(missing_skills) > 2 else "Low",
            "estimated_study_hours": len(missing_skills) * 12 + len(soft_skills) * 5
        }
    }

def _get_score_interpretation(score: int) -> str:
    if score >= 80:
        return "Excellent! You're well-prepared for placements."
    elif score >= 60:
        return "Good progress! Keep building your skills."
    elif score >= 40:
        return "Making steady progress. Focus on key areas."
    else:
        return "Just starting out. Build strong foundations first."