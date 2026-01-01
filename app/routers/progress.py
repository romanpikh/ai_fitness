from typing import List, Dict

from sqlalchemy.ext.asyncio import AsyncSession
from fastapi import APIRouter, Depends, HTTPException, status

from app.core.database import get_db
from app.models.user import User, get_async_session
from app.schemas.progress import ProgressCreate, ProgressRead
from app.services.progress import create_progress, get_user_progress, get_user_progress_history
from app.users.routers import current_active_user

router = APIRouter(prefix="/progress", tags=["progress"])

@router.post("/", response_model=ProgressRead)
async def get_progress(
        data: ProgressCreate,
        db = Depends(get_db),
        user: User = Depends(current_active_user),
):
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required"
        )
    return await create_progress(db, user.id, data)


@router.get("/", response_model=List[ProgressRead])
async def read_progress(
        db = Depends(get_db),
        user: User = Depends(current_active_user)
):
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required"
        )
    return await get_user_progress(db, user.id)


@router.get("/graph-data", response_model=List[Dict])
async def get_progress_graph_data(db: AsyncSession = Depends(get_async_session), user: User = Depends(current_active_user)):
    return await get_user_progress_history(db, user)