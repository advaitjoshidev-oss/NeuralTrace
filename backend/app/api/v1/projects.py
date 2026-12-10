
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.project import Project, Service
from app.schemas.project import (
    ProjectCreate,
    ProjectRead,
    ServiceCreate,
    ServiceRead,
)

router = APIRouter(prefix="/projects", tags=["Projects"])


# Create a project
@router.post(
    "",
    response_model=ProjectRead,
    status_code=status.HTTP_201_CREATED
)
def create_project(
    payload: ProjectCreate,
    db: Session = Depends(get_db)
):
    project = Project(**payload.model_dump())

    db.add(project)
    db.commit()
    db.refresh(project)

    return project


# Get all projects
@router.get("", response_model=list[ProjectRead])
def get_projects(db: Session = Depends(get_db)):
    statement = select(Project).order_by(Project.id.desc())
    return db.scalars(statement).all()


# Get one project
@router.get("/{project_id}", response_model=ProjectRead)
def get_project(
    project_id: int,
    db: Session = Depends(get_db)
):
    project = db.get(Project, project_id)

    if project is None:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    return project


# Add a service to a project
@router.post(
    "/{project_id}/services",
    response_model=ServiceRead,
    status_code=status.HTTP_201_CREATED
)
def create_service(
    project_id: int,
    payload: ServiceCreate,
    db: Session = Depends(get_db)
):
    project = db.get(Project, project_id)

    if project is None:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    service = Service(
        project_id=project_id,
        **payload.model_dump()
    )

    db.add(service)
    db.commit()
    db.refresh(service)

    return service


# Get services belonging to a project
@router.get(
    "/{project_id}/services",
    response_model=list[ServiceRead]
)
def get_services(
    project_id: int,
    db: Session = Depends(get_db)
):
    project = db.get(Project, project_id)

    if project is None:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    statement = (
        select(Service)
        .where(Service.project_id == project_id)
        .order_by(Service.id.desc())
    )

    return db.scalars(statement).all()
