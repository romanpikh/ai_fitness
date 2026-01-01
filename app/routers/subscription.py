from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.middleware import require_premium
from app.models import User
from app.models.user import get_async_session
from app.services.subscription import generate_weekly_plan, generate_shopping_list
from app.users.routers import current_active_user


router = APIRouter(prefix="/workout", tags=["workout"])


@router.post("/weekly-plan", dependencies=[Depends(require_premium)])
async def get_weekly_plan(
        user: User = Depends(current_active_user),
        db: AsyncSession = Depends(get_async_session)
):
    """
    Generates a personalized weekly nutrition + training plan.
    """
    plan = await generate_weekly_plan(db, user)
    return {"weekly_plan": plan}



@router.post("/shopping-list", dependencies=[Depends(require_premium)])
async def get_shopping_list(
        user: User = Depends(current_active_user),
        db: AsyncSession = Depends(get_async_session)
):
    """
    Generates shopping lists and recipes according to your meal plan.
    """
    shopping_json = await generate_shopping_list(db, user)
    return {"shopping_list": shopping_json}