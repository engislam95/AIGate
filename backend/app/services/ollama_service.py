import httpx

OLLAMA_BASE_URL = "http://localhost:11434"


async def generate_response(message: str) -> str:
    async with httpx.AsyncClient(timeout=60.0) as client:
        response = await client.post(
            f"{OLLAMA_BASE_URL}/api/chat",
            json={
                "model": "llama3.2:latest",
                "messages": [
                    {
                        "role": "user",
                        "content": message,
                    }
                ],
                "stream": False,
            },
        )

        response.raise_for_status()

        result = response.json()

        return result["message"]["content"]
