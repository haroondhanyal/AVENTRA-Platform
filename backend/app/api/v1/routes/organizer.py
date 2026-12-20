import re
import time
import uuid
from datetime import date
from decimal import Decimal, InvalidOperation
from typing import Annotated, Any, Literal

from fastapi import APIRouter, Depends, HTTPException, Query, status
from pydantic import BaseModel, Field, field_validator

from app.api.v1.routes.auth import get_authenticated_context
from app.identity.permissions import Permission, role_has_permission
from app.storage.json_store import JsonStore, get_store

router = APIRouter()


class CommitteeRequest(BaseModel):
    name: str = Field(min_length=3, max_length=120)
    description: str = Field(min_length=20, max_length=3000)
    location: str = Field(min_length=2, max_length=120)
    country_code: str = Field(default="PK", min_length=2, max_length=2)
    region: str = Field(default="", max_length=120)
    contribution_amount: str = Field(min_length=1, max_length=20)
    currency: str = Field(min_length=3, max_length=3)
    frequency: Literal["Weekly", "Bi-weekly", "Monthly"]
    duration: int = Field(ge=2, le=60)
    member_capacity: int = Field(ge=2, le=100)
    start_date: str
    contribution_due_day: int = Field(default=1, ge=1, le=28)
    collection_cutoff_day: int = Field(default=5, ge=1, le=28)
    payout_order: Literal["organizer_defined", "rotation", "random"] = "organizer_defined"
    terms: str = Field(min_length=20, max_length=4000)

    @field_validator("country_code")
    @classmethod
    def normalize_country_code(cls, value: str) -> str:
        code = value.strip().upper()
        if not re.fullmatch(r"[A-Z]{2}", code):
            raise ValueError("Choose a valid two-letter country code")
        return code

    @field_validator("region")
    @classmethod
    def clean_region(cls, value: str) -> str:
        return value.strip()

    @field_validator("collection_cutoff_day")
    @classmethod
    def validate_cutoff_day(cls, value: int, info: Any) -> int:
        due_day = info.data.get("contribution_due_day", 1)
        if value < due_day:
            raise ValueError("Collection cutoff must be on or after the contribution due day")
        return value

    @field_validator("contribution_amount")
    @classmethod
    def validate_amount(cls, value: str) -> str:
        try:
            amount = Decimal(value)
        except InvalidOperation as exc:
            raise ValueError("Enter a valid contribution amount") from exc
        if not amount.is_finite() or amount <= 0 or amount.as_tuple().exponent < -2:
            raise ValueError("Amount must be positive and use no more than two decimal places")
        return format(amount.quantize(Decimal("0.01")), "f")

    @field_validator("currency")
    @classmethod
    def normalize_currency(cls, value: str) -> str:
        currency = value.strip().upper()
        if not re.fullmatch(r"[A-Z]{3}", currency):
            raise ValueError("Use a three-letter currency code")
        return currency

    @field_validator("start_date")
    @classmethod
    def validate_date(cls, value: str) -> str:
        try:
            date.fromisoformat(value)
        except ValueError as exc:
            raise ValueError("Use a valid date in YYYY-MM-DD format") from exc
        return value


def require_organizer(user: dict[str, Any]) -> None:
    if not role_has_permission(user["roles"], Permission.COMMITTEE_MANAGE):
        raise HTTPException(status_code=403, detail="Organizer access is required")


def owned_committee(data: dict[str, Any], committee_id: str, user_id: str) -> dict[str, Any]:
    committee = next(
        (
            item
            for item in data.get("committees", [])
            if item.get("id") == committee_id and item.get("organizer_id") == user_id
        ),
        None,
    )
    if committee is None:
        raise HTTPException(status_code=404, detail="Committee was not found")
    return committee


@router.get("/me")
def organizer_profile(
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
) -> dict[str, Any]:
    require_organizer(context[1])
    user = context[1]
    return {
        "id": user["id"],
        "display_name": user.get("display_name"),
        "email": user["email"],
        "verified": user.get("organizer_verified", False),
        "organization_name": user.get("organization_name", ""),
        "contact_phone": user.get("contact_phone", ""),
    }


