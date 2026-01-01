from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class WorkoutCreate(BaseModel):
    workout_type: str
    duration_minutes: int
    calories_burned: float
    notes: Optional[str] = None

class WorkoutRead(WorkoutCreate):
    id: int
    created_at: datetime

    class Config:
        orm_mode = True
