from collections.abc import AsyncGenerator

from fastapi import Depends

from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import Column, Integer, String, Float, Enum, ForeignKey, DateTime, Boolean
from sqlalchemy.orm import relationship
from fastapi_users.db import SQLAlchemyBaseUserTableUUID, SQLAlchemyUserDatabase
from fastapi_users_db_sqlalchemy.access_token import (
    SQLAlchemyAccessTokenDatabase,
    SQLAlchemyBaseAccessTokenTableUUID,
)

import enum

from app.core.database import Base, async_session_maker


class GoalEnum(str, enum.Enum):
    lose_weight = "lose_weight"
    gain_weight = "gain_weight"
    maintain = "maintain"


class ActivityLevelEnum(str, enum.Enum):
    low = "low"
    medium = "medium"
    high = "high"


class User(SQLAlchemyBaseUserTableUUID, Base):
    name = Column(String, nullable=True)
    age = Column(Integer, nullable=True)
    weight = Column(Float, nullable=True)
    height = Column(Float, nullable=True)
    sex = Column(String, nullable=True)

    goal = Column(Enum(GoalEnum), nullable=True)
    activity_level = Column(Enum(ActivityLevelEnum), nullable=True)
    is_premium = Column(Boolean, default=False)

    progress = relationship(
        "Progress",
        back_populates="user",
        cascade="all, delete-orphan"
    )
    nutrition_logs = relationship(
        "NutritionLog",
        back_populates="user",
        cascade="all, delete-orphan"
    )
    workout_logs = relationship(
        "WorkoutLog",
        back_populates="user",
        cascade="all, delete-orphan"
    )

    @property
    def tdee(self) -> float:
        from app.services.nutrition import calculate_bmr, calculate_tdee

        bmr = calculate_bmr(self.weight, self.height, self.age, self.sex)
        return calculate_tdee(bmr, self.activity_level.value if self.activity_level else "medium")

    @property
    def macros(self) -> dict:
        from app.services.nutrition import adjust_calories, split_macros
        calories = adjust_calories(self.tdee, self.goal.value if self.goal else "maintain")
        return split_macros(calories)

    @property
    def bmr(self) -> float:
        from app.services.nutrition import calculate_bmr
        return calculate_bmr(self.weight, self.height, self.age, self.sex)


class AccessToken(SQLAlchemyBaseAccessTokenTableUUID, Base):
    pass


async def get_async_session() -> AsyncGenerator[AsyncSession, None]:
    async with async_session_maker() as session:
        yield session


async def get_user_db(session: AsyncSession = Depends(get_async_session)):
    yield SQLAlchemyUserDatabase(session, User)


async def get_access_token_db(
    session: AsyncSession = Depends(get_async_session),
):
    yield SQLAlchemyAccessTokenDatabase(session, AccessToken)
