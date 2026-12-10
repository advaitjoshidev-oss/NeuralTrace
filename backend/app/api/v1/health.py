
from datetime import datetime, timezone

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from sqlalchemy.exc import SQLAlchemyError

from app.db.session import test_database_connection

router = APIRouter(tags=["Health"])


class HealthResponse(BaseModel):
    status: str
    service: str
    database: str
    timestamp: datetime


@router.get("/health", response_model=HealthResponse)
async def health_check():

    try:
        test_database_connection()

    except SQLAlchemyError as exc:
        raise HTTPException(
            status_code=503,
            detail={
                "status": "unhealthy",
                "database": "disconnected"
            }
        ) from exc

    return HealthResponse(
        status="healthy",
        service="neuraltrace-api",
        database="connected",
        timestamp=datetime.now(timezone.utc)
    )
