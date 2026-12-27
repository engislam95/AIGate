import httpx
from app.core.encryption import decrypt_api_key
from app.models.provider import Provider
from app.services.user_provider_service import get_user_provider
from sqlalchemy.orm import Session


def resolve_provider(
    db: Session,
    user_id: int,
    provider_id: int,
) -> tuple[Provider, str | None, str]:

    user_provider = get_user_provider(
        db=db,
        user_id=user_id,
        provider_id=provider_id,
    )

    if not user_provider:
        raise ValueError("Provider is not configured or inactive")

    provider = db.get(Provider, provider_id)

    if not provider or not provider.is_active:
        raise ValueError("Provider not found or inactive")

    api_key = (
        decrypt_api_key(user_provider.encrypted_api_key)
        if user_provider.encrypted_api_key
        else None
    )

    base_url = user_provider.base_url or provider.base_url

    return provider, api_key, base_url


async def call_provider(
    provider: Provider,
    api_key: str | None,
    base_url: str,
    model: str,
    message: str,
) -> tuple[str, str]:

    async with httpx.AsyncClient(timeout=120.0) as client:
        if provider.slug == "ollama":
            response = await client.post(
                f"{base_url.rstrip('/')}/api/chat",
                json={
                    "model": model,
                    "messages": [{"role": "user", "content": message}],
                    "stream": False,
                },
            )

            response.raise_for_status()
            result = response.json()

            return result["message"]["content"], model

        if not api_key:
            raise ValueError(f"{provider.name} API key is required")

        response = await client.post(
            f"{base_url.rstrip('/')}/chat/completions",
            headers={
                "Authorization": f"Bearer {api_key}",
            },
            json={
                "model": model,
                "messages": [{"role": "user", "content": message}],
            },
        )

        if response.is_error:
            print("OpenAI error:", response.status_code, response.text)

        response.raise_for_status()
        result = response.json()

        return result["choices"][0]["message"]["content"], model
