import re

# Example skill database (can expand later)
CORE_SKILLS = [
    "python", "java", "c++", "machine learning",
    "deep learning", "sql", "data structures",
    "algorithms", "nlp", "tensorflow", "pytorch"
]

ADVANCED_SKILLS = [
    "system design", "docker", "kubernetes",
    "aws", "microservices", "distributed systems"
]


def analyze_resume(text: str):

    text_lower = text.lower()

    detected = [s for s in CORE_SKILLS if s in text_lower]
    advanced = [s for s in ADVANCED_SKILLS if s in text_lower]

    score = len(detected) * 6 + len(advanced) * 10
    score = min(score, 100)

    if score >= 75:
        level = "Placement Ready"
        roles = ["ML Engineer", "Software Engineer", "Data Scientist"]
    elif score >= 50:
        level = "Almost Ready"
        roles = ["Junior Developer", "Data Analyst"]
    else:
        level = "Needs Preparation"
        roles = ["Intern", "Trainee"]

    missing = [s for s in CORE_SKILLS if s not in detected]

    return {
        "readiness_score": score,
        "level": level,
        "detected_skills": detected,
        "missing_skills": missing,
        "recommended_roles": roles
    }