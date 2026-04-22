import re
from typing import List, Tuple

# Comprehensive skill database - EXPANDED for robotics/AI/ML
SKILLS_DATABASE = {
    "programming_languages": {
        "Python": ["python", "py", "pandas", "numpy", "scikit-learn", "tensorflow", "pytorch", "jupyter"],
        "C++": ["c++", "cpp", "c plus plus", "c/c++"],
        "C#": ["c#", "csharp"],
        "Java": ["java", "spring", "gradle"],
        "JavaScript": ["javascript", "js", "node.js", "react", "angular", "vue"],
        "TypeScript": ["typescript", "ts"],
        "MATLAB": ["matlab", "simulink"],
        "Go": ["golang", "go language"],
        "Rust": ["rust"],
        "Ruby": ["ruby", "rails"],
        "Swift": ["swift", "ios"],
        "Kotlin": ["kotlin", "android"],
        "SQL": ["sql", "mysql", "postgresql", "postgres", "sqlite", "mongodb"]
    },
    "frameworks_libraries": {
        "PyTorch": ["pytorch", "torch", "nn"],
        "TensorFlow": ["tensorflow", "tf", "keras"],
        "ROS": ["ros", "ros2", "robot operating system"],
        "NVIDIA Isaac Sim": ["isaac sim", "nvidia isaac", "isaac gym"],
        "OpenCV": ["opencv", "cv2"],
        "Scikit-learn": ["scikit-learn", "sklearn"],
        "Pandas": ["pandas", "pd"],
        "NumPy": ["numpy", "np"],
        "React": ["react", "react.js", "reactjs"],
        "Django": ["django", "django rest"],
        "Flask": ["flask"],
        "FastAPI": ["fastapi"],
        "Spring": ["spring", "spring boot"],
        "Node.js": ["node.js", "nodejs", "express"]
    },
    "robotics_ml": {
        "Robot Learning": ["robot learning", "robotics", "robot", "manipulation", "teleoperation"],
        "Computer Vision": ["computer vision", "3d vision", "geometric computer vision", "opencv"],
        "Machine Learning": ["machine learning", "ml", "deep learning", "neural networks", "foundation models"],
        "Reinforcement Learning": ["reinforcement learning", "rl", "policy", "world modeling"],
        "SLAM": ["slam", "localization", "mapping", "navigation"],
        "Motion Planning": ["motion planning", "collision-aware", "path planning", "trajectory"],
        "VLA Models": ["vla", "vision-language-action", "multi-modal"],
        "Point Cloud": ["point cloud", "pointcloud", "3d vision", "lidar"],
        "Simulation": ["isaac sim", "gazebo", "simulator", "simulation", "digital twin"]
    },
    "cloud_devops": {
        "AWS": ["aws", "amazon web services", "ec2", "s3", "lambda", "cloudformation"],
        "Azure": ["azure", "microsoft azure"],
        "GCP": ["gcp", "google cloud", "google cloud platform"],
        "Docker": ["docker", "container"],
        "Kubernetes": ["kubernetes", "k8s"],
        "Jenkins": ["jenkins", "ci/cd"],
        "Git": ["git", "github", "gitlab", "bitbucket"],
        "Linux": ["linux", "ubuntu", "centos", "bash", "unix"]
    },
    "databases": {
        "SQL": ["sql", "mysql", "postgresql"],
        "MongoDB": ["mongodb", "mongo"],
        "Redis": ["redis"],
        "PostgreSQL": ["postgresql", "postgres"]
    },
    "core_concepts": {
        "Data Structures": ["data structures", "dsa", "algorithms"],
        "Algorithms": ["algorithms", "algorithm design", "sorting", "searching"],
        "System Design": ["system design", "system architecture", "scalability"],
        "OOP": ["oop", "object oriented programming"],
        "REST API": ["rest api", "restful", "api design"],
        "Microservices": ["microservices", "microservices architecture"]
    }
}

# Soft skills keywords
SOFT_SKILLS_KEYWORDS = {
    "Communication": ["communication", "presentation", "public speaking", "collaborated", "documentation", "explained"],
    "Leadership": ["leadership", "team lead", "management", "mentor", "guided", "coordinated", "supervised"],
    "Team Collaboration": ["team", "collaboration", "collaborated", "group project", "cross-functional", "co-authored"],
    "Problem Solving": ["problem solving", "analytical", "troubleshoot", "debug", "resolved", "optimized"],
    "Research": ["research", "publication", "paper", "thesis", "study", "investigation"],
    "Time Management": ["time management", "deadline", "milestone", "planning", "organized"],
    "Innovation": ["innovative", "novel", "state-of-the-art", "cutting-edge", "advanced"]
}

# Department keywords for extraction - Look for degree programs
DEPARTMENT_KEYWORDS = {
    "Robotics": [
        "robotics", "msc in robotics", "master in robotics", "robotics engineering",
        "robot", "autonomous systems", "mechatronics", "robotic intelligence"
    ],
    "Computer Science": [
        "computer science", "b.tech cse", "b.e cse", "m.tech cse", "msc in computer science",
        "cs", "software engineering", "computing", "informatics", "b.sc cs", "m.sc cs"
    ],
    "Artificial Intelligence": [
        "ai", "artificial intelligence", "machine learning", "data science",
        "msc in ai", "master in ai", "deep learning"
    ],
    "Electronics": [
        "electrical and electronic engineering", "electronics", "ece", "electrical", 
        "electronic engineering", "b.e ece", "b.tech ece", "eee"
    ],
    "Mechanical": [
        "mechanical", "me", "automobile", "mechanical engineering", "mechatronics"
    ],
    "Information Technology": [
        "information technology", "it", "b.tech it", "b.e it", "computer applications"
    ],
    "Data Science": [
        "data science", "data analytics", "big data", "analytics"
    ]
}

