from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.user import get_async_session, User
from app.schemas.nutrition import NutritionRead, NutritionCreate
from app.services.nutrition import get_nutrition_history, add_nutrition_log
from app.users.routers import current_active_user

router = APIRouter(prefix="/nutrition", tags=["nutrition"])


@router.post("/", response_model=NutritionRead)
async def create_nutrition_entry(
        data: NutritionCreate,
        db: AsyncSession = Depends(get_async_session),
        user: User = Depends(current_active_user)
):
    return await add_nutrition_log(
        db, user, data.meal_type, data.food_items, data.calories, data.protein, data.fat, data.carbs
    )


@router.get("/", response_model=List[NutritionRead])
async def list_nutrition_entries(
        db: AsyncSession = Depends(get_async_session),
        user: User = Depends(current_active_user)
):
    return await get_nutrition_history(db, user)