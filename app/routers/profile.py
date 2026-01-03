from fastapi import APIRouter, Depends, HTTPException, status

from app.models.user import User
from app.schemas.user import UserRead, UserUpdate
from app.users.routers import current_active_user
from app.users.manager import UserManager, get_user_manager

router = APIRouter(prefix="/profile", tags=["profile"])


@router.get("/", response_model=UserRead)
async def get_profile(
    user: User = Depends(current_active_user)
):
    """Get current user's profile"""
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required"
        )
    return user


@router.post("/", response_model=UserRead)
async def update_profile(
    profile_data: UserUpdate,
    user: User = Depends(current_active_user),
    user_manager: UserManager = Depends(get_user_manager)
):
    """Update current user's profile"""
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required"
        )

    # Use fastapi-users update method
    updated_user = await user_manager.update(profile_data, user)

    return updated_user