def extract_skills(text: str) -> List[str]:
    """Extract technical skills from resume text"""
    if not text:
        return []
    
    text_lower = text.lower()
    detected_skills = set()
    
    for category, skills in SKILLS_DATABASE.items():
        for skill_name, keywords in skills.items():
            for keyword in keywords:
                if re.search(r'\b' + re.escape(keyword) + r'\b', text_lower):
                    detected_skills.add(skill_name)
                    break
    
    # Add specific detections for common terms
    if "python" in text_lower:
        detected_skills.add("Python")
    if "c++" in text_lower or "cpp" in text_lower:
        detected_skills.add("C++")
    if "pytorch" in text_lower or "torch" in text_lower:
        detected_skills.add("PyTorch")
    if "tensorflow" in text_lower or "tf" in text_lower:
        detected_skills.add("TensorFlow")
    if "ros" in text_lower or "robot operating system" in text_lower:
        detected_skills.add("ROS")
    if "computer vision" in text_lower or "3d vision" in text_lower:
        detected_skills.add("Computer Vision")
    if "machine learning" in text_lower or "deep learning" in text_lower:
        detected_skills.add("Machine Learning")
    if "robot learning" in text_lower or "robotics" in text_lower:
        detected_skills.add("Robotics")
    
    return sorted(list(detected_skills))

def extract_missing_skills(detected_skills: List[str]) -> List[str]:
    """Identify missing high-demand technical skills"""
    all_high_demand = [
        "Python", "PyTorch", "TensorFlow", "Machine Learning", "Computer Vision",
        "ROS", "C++", "Git", "Docker", "Linux", "SQL", "Deep Learning",
        "Robotics", "Data Structures", "Algorithms", "System Design"
    ]
    
    detected_lower = [s.lower() for s in detected_skills]
    missing = [skill for skill in all_high_demand if skill.lower() not in detected_lower]
    
    return missing[:6]

def extract_soft_skills(text: str, detected_skills: List[str], score: int) -> List[str]:
    """Extract soft skills from resume text"""
    if not text:
        return ["Communication", "Research", "Problem Solving", "Team Collaboration"]
    
    text_lower = text.lower()
    detected_soft = set()
    
    for skill, keywords in SOFT_SKILLS_KEYWORDS.items():
        for keyword in keywords:
            if re.search(r'\b' + re.escape(keyword) + r'\b', text_lower):
                detected_soft.add(skill)
                break
    
    # Check for publications/research
    if "publication" in text_lower or "paper" in text_lower or "thesis" in text_lower:
        detected_soft.add("Research")
    
    # Check for collaboration indicators
    if "co-authored" in text_lower or "collaborated" in text_lower or "team" in text_lower:
        detected_soft.add("Team Collaboration")
    
    if len(detected_soft) >= 4:
        return list(detected_soft)[:4]
    
    # Add default soft skills based on score
    default_skills = ["Communication", "Problem Solving", "Team Collaboration"]
    if score < 50:
        default_skills.append("Time Management")
    elif score < 75:
        default_skills.append("Leadership")
    else:
        default_skills.append("Research")
    
    return list(set(default_skills + list(detected_soft)))[:4]

def extract_department(text: str) -> str:
    """Extract department from resume text - specifically from Education section"""
    if not text:
        return "Not Specified"
    
    text_lower = text.lower()
    
    # First, try to find the Education section
    education_section = ""
    
    # Look for Education heading and extract content until next major heading
    edu_pattern = r'education\s*(.*?)(?=\n\n|\n[a-z]+\s*\n|\Z)'
    edu_match = re.search(edu_pattern, text_lower, re.DOTALL | re.IGNORECASE)
    
    if edu_match:
        education_section = edu_match.group(1)
    
    # Also check the full text if education section not found
    search_text = education_section if education_section else text_lower
    
    # Check for degree programs in the text
    degree_patterns = {
        "Robotics": [
            r'msc in robotics', r'master in robotics', r'robotics engineering',
            r'ms\s+robotics', r'm\.sc\.?\s+robotics', r'robotics'
        ],
        "Computer Science": [
            r'msc in computer science', r'master in computer science', r'b\.?tech\s+cse',
            r'b\.?e\s+cse', r'm\.?tech\s+cse', r'computer science', r'b\.?sc\s+cs',
            r'm\.?sc\s+cs', r'software engineering'
        ],
        "Artificial Intelligence": [
            r'msc in ai', r'master in ai', r'artificial intelligence',
            r'machine learning', r'data science'
        ],
        "Electronics": [
            r'electrical and electronic engineering', r'b\.?e\s+ece',
            r'b\.?tech\s+ece', r'electronics and communication', r'electrical engineering'
        ],
        "Mechanical": [
            r'mechanical engineering', r'b\.?e\s+me', r'b\.?tech\s+me', r'mechatronics'
        ],
        "Information Technology": [
            r'b\.?tech\s+it', r'information technology', r'b\.?e\s+it'
        ]
    }
    
    for department, patterns in degree_patterns.items():
        for pattern in patterns:
            if re.search(pattern, search_text, re.IGNORECASE):
                return department
    
    # If no department found in education, check for keywords in full text
    if "robotics" in text_lower or "robot" in text_lower or "manipulation" in text_lower:
        return "Robotics"
    elif "computer science" in text_lower or "software" in text_lower:
        return "Computer Science"
    elif "machine learning" in text_lower or "artificial intelligence" in text_lower:
        return "Artificial Intelligence"
    elif "electronics" in text_lower or "electrical" in text_lower:
        return "Electronics"
    elif "mechanical" in text_lower:
        return "Mechanical"
    
    return "Computer Science"  # Default