from pymongo import MongoClient

# Local MongoDB connection
client = MongoClient("mongodb://localhost:27017")

db = client["forward_db"]

students_collection = db["students"]
