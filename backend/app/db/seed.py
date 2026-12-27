from sqlalchemy import select

from app.db.session import SessionLocal
from app.models.provider import Provider


providers = [
    {
        "name": "OpenAI",
        "slug": "openai",
        "base_url": "https://api.openai.com/v1",
    },
    {
        "name": "Ollama",
        "slug": "ollama",
        "base_url": "http://localhost:11434",
    },
]


def seed_providers():
    db = SessionLocal()

    try:
        for provider_data in providers:
            existing_provider = db.scalar(
                select(Provider).where(
                    Provider.slug == provider_data["slug"]
                )
            )

            if not existing_provider:
                db.add(Provider(**provider_data))

        db.commit()

    finally:
        db.close()


if __name__ == "__main__":
    seed_providers()
    print("Providers seeded successfully.")