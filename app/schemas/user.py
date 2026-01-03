import enum
from typing import Optional
from uuid import UUID
from pydantic import BaseModel

from pydantic import Field
from fastapi_users import schemas


class GoalEnum(str, enum.Enum):
    lose_weight = "lose_weight"
    gain_muscle = "gain_muscle"
    maintain = "maintain"
    improve_fitness = "improve_fitness"
    increase_strength = "increase_strength"
    improve_endurance = "improve_endurance"


class ActivityLevelEnum(str, enum.Enum):
    low = "low"
    medium = "medium"
    high = "high"


class UserRead(schemas.BaseUser[UUID]):
    name: Optional[str] = None
    age: Optional[int] = None
    weight: Optional[float] = None
    height: Optional[float] = None
    sex: Optional[str] = None
    goal: Optional[GoalEnum] = None
    activity_level: Optional[ActivityLevelEnum] = None

    # Goals
    target_weight: Optional[float] = None
    target_body_fat: Optional[float] = None
    weekly_workout_goal: Optional[int] = 4
    daily_step_goal: Optional[int] = 10000

    # Nutrition Goals
    calorie_goal: Optional[int] = None
    protein_goal: Optional[int] = None
    carbs_goal: Optional[int] = None
    fats_goal: Optional[int] = None

    # Preferences
    weight_unit: Optional[str] = 'kg'
    distance_unit: Optional[str] = 'km'

    # Notifications
    workout_reminders: Optional[bool] = True
    meal_reminders: Optional[bool] = True
    progress_updates: Optional[bool] = True

    is_premium: Optional[bool] = False


class UserCreate(schemas.BaseUserCreate):
    name: Optional[str] = None
    age: Optional[int] = Field(None, ge=0, le=150)
    weight: Optional[float] = Field(None, gt=0, le=500)
    height: Optional[float] = Field(None, gt=0, le=300)
    sex: Optional[str] = Field(None, pattern="^(male|female|other)$")
    goal: Optional[GoalEnum] = None
    activity_level: Optional[ActivityLevelEnum] = None


class UserUpdate(schemas.BaseUserUpdate):
    name: Optional[str] = None
    age: Optional[int] = Field(None, ge=0, le=150)
    weight: Optional[float] = Field(None, gt=0, le=500)
    height: Optional[float] = Field(None, gt=0, le=300)
    sex: Optional[str] = Field(None, pattern="^(male|female|other)$")
    goal: Optional[GoalEnum] = None
    activity_level: Optional[ActivityLevelEnum] = None

    # Goals
    target_weight: Optional[float] = Field(None, gt=0, le=500)
    target_body_fat: Optional[float] = Field(None, ge=0, le=100)
    weekly_workout_goal: Optional[int] = Field(None, ge=0, le=14)
    daily_step_goal: Optional[int] = Field(None, ge=0, le=100000)

    # Nutrition Goals
    calorie_goal: Optional[int] = Field(None, ge=0, le=10000)
    protein_goal: Optional[int] = Field(None, ge=0, le=1000)
    carbs_goal: Optional[int] = Field(None, ge=0, le=1000)
    fats_goal: Optional[int] = Field(None, ge=0, le=1000)

    # Preferences
    weight_unit: Optional[str] = Field(None, pattern="^(kg|lbs)$")
    distance_unit: Optional[str] = Field(None, pattern="^(km|mi)$")

    # Notifications
    workout_reminders: Optional[bool] = None
    meal_reminders: Optional[bool] = None
    progress_updates: Optional[bool] = None

    is_premium: Optional[bool] = None


class ChatRequest(BaseModel):
    message: str


class ChatResponse(BaseModel):
    reply: str
    calories: float
    protein: int
    fat: int
    carbs: int
    is_premium: Optional[bool] = False

