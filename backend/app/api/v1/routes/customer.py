import time
import uuid
from decimal import Decimal, InvalidOperation
from typing import Annotated, Any

from fastapi import APIRouter, Depends, HTTPException, Query, status
from pydantic import BaseModel, Field

from app.api.v1.routes.auth import get_authenticated_context
from app.core.locations import COUNTRIES, location_options
from app.storage.json_store import JsonStore, get_store

router = APIRouter()


class ApplicationRequest(BaseModel):
    message: str | None = Field(default=None, max_length=1000)


class SupportRequest(BaseModel):
    category: str = Field(min_length=2, max_length=80)
    subject: str = Field(min_length=3, max_length=160)
    message: str = Field(min_length=10, max_length=4000)


class NotificationPreferences(BaseModel):
    in_app_enabled: bool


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
    region: str | None = Query(default=None, max_length=100),
    country_code: str | None = Query(default=None, min_length=2, max_length=2),
    frequency: str | None = Query(default=None, max_length=40),
    min_amount: Annotated[Decimal | None, Query(ge=0)] = None,
    max_amount: Annotated[Decimal | None, Query(ge=0)] = None,
    min_duration: int | None = Query(default=None, ge=1, le=60),
    max_duration: int | None = Query(default=None, ge=1, le=60),
    available_only: bool = Query(default=False),
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=12, ge=1, le=50),
) -> dict[str, Any]:
    data = customer_data(store)
    committees = [item for item in data["committees"] if item.get("status") == "published"]
    if country_code:
        selected_country = country_code.strip().upper()
        committees = [item for item in committees if item.get("country_code", "PK").upper() == selected_country]
    if region:
        normalized_region = region.strip().casefold()
        committees = [item for item in committees if str(item.get("region") or "").strip().casefold() == normalized_region]
    if query:
        normalized = query.strip().casefold()
        committees = [
            item
            for item in committees
            if normalized in item.get("name", "").casefold()
            or normalized in item.get("description", "").casefold()
            or normalized in item.get("location", "").casefold()
            or normalized in item.get("region", "").casefold()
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
    if min_amount is not None or max_amount is not None:
        def amount_matches(item: dict[str, Any]) -> bool:
            try:
                amount = Decimal(str(item.get("contribution_amount", "0")))
            except InvalidOperation:
                return False
            return (min_amount is None or amount >= min_amount) and (
                max_amount is None or amount <= max_amount
            )

        committees = [item for item in committees if amount_matches(item)]
    if min_duration is not None:
        committees = [item for item in committees if item.get("duration", 0) >= min_duration]
    if max_duration is not None:
        committees = [item for item in committees if item.get("duration", 0) <= max_duration]
    if available_only:
        committees = [item for item in committees if item.get("available_seats", 0) > 0]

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
def list_locations(
    parent_id: str = Query(min_length=2, max_length=20),
    query: str | None = Query(default=None, max_length=80),
    limit: int = Query(default=100, ge=1, le=100),
) -> list[dict[str, str]]:
    return location_options(parent_id, query or "", limit)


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
        data.setdefault("notifications", []).append({
            "id": str(uuid.uuid4()),
            "user_id": committee["organizer_id"],
            "title": "New membership request",
            "message": f"{context[1].get('display_name') or 'A member'} requested to join {committee['name']}.",
            "created_at": now,
            "read": False,
        })
        return application

    return store.update(submit)


@router.get("/me/payments")
def list_payments(
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> list[dict[str, Any]]:
    user = context[1]
    user_id = user["id"]
    data = customer_data(store)
    committees = {item.get("id"): item for item in data["committees"]}
    return [
        item
        | {
            "customer_name": user.get("display_name"),
            "customer_email": user.get("email"),
            "committee_name": committees.get(item.get("committee_id"), {}).get("name"),
        }
        for item in data["payments"]
        if item["user_id"] == user_id
    ]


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


@router.get("/me/notification-preferences")
def get_notification_preferences(
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
) -> dict[str, bool]:
    return context[1].get("notification_preferences", {"in_app_enabled": True})


@router.patch("/me/notification-preferences")
def update_notification_preferences(
    payload: NotificationPreferences,
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> dict[str, bool]:
    user_id = context[1]["id"]

    def update(data: dict[str, Any]) -> dict[str, bool]:
        user = next((item for item in data.get("users", []) if item.get("id") == user_id), None)
        if user is None:
            raise HTTPException(status_code=404, detail="Account was not found")
        preferences = {"in_app_enabled": payload.in_app_enabled}
        user["notification_preferences"] = preferences
        return preferences

    return store.update(update)


@router.get("/me/support/tickets")
def list_support_tickets(
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> list[dict[str, Any]]:
    user_id = context[1]["id"]
    data = customer_data(store)
    return [
        {key: value for key, value in item.items() if key != "internal_notes"}
        for item in data["support_tickets"]
        if item["user_id"] == user_id
    ]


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
