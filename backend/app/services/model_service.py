import httpx
from app.models.provider import Provider


async def get_provider_models(
    provider: Provider,
    base_url: str,
    api_key: str | None,
) -> list[dict]:

    async with httpx.AsyncClient(timeout=30.0) as client:
        if provider.slug == "ollama":
            response = await client.get(f"{base_url.rstrip('/')}/api/tags")

            response.raise_for_status()
            result = response.json()

            return [
                {
                    "name": model["name"],
                    "provider": provider.slug,
                }
                for model in result.get("models", [])
            ]

        if provider.slug == "openai":
            if not api_key:
                raise ValueError("OpenAI API key is required")

            response = await client.get(
                f"{base_url.rstrip('/')}/models",
                headers={
                    "Authorization": f"Bearer {api_key}",
                },
            )

            response.raise_for_status()
            result = response.json()

            return [
                {
                    "name": model["id"],
                    "provider": provider.slug,
                }
                for model in result.get("data", [])
            ]

    raise ValueError("Model listing is not supported for this provider")
