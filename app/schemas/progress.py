from typing import Optional

from pydantic import BaseModel

from pydantic import Field, model_validator
from fastapi_users import schemas
from datetime import datetime


class ProgressCreate(BaseModel):
    weight: Optional[float] = None
    calories_consumed: Optional[float] = None
    protein: Optional[float] = None
    fat: Optional[float] = None
    carbs: Optional[float] = None

    chest: Optional[float] = None
    waist: Optional[float] = None
    hips: Optional[float] = None

    @model_validator(mode='after')
    def at_least_one_field(self):
        if not any(self.__dict__.values()):
            raise ValueError("At least one field must be provided")
        return self


class ProgressRead(ProgressCreate):
    id: int
    created_at: datetime

    class Config:
        orm_mode = True