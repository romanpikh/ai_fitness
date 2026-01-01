from fastapi import APIRouter
from fastapi_users import FastAPIUsers
import uuid

from fastapi import Depends

from app.models.user import User
from app.schemas.user import UserRead, UserCreate, UserUpdate
from app.users.manager import get_user_manager, auth_backend
from app.core.config import USER_SECRET

SECRET = USER_SECRET

# Optional: Get current user dependency


fastapi_users = FastAPIUsers[User, uuid.UUID](
    get_user_manager,
    [auth_backend],
)

router = APIRouter()


current_active_user = fastapi_users.current_user(active=True)


router.include_router(
    fastapi_users.get_auth_router(auth_backend),
    prefix="/auth/jwt",
    tags=["users"],
)

# Register route - NOW WITH SCHEMAS
router.include_router(
    fastapi_users.get_register_router(UserRead, UserCreate),
    prefix="/auth",
    tags=["users"],
)

# User management routes - NOW WITH SCHEMAS
router.include_router(
    fastapi_users.get_users_router(UserRead, UserUpdate),
    prefix="/users",
    tags=["update"],
)
