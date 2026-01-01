from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, or_
from app.models.progress import Progress
from app.schemas.progress import ProgressCreate


async def create_progress(db: AsyncSession, user_id: int, progress: ProgressCreate = None):
    new_progress = Progress(user_id=user_id, **progress.dict(exclude_unset=True))
    db.add(new_progress)
    await db.commit()
    await db.refresh(new_progress)
    return new_progress


async def get_user_progress(db: AsyncSession, user_id: int, limit: int = 30):
    result = await db.execute(
        select(Progress).where(Progress.user_id == user_id, or_(
            Progress.weight.isnot(None),
            Progress.calories_consumed.isnot(None),
            Progress.protein.isnot(None),
            Progress.fat.isnot(None),
            Progress.carbs.isnot(None)
        )).order_by(Progress.created_at.desc()).limit(limit)
    )
    return result.scalars().all()


async def get_user_progress_history(db: AsyncSession, user):
    """
    Return a list of progress records for the given user.:
    [
        {"date": "2025-10-05", "weight": 72.5, "chest": 100, "waist": 85, "hips": 98},
        ...
    ]
    """
    progress_list = await get_user_progress(db, user.id)

    result = []
    for p in progress_list:
        result.append({
            "date": p.created_at.isoformat(),
            "weight": p.weight,
            "chest": getattr(p, "chest", None),
            "waist": getattr(p, "waist", None),
            "hips": getattr(p, "hips", None)
        })
    return result
