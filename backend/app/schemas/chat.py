from pydantic import BaseModel, Field


class ChatRequest(BaseModel):
    provider_id: int
    model: str = Field(min_length=1)
    message: str = Field(min_length=1)


class ChatResponse(BaseModel):
    response: str
    provider: str
    model: str
