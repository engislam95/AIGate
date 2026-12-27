from app.models.provider import Provider
from sqlalchemy import select
from sqlalchemy.orm import Session


def get_active_providers(db: Session) -> list[Provider]:
    return db.scalars(select(Provider).where(Provider.is_active.is_(True))).all()


def create_provider(
    db: Session,
    name: str,
    slug: str,
    base_url: str,
) -> Provider:

    existing_provider = db.scalar(select(Provider).where(Provider.slug == slug))

    if existing_provider:
        raise ValueError("Provider already exists")

    provider = Provider(
        name=name,
        slug=slug,
        base_url=base_url,
    )

    db.add(provider)
    db.commit()
    db.refresh(provider)

    return provider
