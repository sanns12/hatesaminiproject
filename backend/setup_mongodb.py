from pymongo import MongoClient
from datetime import datetime

def setup_database():
    # Connect to MongoDB
    client = MongoClient('mongodb://localhost:27017')
    db = client['forward_placement_db']
    
    # Create collections
    collections = ['students', 'admins', 'feedback', 'votes']
    for col in collections:
        if col not in db.list_collection_names():
            db.create_collection(col)
            print(f"✅ Created collection: {col}")
    
    # Insert default admin
    if db.admins.count_documents({}) == 0:
        admin_data = {
            "id": 1,
            "email": "admin@forward.ai",
            "password": "admin123",
            "name": "Admin User",
            "role": "super_admin",
            "created_at": datetime.now().isoformat()
        }
        db.admins.insert_one(admin_data)
        print("✅ Default admin created")
    
    # Create indexes
    db.students.create_index("email", unique=True)
    db.students.create_index("department")
    db.feedback.create_index("status")
    db.feedback.create_index("category")
    
    print("\n🎉 Database setup completed!")
    print(f"Database: forward_placement_db")
    print(f"Collections: {db.list_collection_names()}")
    
    # Verify
    print(f"\n📊 Admin count: {db.admins.count_documents({})}")
    
    client.close()

if __name__ == "__main__":
    setup_database()