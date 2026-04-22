def calculate_readiness(skills):

    core_skills = [
        "python", "sql", "data structures",
        "algorithms", "machine learning"
    ]

    score = len(skills) * 10

    # Level classification
    if score < 40:
        level = "LOW"
    elif score < 70:
        level = "MEDIUM"
    else:
        level = "HIGH"

    missing = [skill for skill in core_skills if skill not in skills]

    return score, level, missing