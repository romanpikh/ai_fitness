from fastapi import HTTPException, status, Depends
from app.models.user import User
from app.users.routers import current_active_user


def require_premium(user: User = Depends(current_active_user)):
    if not user.is_premium:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Premium subscription required."
        )
    return user
