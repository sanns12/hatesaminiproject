from pymongo import MongoClient
from datetime import datetime

# MongoDB Connection
MONGO_URI = "mongodb://localhost:27017"
DB_NAME = "forward_placement_db"

# Create client
client = MongoClient(MONGO_URI)
db = client[DB_NAME]

# Collections
students_collection = db["students"]
admins_collection = db["admins"]
feedback_collection = db["feedback"]
votes_collection = db["votes"]

# Create indexes
students_collection.create_index("email", unique=True)
students_collection.create_index("department")
feedback_collection.create_index("status")
feedback_collection.create_index("category")
votes_collection.create_index("vote_key", unique=True)

print("✅ MongoDB connected")

def test_connection():
    try:
        client.admin.command('ping')
        print("✅ MongoDB connection successful!")
        return True
    except Exception as e:
        print(f"❌ MongoDB connection failed: {e}")
        return False