
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.material import Material
from app.schemas.material import (
    MaterialCreate,
    MaterialResponse,
    MaterialMatchRequest,
)

router = APIRouter(prefix="/materials", tags=["Materials"])


@router.get("/", response_model=list[MaterialResponse])
def get_materials(db: Session = Depends(get_db)):
    statement = select(Material).order_by(Material.created_at.desc())
    return db.scalars(statement).all()


@router.post(
    "/",
    response_model=MaterialResponse,
    status_code=status.HTTP_201_CREATED
)
def create_material(
    material: MaterialCreate,
    db: Session = Depends(get_db)
):
    new_material = Material(**material.model_dump())

    db.add(new_material)
    db.commit()
    db.refresh(new_material)

    return new_material


@router.get("/{material_id}", response_model=MaterialResponse)
def get_material(material_id: int, db: Session = Depends(get_db)):
    material = db.get(Material, material_id)

    if material is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Material not found"
        )

    return material

@router.post("/match", response_model=list[MaterialResponse])
def match_materials(
    request: MaterialMatchRequest,
    db: Session = Depends(get_db)
):
    materials = db.scalars(select(Material)).all()

    matches = []

    requested_name = request.name.lower().strip()
    requested_location = request.location.lower().strip()
    requested_unit = request.unit.lower().strip()

    for material in materials:
        score = 0

        # Category must match
        if material.category.lower() != request.category.lower():
            continue

        score += 40

        # Compare material names
        available_name = material.name.lower()

        if requested_name == available_name:
            score += 35
        elif requested_name in available_name or available_name in requested_name:
            score += 25
        elif any(
            word in available_name
            for word in requested_name.split()
        ):
            score += 15

        # Compare quantity and unit
        if material.unit.lower() == requested_unit:
            if material.quantity >= request.quantity:
                score += 15
            else:
                score += 5

        # Compare location
        if material.location.lower() == requested_location:
            score += 10

        matches.append((score, material))

    matches.sort(key=lambda item: item[0], reverse=True)

    return [material for score, material in matches]