class OrganizerProfileUpdate(BaseModel):
    display_name: str | None = Field(default=None, min_length=2, max_length=160)
    organization_name: str | None = Field(default=None, max_length=160)
    contact_phone: str | None = Field(default=None, max_length=32)


@router.patch("/me")
def update_organizer_profile(
    payload: OrganizerProfileUpdate,
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> dict[str, Any]:
    require_organizer(context[1])
    changes = payload.model_dump(exclude_unset=True)

    def update(data: dict[str, Any]) -> dict[str, Any]:
        user = next((item for item in data.get("users", []) if item.get("id") == context[1]["id"]), None)
        if user is None:
            raise HTTPException(status_code=404, detail="Organizer account was not found")
        for key, value in changes.items():
            user[key] = value.strip() if isinstance(value, str) else value
        return {
            "id": user["id"],
            "display_name": user.get("display_name"),
            "email": user["email"],
            "verified": user.get("organizer_verified", False),
            "organization_name": user.get("organization_name", ""),
            "contact_phone": user.get("contact_phone", ""),
        }

    return store.update(update)


@router.get("/dashboard")
def organizer_dashboard(
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> dict[str, Any]:
    require_organizer(context[1])
    data = store.read()
    owned = [item for item in data.get("committees", []) if item.get("organizer_id") == context[1]["id"]]
    owned_ids = {item["id"] for item in owned}
    applications = [item for item in data.get("applications", []) if item.get("committee_id") in owned_ids]
    accepted = sum(item.get("status") == "accepted" for item in applications)
    recent = [
        {"id": item["id"], "kind": "committee", "label": item["name"], "status": item["status"], "created_at": item.get("updated_at", item.get("created_at", 0))}
        for item in owned
    ] + [
        {"id": item["id"], "kind": "application", "label": item.get("committee_name", "Membership request"), "status": item["status"], "created_at": item.get("created_at", 0)}
        for item in applications
    ]
    return {
        "total_committees": len(owned),
        "active_committees": sum(item.get("status") == "published" for item in owned),
        "completed_committees": sum(item.get("status") == "completed" for item in owned),
        "draft_committees": sum(item.get("status") in {"draft", "changes_requested"} for item in owned),
        "pending_review": sum(item.get("status") == "pending_review" for item in owned),
        "total_members": accepted,
        "pending_applications": sum(item.get("status") == "pending" for item in applications),
        "recent_activity": sorted(recent, key=lambda item: item["created_at"], reverse=True)[:8],
        "financial_reporting_available": False,
    }


@router.get("/committees")
def list_organizer_committees(
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> list[dict[str, Any]]:
    require_organizer(context[1])
    data = store.read()
    return [item for item in data.get("committees", []) if item.get("organizer_id") == context[1]["id"]]


@router.post("/committees", status_code=status.HTTP_201_CREATED)
def create_committee(
    payload: CommitteeRequest,
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> dict[str, Any]:
    require_organizer(context[1])
    organizer = context[1]
    now = int(time.time())
    committee = payload.model_dump() | {
        "id": str(uuid.uuid4()),
        "organizer_id": organizer["id"],
        "country_code": payload.country_code,
        "region": payload.region or organizer.get("province"),
        "organizer_name": organizer.get("display_name") or "Organizer",
        "organizer_verified": organizer.get("organizer_verified", False),
        "available_seats": payload.member_capacity,
        "status": "draft",
        "created_at": now,
        "updated_at": now,
    }

    def save(data: dict[str, Any]) -> dict[str, Any]:
        data.setdefault("committees", []).append(committee)
        return committee

    return store.update(save)


@router.put("/committees/{committee_id}")
def update_committee(
    committee_id: str,
    payload: CommitteeRequest,
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> dict[str, Any]:
    require_organizer(context[1])

    def update(data: dict[str, Any]) -> dict[str, Any]:
        committee = owned_committee(data, committee_id, context[1]["id"])
        if committee.get("status") not in {"draft", "changes_requested"}:
            raise HTTPException(status_code=409, detail="Only drafts or returned committees can be edited")
        committee.update(payload.model_dump())
        committee["updated_at"] = int(time.time())
        return committee

    return store.update(update)


@router.post("/committees/{committee_id}/submit")
def submit_committee(
    committee_id: str,
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> dict[str, Any]:
    require_organizer(context[1])

    def submit(data: dict[str, Any]) -> dict[str, Any]:
        committee = owned_committee(data, committee_id, context[1]["id"])
        if committee.get("status") not in {"draft", "changes_requested"}:
            raise HTTPException(status_code=409, detail="This committee cannot be submitted again")
        committee["status"] = "pending_review"
        committee["updated_at"] = int(time.time())
        return committee

    return store.update(submit)


@router.get("/committees/{committee_id}/applications")
def list_applications(
    committee_id: str,
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> list[dict[str, Any]]:
    require_organizer(context[1])
    data = store.read()
    owned_committee(data, committee_id, context[1]["id"])
    users = {item["id"]: item for item in data.get("users", [])}
    applications = [item for item in data.get("applications", []) if item.get("committee_id") == committee_id]
    return [
        item | {"applicant_name": users.get(item.get("user_id"), {}).get("display_name") or "AVENTRA member"}
        for item in applications
    ]


class ApplicationDecision(BaseModel):
    status: Literal["accepted", "rejected"]


@router.patch("/applications/{application_id}")
def decide_application(
    application_id: str,
    payload: ApplicationDecision,
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> dict[str, Any]:
    require_organizer(context[1])

    def decide(data: dict[str, Any]) -> dict[str, Any]:
        application = next(
            (item for item in data.get("applications", []) if item.get("id") == application_id),
            None,
        )
        if application is None:
            raise HTTPException(status_code=404, detail="Membership request was not found")
        committee = owned_committee(data, application["committee_id"], context[1]["id"])
        if committee.get("status") != "published":
            raise HTTPException(status_code=409, detail="Review requests after the committee is published")
        if application.get("status") != "pending":
            raise HTTPException(status_code=409, detail="This request already has a decision")
        accepted_count = sum(
            item.get("committee_id") == committee["id"] and item.get("status") == "accepted"
            for item in data.get("applications", [])
        )
        if payload.status == "accepted" and accepted_count >= committee["member_capacity"]:
            raise HTTPException(status_code=409, detail="This committee has no available places")
        application["status"] = payload.status
        application["updated_at"] = int(time.time())
        committee["available_seats"] = max(0, committee["member_capacity"] - accepted_count - (payload.status == "accepted"))
        applicant = next((user for user in data.get("users", []) if user.get("id") == application.get("user_id")), {})
        decision_text = "accepted" if payload.status == "accepted" else "declined"
        data.setdefault("notifications", []).append({
            "id": str(uuid.uuid4()),
            "user_id": application["user_id"],
            "title": f"Membership request {decision_text}",
            "message": f"Your request to join {committee['name']} was {decision_text} by the organizer.",
            "created_at": application["updated_at"],
            "read": False,
        })
        return application | {"applicant_name": applicant.get("display_name") or "AVENTRA member"}

    return store.update(decide)


@router.get("/applications")
def list_all_applications(
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
    status_filter: str | None = Query(default=None, alias="status"),
) -> list[dict[str, Any]]:
    require_organizer(context[1])
    data = store.read()
    owned = {item["id"] for item in data.get("committees", []) if item.get("organizer_id") == context[1]["id"]}
    users = {item["id"]: item for item in data.get("users", [])}
    records = [item for item in data.get("applications", []) if item.get("committee_id") in owned]
    if status_filter:
        records = [item for item in records if item.get("status") == status_filter]
    return [
        item | {"applicant_name": users.get(item.get("user_id"), {}).get("display_name") or "AVENTRA member"}
        for item in records
    ]
