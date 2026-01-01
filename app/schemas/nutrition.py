from pydantic import BaseModel
from datetime import datetime

class NutritionCreate(BaseModel):
    meal_type: str
    food_items: str
    calories: float
    protein: float
    fat: float
    carbs: float

class NutritionRead(NutritionCreate):
    id: int
    created_at: datetime

    class Config:
        orm_mode = True
