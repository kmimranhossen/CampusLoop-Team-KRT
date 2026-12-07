
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import test_db_connection
from products import router as products_router
from auth import router as auth_router
from messages import router as messages_router

app = FastAPI(
    title="CampusLoop API",
    description="Student Reuse & Creative Marketplace API",
    version="0.1.0"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register Routers
app.include_router(products_router)
app.include_router(auth_router)
app.include_router(messages_router)


@app.get("/")
def root():
    return {
        "message": "Welcome to CampusLoop API",
        "status": "running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "service": "campusloop-api"
    }
