from fastapi import APIRouter
from app.models.user import User
from app.schemas.user import ChatResponse, ChatRequest
from fastapi import Depends

from app.services.chat import services_chat, services_demo_chat
from app.users.routers import current_active_user

router = APIRouter()


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest, user: User = Depends(current_active_user)):
    return await services_chat(request, user)


@router.post("/chat-demo", response_model=ChatResponse)
async def chat_demo(request: ChatRequest):
    """Demo chat endpoint - no authentication required"""
    return await services_demo_chat(request)