from app.core.encryption import encrypt_api_key
from app.models.provider import Provider
from app.models.user_provider import UserProvider
from sqlalchemy import select
from sqlalchemy.orm import Session


def create_user_provider(
    db: Session,
    user_id: int,
    provider_id: int,
    api_key: str | None,
    base_url: str | None,
) -> tuple[UserProvider, str, str]:

    provider = db.scalar(
        select(Provider).where(
            Provider.id == provider_id,
            Provider.is_active.is_(True),
        )
    )

    if not provider:
        raise ValueError("Provider not found or inactive")

    existing_config = db.scalar(
        select(UserProvider).where(
            UserProvider.user_id == user_id,
            UserProvider.provider_id == provider_id,
        )
    )

    if existing_config:
        raise ValueError("Provider already configured")

    user_provider = UserProvider(
        user_id=user_id,
        provider_id=provider_id,
        encrypted_api_key=(encrypt_api_key(api_key) if api_key else None),
        base_url=str(base_url) if base_url else None,
    )

    db.add(user_provider)
    db.commit()
    db.refresh(user_provider)

    return user_provider, provider.name, provider.slug


def get_user_providers(
    db: Session,
    user_id: int,
) -> list[tuple[UserProvider, str, str]]:
    return db.execute(
        select(
            UserProvider,
            Provider.name,
            Provider.slug,
        )
        .join(
            Provider,
            UserProvider.provider_id == Provider.id,
        )
        .where(UserProvider.user_id == user_id)
    ).all()


def get_user_provider(
    db: Session,
    user_id: int,
    provider_id: int,
) -> UserProvider | None:
    return db.scalar(
        select(UserProvider).where(
            UserProvider.user_id == user_id,
            UserProvider.provider_id == provider_id,
            UserProvider.is_active.is_(True),
        )
    )


def delete_user_provider(
    db: Session,
    user_id: int,
    provider_id: int,
) -> None:

    user_provider = db.scalar(
        select(UserProvider).where(
            UserProvider.user_id == user_id,
            UserProvider.provider_id == provider_id,
        )
    )

    if not user_provider:
        raise ValueError("Provider configuration not found")

    db.delete(user_provider)
    db.commit()
