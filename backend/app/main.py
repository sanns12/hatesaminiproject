from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import readiness, admin, feedback

app = FastAPI(title="FORWARD Placement AI")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(readiness.router)
app.include_router(admin.router)
app.include_router(feedback.router)

@app.get("/")
def root():
    return {"message": "Placement Readiness API Running 🚀"}

@app.get("/health")
def health():
    return {"status": "healthy", "message": "API is working"}