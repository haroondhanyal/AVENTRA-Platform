import time
import uuid
from typing import Annotated, Any

from fastapi import APIRouter, Depends, HTTPException, Query, status
from pydantic import BaseModel, Field

from app.api.v1.routes.auth import get_authenticated_context
from app.core.locations import COUNTRIES, LOCATIONS
from app.storage.json_store import JsonStore, get_store

router = APIRouter()


class ApplicationRequest(BaseModel):
    message: str | None = Field(default=None, max_length=1000)


class SupportRequest(BaseModel):
    category: str = Field(min_length=2, max_length=80)
    subject: str = Field(min_length=3, max_length=160)
    message: str = Field(min_length=10, max_length=4000)


def customer_data(store: JsonStore) -> dict[str, Any]:
    data = store.read()
    data.setdefault("committees", [])
    data.setdefault("applications", [])
    data.setdefault("support_tickets", [])
    data.setdefault("notifications", [])
    data.setdefault("payments", [])
    data.setdefault("payouts", [])
    return data


@router.get("/committees")
def list_committees(
    store: Annotated[JsonStore, Depends(get_store)],
    query: str | None = Query(default=None, max_length=100),
    location: str | None = Query(default=None, max_length=100),
    frequency: str | None = Query(default=None, max_length=40),
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=12, ge=1, le=50),
) -> dict[str, Any]:
    data = customer_data(store)
    committees = [item for item in data["committees"] if item.get("status") == "published"]
    if query:
        normalized = query.strip().casefold()
        committees = [
            item
            for item in committees
            if normalized in item.get("name", "").casefold()
            or normalized in item.get("description", "").casefold()
        ]
    if location:
        normalized_location = location.strip().casefold()
        committees = [
            item
            for item in committees
            if normalized_location in item.get("location", "").casefold()
        ]
    if frequency:
        committees = [item for item in committees if item.get("frequency") == frequency]

    total = len(committees)
    start = (page - 1) * page_size
    return {
        "items": committees[start : start + page_size],
        "page": page,
        "page_size": page_size,
        "total": total,
    }


@router.get("/countries")
def list_countries() -> list[dict[str, Any]]:
    return COUNTRIES


@router.get("/locations")
def list_locations(parent_id: str = Query(min_length=2, max_length=20)) -> list[dict[str, str]]:
    return LOCATIONS.get(parent_id.upper(), [])


@router.get("/committees/{committee_id}")
def get_committee(
    committee_id: str,
    store: Annotated[JsonStore, Depends(get_store)],
) -> dict[str, Any]:
    data = customer_data(store)
    committee = next(
        (
            item
            for item in data["committees"]
            if item["id"] == committee_id and item.get("status") == "published"
        ),
        None,
    )
    if committee is None:
        raise HTTPException(status_code=404, detail="Committee was not found")
    return committee


@router.get("/me/memberships")
def list_memberships(
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> list[dict[str, Any]]:
    user_id = context[1]["id"]
    data = customer_data(store)
    return [item for item in data["applications"] if item["user_id"] == user_id]


@router.post("/committees/{committee_id}/applications", status_code=status.HTTP_201_CREATED)
def apply_to_committee(
    committee_id: str,
    payload: ApplicationRequest,
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> dict[str, Any]:
    user_id = context[1]["id"]
    now = int(time.time())

    def submit(data: dict[str, Any]) -> dict[str, Any]:
        data.setdefault("committees", [])
        data.setdefault("applications", [])
        committee = next(
            (
                item
                for item in data["committees"]
                if item["id"] == committee_id and item.get("status") == "published"
            ),
            None,
        )
        if committee is None:
            raise HTTPException(status_code=404, detail="Committee was not found")
        exists = any(
            item["committee_id"] == committee_id and item["user_id"] == user_id
            for item in data["applications"]
        )
        if exists:
            raise HTTPException(status_code=409, detail="You already requested to join this committee")
        application = {
            "id": str(uuid.uuid4()),
            "committee_id": committee_id,
            "committee_name": committee["name"],
            "user_id": user_id,
            "status": "pending",
            "message": payload.message,
            "created_at": now,
        }
        data["applications"].append(application)
        return application

    return store.update(submit)


@router.get("/me/payments")
def list_payments(
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> list[dict[str, Any]]:
    user_id = context[1]["id"]
    data = customer_data(store)
    return [item for item in data["payments"] if item["user_id"] == user_id]


@router.get("/me/payouts")
def list_payouts(
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> list[dict[str, Any]]:
    user_id = context[1]["id"]
    data = customer_data(store)
    return [item for item in data["payouts"] if item["user_id"] == user_id]


@router.get("/me/notifications")
def list_notifications(
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> list[dict[str, Any]]:
    user_id = context[1]["id"]
    data = customer_data(store)
    return [item for item in data["notifications"] if item["user_id"] == user_id]


@router.get("/me/support/tickets")
def list_support_tickets(
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> list[dict[str, Any]]:
    user_id = context[1]["id"]
    data = customer_data(store)
    return [item for item in data["support_tickets"] if item["user_id"] == user_id]


@router.post("/support/tickets", status_code=status.HTTP_201_CREATED)
def create_support_ticket(
    payload: SupportRequest,
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> dict[str, Any]:
    ticket = {
        "id": str(uuid.uuid4()),
        "user_id": context[1]["id"],
        "category": payload.category,
        "subject": payload.subject,
        "message": payload.message,
        "status": "open",
        "created_at": int(time.time()),
    }

    def add_ticket(data: dict[str, Any]) -> dict[str, Any]:
        data.setdefault("support_tickets", []).append(ticket)
        return ticket

    return store.update(add_ticket)
