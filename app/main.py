from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.database import engine, Base
from app.core.logging import setup_logging
from app.users.routers import router as user_router
from app.routers.chat import router as chat_router
from app.routers.progress import router as progress_router
from app.routers.workout import router as workout_router
from app.routers.nutrition import router as nutrition_router
from app.routers.subscription import router as subscription_router
from app.routers.profile import router as profile_router
from app.routers.oauth import router as oauth_router


setup_logging()

app = FastAPI(title="AI Fitness & Nutrition Chat API")

# Add CORS middleware to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(user_router, prefix="/api/v1")
app.include_router(chat_router, prefix="/api/v1", tags=["chat"])
app.include_router(progress_router, prefix="/api/v1", tags=["progress"])
app.include_router(workout_router, prefix="/api/v1", tags=["workout"])
app.include_router(nutrition_router, prefix="/api/v1", tags=["nutrition"])
app.include_router(subscription_router, prefix="/api/v1", tags=["premium"])
app.include_router(profile_router, prefix="/api/v1", tags=["profile"])
app.include_router(oauth_router, prefix="/api/v1", tags=["oauth"])


async def init_models():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)


@app.on_event("startup")
async def on_startup():
    await init_models()
    print("Database initialized and connected.")


@app.get("/")
async def root():
    return {"message": "AI Fitness & Nutrition Chat Backend is running"}
