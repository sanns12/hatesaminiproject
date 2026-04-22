import os
from openai import OpenAI

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def generate_personalized_feedback(data):

    prompt = f"""
    Analyze the student's placement readiness.

    Score: {data['readiness_score']}
    Level: {data['level']}
    Skills: {data['detected_skills']}
    Missing Skills: {data['missing_skills']}
    Recommended Roles: {data['recommended_roles']}

    Give personalized improvement plan in 5 bullet points.
    """

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": "You are a career advisor."},
            {"role": "user", "content": prompt}
        ],
        temperature=0.7
    )

    return response.choices[0].message.content