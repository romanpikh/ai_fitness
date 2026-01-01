from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from app.models import User, WorkoutLog


async def add_workout_log(
        db: AsyncSession,
        user: User,
        workout_type: str,
        duration_minutes: int,
        calories_burned: float,
        notes: str = None
):
    log = WorkoutLog(
        user_id=user.id,
        workout_type=workout_type,
        duration_minutes=duration_minutes,
        calories_burned=calories_burned,
        notes=notes
    )
    db.add(log)
    await db.commit()
    await db.refresh(log)
    return log


async def get_workout_history(db: AsyncSession, user: User):
    result = await db.execute(select(WorkoutLog).where(WorkoutLog.user_id == user.id).order_by(WorkoutLog.created_at.desc()))
    return result.scalars().all()