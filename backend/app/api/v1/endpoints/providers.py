from app.api.dependencies import get_current_user
from app.db.session import get_db
from app.models.user import User
from app.schemas.provider import (
    ProviderCreate,
    ProviderResponse,
    UserProviderCreate,
    UserProviderResponse,
)
from app.services.provider_service import (
    create_provider,
    get_active_providers,
)
from app.services.user_provider_service import (
    create_user_provider,
    delete_user_provider,
    get_user_providers,
)
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

router = APIRouter(
    prefix="/api/v1/providers",
    tags=["Providers"],
)


@router.post("", response_model=ProviderResponse, status_code=201)
def create_provider_endpoint(
    provider: ProviderCreate,
    db: Session = Depends(get_db),
):
    try:
        return create_provider(
            db=db,
            name=provider.name,
            slug=provider.slug,
            base_url=str(provider.base_url),
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=400,
            detail=str(exc),
        ) from exc


@router.get("", response_model=list[ProviderResponse])
def list_providers(db: Session = Depends(get_db)):
    return get_active_providers(db)


@router.post(
    "/configurations",
    response_model=UserProviderResponse,
    status_code=201,
)
def configure_provider(
    request: UserProviderCreate,
    user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    try:
        user_provider, provider_name, provider_slug = create_user_provider(
            db=db,
            user_id=user.id,
            provider_id=request.provider_id,
            api_key=request.api_key,
            base_url=str(request.base_url) if request.base_url else None,
        )

        return UserProviderResponse(
            id=user_provider.id,
            provider_id=user_provider.provider_id,
            provider_name=provider_name,
            provider_slug=provider_slug,
            base_url=user_provider.base_url,
            is_active=user_provider.is_active,
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=400,
            detail=str(exc),
        ) from exc


@router.get(
    "/configurations",
    response_model=list[UserProviderResponse],
)
def list_user_configurations(
    user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    configurations = get_user_providers(
        db=db,
        user_id=user.id,
    )

    return [
        UserProviderResponse(
            id=user_provider.id,
            provider_id=user_provider.provider_id,
            provider_name=provider_name,
            provider_slug=provider_slug,
            base_url=user_provider.base_url,
            is_active=user_provider.is_active,
        )
        for user_provider, provider_name, provider_slug in configurations
    ]


@router.delete("/configurations/{provider_id}", status_code=204)
def remove_provider_configuration(
    provider_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    try:
        delete_user_provider(
            db=db,
            user_id=user.id,
            provider_id=provider_id,
        )
    except ValueError as exc:
        raise HTTPException(
            status_code=404,
            detail=str(exc),
        )
