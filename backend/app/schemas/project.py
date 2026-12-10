
from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class ProjectCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    description: str | None = None
    environment: Literal[
        "development",
        "staging",
        "production"
    ] = "development"


class ProjectRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    description: str | None
    environment: str
    created_at: datetime


class ServiceCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    service_type: str = Field(default="backend", max_length=80)


class ServiceRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    project_id: int
    name: str
    service_type: str
    created_at: datetime
