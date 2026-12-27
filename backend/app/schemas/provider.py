from pydantic import BaseModel, Field, HttpUrl


class ProviderCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    slug: str = Field(
        min_length=2,
        max_length=50,
        pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$",
    )
    base_url: HttpUrl


class ProviderResponse(BaseModel):
    id: int
    name: str
    slug: str
    base_url: str
    is_active: bool

    model_config = {
        "from_attributes": True,
    }

class UserProviderCreate(BaseModel):
    provider_id: int
    api_key: str | None = None
    base_url: HttpUrl | None = None


class UserProviderResponse(BaseModel):
    id: int
    provider_id: int
    provider_name: str
    provider_slug: str
    base_url: str | None
    is_active: bool
    model_config = {
        "from_attributes": True,
    }