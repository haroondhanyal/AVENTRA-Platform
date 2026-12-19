from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "AVENTRA API"
    app_env: str = "local"
    data_file: Path = Path("data/aventra.json")
    session_minutes: int = 60
    refresh_token_days: int = 7
    login_max_attempts: int = 5
    login_lock_minutes: int = 15

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")


@lru_cache
def get_settings() -> Settings:
    return Settings()
