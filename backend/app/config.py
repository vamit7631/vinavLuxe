from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str = "postgresql+asyncpg://postgres:postgres@localhost:5432/aiecommerce"
    secret_key: str = "DGERFRFGERFG453642$thrtbRGERG3423"
    openai_api_key: str = ""
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 60
    human_approval_threshold: float = 500.0

    class Config:
        env_file = ".env"


settings = Settings()
