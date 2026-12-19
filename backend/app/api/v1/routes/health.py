from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status

from app.core.health import storage_is_ready
from app.storage.json_store import JsonStore, get_store

router = APIRouter()


@router.get("/live", summary="Check whether the API process is running")
def live() -> dict[str, str]:
    return {"status": "ok"}


@router.get("/ready", summary="Check whether the API can access its local data file")
def ready(store: Annotated[JsonStore, Depends(get_store)]) -> dict[str, str]:
    try:
        storage_is_ready(store)
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Local data file is unavailable",
        ) from exc
    return {"status": "ready"}
