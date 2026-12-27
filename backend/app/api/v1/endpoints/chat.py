from app.api.dependencies import get_current_user
from app.db.session import get_db
from app.schemas.chat import ChatRequest, ChatResponse
from app.services.chat_service import call_provider, resolve_provider
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

router = APIRouter(
    prefix="/api/v1/chat",
    tags=["Chat"],
)


@router.post("/completions", response_model=ChatResponse)
async def chat_completion(
    request: ChatRequest,
    user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    try:
        provider, api_key, base_url = resolve_provider(
            db=db,
            user_id=user.id,
            provider_id=request.provider_id,
        )

        response, model = await call_provider(
            provider=provider,
            api_key=api_key,
            base_url=base_url,
            model=request.model,
            message=request.message,
        )

        return ChatResponse(
            response=response,
            provider=provider.slug,
            model=model,
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=400,
            detail=str(exc),
        ) from exc
