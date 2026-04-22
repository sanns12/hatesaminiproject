def build_features_from_resume(skills):
    """
    Convert extracted skills into numeric features
    (Temporary approximation until form data is used)
    """

    skill_count = len(skills)

    # Simple heuristic mapping
    cgpa = 7.5
    domains = 2 if skill_count > 5 else 1
    tech_skill = min(skill_count, 5)
    projects = 2 if skill_count > 3 else 1
    internship = 1 if skill_count > 6 else 0
    hackathon = 1 if skill_count > 8 else 0
    coding_freq = 3
    aptitude = 3
    communication = 3
    confidence = 3
    learning = 4

    features = [
        cgpa,
        skill_count,
        domains,
        tech_skill,
        projects,
        internship,
        hackathon,
        coding_freq,
        aptitude,
        communication,
        confidence,
        learning
    ]

    return features