import enum
from typing import Optional
from uuid import UUID
from pydantic import BaseModel

from pydantic import Field
from fastapi_users import schemas


class GoalEnum(str, enum.Enum):
    lose_weight = "lose_weight"
    gain_weight = "gain_weight"
    maintain = "maintain"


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
    is_premium: Optional[bool] = False
    age: Optional[int] = Field(None, ge=0, le=150)
    weight: Optional[float] = Field(None, gt=0, le=500)
    height: Optional[float] = Field(None, gt=0, le=300)
    sex: Optional[str] = Field(None, pattern="^(male|female|other)$")
    goal: Optional[GoalEnum] = None
    activity_level: Optional[ActivityLevelEnum] = None


class ChatRequest(BaseModel):
    message: str


class ChatResponse(BaseModel):
    reply: str
    calories: float
    protein: int
    fat: int
    carbs: int
    is_premium: Optional[bool] = False

