from app.api.dependencies import get_current_user
from app.db.session import get_db
from app.schemas.model import ModelResponse
from app.services.chat_service import resolve_provider
from app.services.model_service import get_provider_models
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

router = APIRouter(prefix="/api/v1/models", tags=["Models"])


@router.get("/{provider_id}", response_model=list[ModelResponse])
async def list_provider_models(
    provider_id: int,
    user=Depends(get_current_user),
    db: Session = Depends(get_db),
):
    try:
        provider, api_key, base_url = resolve_provider(
            db=db,
            user_id=user.id,
            provider_id=provider_id,
        )

        return await get_provider_models(
            provider=provider,
            base_url=base_url,
            api_key=api_key,
        )

    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
