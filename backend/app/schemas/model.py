from pydantic import BaseModel


class ModelResponse(BaseModel):
    name: str
    provider: str
