import os
from dotenv import load_dotenv
from openai import AsyncOpenAI

load_dotenv()


DATABASE_URL = os.getenv("DATABASE_URL", "postgresql+asyncpg://postgres:password@localhost:5432/ai_fitness")
SECRET_KEY = os.getenv("SECRET_KEY", "supersecretkey123")
ALGORITHM = os.getenv("ALGORITHM", "HS256")
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", 60))
USER_SECRET = os.getenv("USER_SECRET", "")

OPENAI_API_KEY = os.getenv("OPEN_AI_API_KEY", "")
OPENAI_MODEL = os.getenv("OPEN_AI_MODEL", "")

open_ai_client = AsyncOpenAI(api_key=OPENAI_API_KEY)
