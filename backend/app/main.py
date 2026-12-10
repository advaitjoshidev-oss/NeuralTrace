
from contextlib import asynccontextmanager

from fastapi import FastAPI

from app.api.v1.health import router as health_router
from app.api.v1.projects import router as projects_router
from app.db.base import Base
from app.db.session import engine

# Import models so SQLAlchemy registers their tables
import app.models.project


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create missing tables for local development
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title="NeuralTrace API",
    description="AI-Powered Observability and Root Cause Intelligence Platform",
    version="0.2.0",
    lifespan=lifespan
)

app.include_router(
    health_router,
    prefix="/api/v1"
)

app.include_router(
    projects_router,
    prefix="/api/v1"
)


@app.get("/")
async def root():
    return {
        "message": "Welcome to NeuralTrace API",
        "status": "running",
        "documentation": "/docs",
        "health_check": "/api/v1/health"
    }
