
from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class MaterialCreate(BaseModel):
    name: str = Field(min_length=2, max_length=150)
    category: str = Field(min_length=2, max_length=100)
    description: str | None = None
    quantity: float = Field(gt=0)
    unit: str = Field(min_length=1, max_length=50)
    location: str = Field(min_length=2, max_length=150)
    price: float | None = Field(default=None, ge=0)
    phone: str | None = Field(default=None, max_length=30)


class MaterialResponse(MaterialCreate):
    id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class MaterialMatchRequest(BaseModel):
    name: str = Field(min_length=2, max_length=150)
    category: str = Field(min_length=2, max_length=100)
    quantity: float = Field(gt=0)
    unit: str = Field(min_length=1, max_length=50)
    location: str = Field(min_length=2, max_length=150)
