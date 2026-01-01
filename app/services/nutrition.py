from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.models import NutritionLog, User


def calculate_bmr(weight: float, height: float, age: int, sex: str) -> float:
    if sex.lower() == "male":
        return 10 * weight + 6.25 * height - 5 * age + 5
    else:
        return 10 * weight + 6.25 * height - 5 * age - 161


def calculate_tdee(bmr: float, activity_level: str) -> float:
    factors = {"low": 1.2, "medium": 1.55, "high": 1.725}
    return bmr * factors.get(activity_level, 1.2)


def adjust_calories(tdee: float, goal: str) -> float:
    if goal == "lose_weight":
        return tdee * 0.85
    elif goal == "gain_weight":
        return tdee * 1.15
    return tdee


def split_macros(calories: float) -> dict:
    protein = (calories * 0.3) / 4
    fat = (calories * 0.25) / 9
    carbs = (calories * 0.45) / 4
    return {
        "protein": round(protein),
        "fat": round(fat),
        "carbs": round(carbs),
    }


async def add_nutrition_log(
        db: AsyncSession, user: User, meal_type: str, food_items: str, calories: float,
        protein: float, fat: float, carbs: float
):
    log = NutritionLog(
        user_id=user.id,
        meal_type=meal_type,
        food_items=food_items,
        calories=calories,
        protein=protein,
        fat=fat,
        carbs=carbs
    )
    db.add(log)
    await db.commit()
    await db.refresh(log)
    return log


async def get_nutrition_history(db: AsyncSession, user: User):
    result = await db.execute(select(NutritionLog).where(NutritionLog.user_id == user.id).order_by(NutritionLog.created_at.desc()))
    return result.scalars().all()