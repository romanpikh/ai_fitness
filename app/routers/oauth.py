from fastapi import APIRouter, HTTPException, Depends
from fastapi.responses import RedirectResponse
from httpx_oauth.clients.google import GoogleOAuth2
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REDIRECT_URI
from app.core.database import get_async_session
from app.models.user import User
from app.users.manager import get_user_manager, UserManager
from fastapi_users import schemas

router = APIRouter()

# Initialize Google OAuth client
google_oauth_client = GoogleOAuth2(
    client_id=GOOGLE_CLIENT_ID,
    client_secret=GOOGLE_CLIENT_SECRET
)


@router.get("/auth/google")
async def google_login():
    """Redirect to Google OAuth login page"""
    if not GOOGLE_CLIENT_ID or GOOGLE_CLIENT_ID == "your_google_client_id_here":
        raise HTTPException(
            status_code=500,
            detail="Google OAuth not configured. Please set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env file"
        )

    authorization_url = await google_oauth_client.get_authorization_url(
        GOOGLE_REDIRECT_URI,
        scope=["email", "profile"],
    )
    return {"authorization_url": authorization_url}


@router.get("/auth/google/callback")
async def google_callback(
    code: str,
    db: AsyncSession = Depends(get_async_session),
    user_manager: UserManager = Depends(get_user_manager)
):
    """Handle Google OAuth callback and create/login user"""
    try:
        # Exchange code for access token
        token = await google_oauth_client.get_access_token(code, GOOGLE_REDIRECT_URI)

        # Get user info from Google
        user_id, user_email = await google_oauth_client.get_id_email(token["access_token"])

        # Check if user exists
        existing_user = await user_manager.get_by_email(user_email)

        if existing_user:
            # User exists, create login token
            # For now, redirect to frontend with email
            return RedirectResponse(
                url=f"http://localhost:3000/login?google_email={user_email}&success=true"
            )
        else:
            # Create new user
            user_create = schemas.UserCreate(
                email=user_email,
                password=f"google_oauth_{user_id}",  # Random password for OAuth users
                is_verified=True  # Auto-verify Google users
            )

            new_user = await user_manager.create(user_create)

            # Redirect to frontend
            return RedirectResponse(
                url=f"http://localhost:3000/login?google_email={user_email}&success=true&new_user=true"
            )

    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Google authentication failed: {str(e)}"
        )
