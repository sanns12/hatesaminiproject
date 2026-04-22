from typing import List

# Role requirements mapping
ROLE_REQUIREMENTS = {
    "Frontend Developer": {
        "essential": ["JavaScript", "React", "HTML", "CSS"],
        "recommended": ["TypeScript", "Next.js", "Tailwind", "Vue", "Angular"]
    },
    "Backend Developer": {
        "essential": ["Python", "Java", "SQL", "REST API", "Git"],
        "recommended": ["Node.js", "Django", "Spring Boot", "MongoDB", "Docker"]
    },
    "Full Stack Developer": {
        "essential": ["JavaScript", "React", "Python", "SQL", "Git"],
        "recommended": ["Node.js", "MongoDB", "Express", "Docker", "TypeScript"]
    },
    "Data Scientist": {
        "essential": ["Python", "SQL", "Machine Learning", "Statistics", "Data Analysis"],
        "recommended": ["TensorFlow", "PyTorch", "Pandas", "NumPy", "Tableau"]
    },
    "Machine Learning Engineer": {
        "essential": ["Python", "Machine Learning", "TensorFlow", "SQL", "Git"],
        "recommended": ["PyTorch", "Docker", "AWS", "Data Structures", "Kubernetes"]
    },
    "DevOps Engineer": {
        "essential": ["Linux", "Docker", "AWS", "Git", "CI/CD"],
        "recommended": ["Kubernetes", "Jenkins", "Terraform", "Python", "Ansible"]
    },
    "Data Engineer": {
        "essential": ["Python", "SQL", "ETL", "Data Warehousing", "Git"],
        "recommended": ["Spark", "Airflow", "AWS", "MongoDB", "Kafka"]
    },
    "Software Engineer": {
        "essential": ["Data Structures", "Algorithms", "Python", "Java", "Git"],
        "recommended": ["System Design", "OOP", "SQL", "Docker", "REST API"]
    },
    "Cloud Engineer": {
        "essential": ["AWS", "Linux", "Docker", "Git", "Networking"],
        "recommended": ["Kubernetes", "Terraform", "Python", "Azure", "CI/CD"]
    },
    "Mobile Developer": {
        "essential": ["Swift", "Kotlin", "iOS", "Android", "Git"],
        "recommended": ["React Native", "Flutter", "Firebase", "REST API"]
    }
}

def recommend_roles(skills: List[str]) -> List[str]:
    """Recommend roles based on detected skills"""
    skills_lower = [s.lower() for s in skills]
    scores = {}
    
    for role, requirements in ROLE_REQUIREMENTS.items():
        score = 0
        max_possible = len(requirements["essential"]) * 3 + len(requirements["recommended"])
        
        for skill in requirements["essential"]:
            if any(skill.lower() in s.lower() for s in skills_lower):
                score += 3
        
        for skill in requirements["recommended"]:
            if any(skill.lower() in s.lower() for s in skills_lower):
                score += 1
        
        if max_possible > 0:
            percentage = (score / max_possible) * 100
            if percentage > 20:
                scores[role] = percentage
    
    # Sort by score and return top roles
    sorted_roles = sorted(scores.items(), key=lambda x: x[1], reverse=True)
    return [role for role, score in sorted_roles[:3]]