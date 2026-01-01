from fastapi import APIRouter
from app.models.user import User
from app.schemas.user import ChatResponse, ChatRequest
from fastapi import Depends

from app.services.chat import services_chat
from app.users.routers import current_active_user

router = APIRouter()


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest, user: User = Depends(current_active_user)):
    return await services_chat(request, user)