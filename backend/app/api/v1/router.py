from app.api.v1.endpoints import auth, chat, models, providers
from fastapi import APIRouter

api_router = APIRouter()

api_router.include_router(auth.router)
api_router.include_router(providers.router)
api_router.include_router(chat.router)
api_router.include_router(models.router)
