from typing import List

from app.models.user import get_async_session, User
from app.schemas.workout import WorkoutRead, WorkoutCreate
from app.services.workout import get_workout_history, add_workout_log
from app.users.routers import current_active_user
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

router = APIRouter(prefix="/workout", tags=["workout"])


@router.post("/", response_model=WorkoutRead)
async def create_workout_entry(
        data: WorkoutCreate,
        db: AsyncSession = Depends(get_async_session),
        user: User = Depends(current_active_user)
):
    return await add_workout_log(db, user, data.workout_type, data.duration_minutes, data.calories_burned, data.notes)


@router.get("/", response_model=List[WorkoutRead])
async def list_workout_entries(
        db: AsyncSession = Depends(get_async_session),
        user: User = Depends(current_active_user)
):
    return await get_workout_history(db, user)