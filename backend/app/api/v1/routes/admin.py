"""Local admin and country-partner operations for the Phase 6 MVP."""

import csv
import re
import time
import uuid
from decimal import Decimal, InvalidOperation
from io import StringIO
from typing import Annotated, Any, Literal

from fastapi import APIRouter, Depends, HTTPException, Query, Response
from pydantic import BaseModel, Field, field_validator, model_validator

from app.api.v1.routes.auth import get_authenticated_context
from app.identity.permissions import Permission, role_has_permission
from app.storage.json_store import JsonStore, get_store

router = APIRouter()


def require(user: dict[str, Any], permission: Permission) -> None:
    if not role_has_permission(user.get("roles", []), permission):
        raise HTTPException(status_code=403, detail="This account does not have access to this operation")


def audit(data: dict[str, Any], actor: dict[str, Any], action: str, target: str) -> None:
    data.setdefault("audit_events", []).append({
        "id": str(uuid.uuid4()), "actor_id": actor["id"], "action": action,
        "target_id": target, "created_at": int(time.time()),
    })


@router.get("/dashboard")
def admin_dashboard(
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> dict[str, int | bool]:
    require(context[1], Permission.ADMIN_REVIEW)
    data = store.read()
    return {
        "users": len(data.get("users", [])),
        "active_users": sum(user.get("status") == "active" for user in data.get("users", [])),
        "active_partners": sum(user.get("status") == "active" and "partner" in user.get("roles", []) for user in data.get("users", [])),
        "committees_pending_review": sum(item.get("status") == "pending_review" for item in data.get("committees", [])),
        "open_support_tickets": sum(item.get("status") == "open" for item in data.get("support_tickets", [])),
        "audit_events": len(data.get("audit_events", [])),
        "demo_data_included": any(
            item.get("demo_record")
            for key in ("committees", "applications", "support_tickets", "payments", "payouts")
            for item in data.get(key, [])
        ),
    }


@router.get("/review-queue")
def review_queue(
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> list[dict[str, Any]]:
    require(context[1], Permission.ADMIN_REVIEW)
    data = store.read()
    users = {user["id"]: user for user in data.get("users", [])}
    return [item | {"organizer_email": users.get(item.get("organizer_id"), {}).get("email", "")}
            for item in data.get("committees", []) if item.get("status") == "pending_review"]


class CommitteeDecision(BaseModel):
    status: Literal["published", "changes_requested", "rejected"]
    note: str = Field(default="", max_length=1000)

    @model_validator(mode="after")
    def require_feedback_for_non_approval(self) -> "CommitteeDecision":
        if self.status in {"changes_requested", "rejected"} and not self.note.strip():
            raise ValueError("Add a review note when requesting changes or rejecting a listing")
        return self


@router.post("/committees/{committee_id}/decision")
def committee_decision(
    committee_id: str,
    payload: CommitteeDecision,
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> dict[str, Any]:
    require(context[1], Permission.ADMIN_REVIEW)

    def decide(data: dict[str, Any]) -> dict[str, Any]:
        item = next((row for row in data.get("committees", []) if row.get("id") == committee_id), None)
        if item is None:
            raise HTTPException(status_code=404, detail="Committee was not found")
        if item.get("status") != "pending_review":
            raise HTTPException(status_code=409, detail="Only listings waiting for review can receive a decision")
        item["status"] = payload.status
        item["review_note"] = payload.note.strip()
        item["reviewed_at"] = int(time.time())
        item["updated_at"] = item["reviewed_at"]
        audit(data, context[1], f"committee.{payload.status}", committee_id)
        return item

    return store.update(decide)


@router.get("/users")
def admin_users(
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
    query: str | None = Query(default=None, max_length=100),
) -> list[dict[str, Any]]:
    require(context[1], Permission.USER_MANAGE)
    users = store.read().get("users", [])
    if query:
        normalized = query.casefold().strip()
        users = [user for user in users if normalized in user.get("email", "").casefold()
                 or normalized in (user.get("display_name") or "").casefold()]
    return [{key: user.get(key) for key in ("id", "email", "phone_number", "display_name", "status", "roles", "country_code", "province", "city", "partner_country_code", "partner_region", "created_at")}
            for user in users]


class AccountStatus(BaseModel):
    status: Literal["active", "suspended", "removed"]


class AccountRoles(BaseModel):
    roles: list[Literal["customer", "organizer", "admin", "partner"]] = Field(min_length=1, max_length=4)
    partner_country_code: str | None = Field(default=None, min_length=2, max_length=2)
    partner_region: str | None = Field(default=None, min_length=2, max_length=100)
    display_name: str | None = Field(default=None, min_length=2, max_length=160)
    phone_number: str | None = Field(default=None, min_length=8, max_length=16)
    country_code: str | None = Field(default=None, min_length=2, max_length=2)
    province: str | None = Field(default=None, min_length=2, max_length=100)
    city: str | None = Field(default=None, min_length=2, max_length=100)

    @field_validator("roles")
    @classmethod
    def unique_roles(cls, value: list[str]) -> list[str]:
        if len(value) != len(set(value)):
            raise ValueError("Choose each role once")
        return value


@router.patch("/users/{user_id}/status")
def update_user_status(
    user_id: str,
    payload: AccountStatus,
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> dict[str, Any]:
    require(context[1], Permission.USER_MANAGE)
    if user_id == context[1]["id"]:
        raise HTTPException(status_code=409, detail="You cannot change your own account status")

    def update(data: dict[str, Any]) -> dict[str, Any]:
        user = next((row for row in data.get("users", []) if row.get("id") == user_id), None)
        if user is None:
            raise HTTPException(status_code=404, detail="Account was not found")
        user["status"] = payload.status
        if payload.status != "active":
            now = int(time.time())
            for session in data.get("sessions", []):
                if session.get("user_id") == user_id:
                    session["revoked_at"] = now
        audit(data, context[1], f"user.{payload.status}", user_id)
        return {"id": user_id, "status": user["status"]}

    return store.update(update)


@router.patch("/users/{user_id}/roles")
def update_user_roles(
    user_id: str,
    payload: AccountRoles,
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> dict[str, Any]:
    require(context[1], Permission.USER_MANAGE)
    if user_id == context[1]["id"] and "admin" not in payload.roles:
        raise HTTPException(status_code=409, detail="You cannot remove your own admin role")
    if "partner" in payload.roles and not (payload.partner_country_code and payload.partner_region):
        raise HTTPException(status_code=422, detail="Partner access requires an assigned country and region")
    if payload.phone_number and not re.fullmatch(r"\+[1-9]\d{7,14}", payload.phone_number):
        raise HTTPException(status_code=422, detail="Enter a valid international phone number, such as +923001234567")
    if payload.country_code and not re.fullmatch(r"[A-Za-z]{2}", payload.country_code):
        raise HTTPException(status_code=422, detail="Choose a country from the country list")
    def update(data: dict[str, Any]) -> dict[str, Any]:
        user = next((row for row in data.get("users", []) if row.get("id") == user_id), None)
        if user is None:
            raise HTTPException(status_code=404, detail="Account was not found")
        if "admin" in user.get("roles", []) and "admin" not in payload.roles:
            remaining_admins = [row for row in data.get("users", [])
                                if row.get("id") != user_id and row.get("status") == "active"
                                and "admin" in row.get("roles", [])]
            if not remaining_admins:
                raise HTTPException(status_code=409, detail="Keep at least one active admin account")
        user["roles"] = payload.roles
        if payload.display_name is not None:
            user["display_name"] = payload.display_name.strip()
        if payload.phone_number is not None:
            duplicate = next((row for row in data.get("users", []) if row.get("id") != user_id and row.get("phone_number") == payload.phone_number), None)
            if duplicate:
                raise HTTPException(status_code=409, detail="That phone number is already assigned to another account")
            user["phone_number"] = payload.phone_number
        if payload.country_code is not None:
            user["country_code"] = payload.country_code.upper()
        if payload.province is not None:
            user["province"] = payload.province.strip()
        if payload.city is not None:
            user["city"] = payload.city.strip()
        if "partner" in payload.roles:
            user["partner_country_code"] = payload.partner_country_code.upper()
            user["partner_region"] = payload.partner_region.strip()
        else:
            user.pop("partner_country_code", None)
            user.pop("partner_region", None)
        audit(data, context[1], "user.account_updated", user_id)
        return {"id": user_id, "roles": user["roles"],
                "partner_country_code": user.get("partner_country_code"),
                "partner_region": user.get("partner_region")}

    return store.update(update)


@router.get("/support")
def admin_support(
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> list[dict[str, Any]]:
    require(context[1], Permission.SUPPORT_MANAGE)
    return store.read().get("support_tickets", [])


class SupportUpdate(BaseModel):
    status: Literal["open", "in_review", "resolved"]
    internal_note: str | None = Field(default=None, max_length=2000)


@router.patch("/support/{ticket_id}")
def update_support_ticket(
    ticket_id: str,
    payload: SupportUpdate,
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> dict[str, Any]:
    require(context[1], Permission.SUPPORT_MANAGE)

    def update(data: dict[str, Any]) -> dict[str, Any]:
        ticket = next((row for row in data.get("support_tickets", []) if row.get("id") == ticket_id), None)
        if ticket is None:
            raise HTTPException(status_code=404, detail="Support ticket was not found")
        previous = ticket.get("status", "open")
        ticket["status"] = payload.status
        ticket["updated_at"] = int(time.time())
        if payload.internal_note and payload.internal_note.strip():
            ticket.setdefault("internal_notes", []).append({
                "note": payload.internal_note.strip(),
                "author_id": context[1]["id"],
                "created_at": ticket["updated_at"],
            })
        audit(data, context[1], f"support.{previous}_to_{payload.status}", ticket_id)
        return ticket

    return store.update(update)


@router.get("/audit")
def admin_audit(
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> list[dict[str, Any]]:
    require(context[1], Permission.ADMIN_REVIEW)
    return list(reversed(store.read().get("audit_events", [])))


@router.get("/finance/summary")
def finance_summary(
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> dict[str, Any]:
    require(context[1], Permission.PAYMENT_READ)
    payments = store.read().get("payments", [])
    totals: dict[str, Decimal] = {}
    for payment in payments:
        if payment.get("status") != "successful":
            continue
        currency = payment.get("currency", "UNK")
        try:
            amount = Decimal(str(payment.get("amount", "0")))
        except InvalidOperation:
            continue
        if amount.is_finite() and amount >= 0:
            totals[currency] = totals.get(currency, Decimal(0)) + amount
    return {
        "record_count": len(payments),
        "successful_count": sum(item.get("status") == "successful" for item in payments),
        "pending_count": sum(item.get("status") == "pending" for item in payments),
        "failed_count": sum(item.get("status") == "failed" for item in payments),
        "successful_totals": {currency: format(amount, "f") for currency, amount in totals.items()},
        "live_provider_enabled": False,
    }


@router.get("/finance/payments")
def finance_payments(
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> list[dict[str, Any]]:
    require(context[1], Permission.PAYMENT_READ)
    return [{key: payment.get(key) for key in ("id", "reference", "currency", "amount", "status", "created_at", "demo_record")}
            for payment in store.read().get("payments", [])]


@router.get("/finance/export.csv", response_class=Response)
def finance_export(
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> Response:
    require(context[1], Permission.PAYMENT_READ)
    output = StringIO(newline="")
    writer = csv.writer(output)
    writer.writerow(("record_id", "reference", "currency", "amount", "status", "created_at_utc_epoch"))
    for payment in store.read().get("payments", []):
        values = [payment.get(key, "") for key in ("id", "reference", "currency", "amount", "status", "created_at")]
        safe_values = [f"'{value}" if isinstance(value, str) and value[:1] in {"=", "+", "-", "@", "\t", "\r"} else value for value in values]
        writer.writerow(safe_values)
    return Response(
        content=output.getvalue(),
        media_type="text/csv; charset=utf-8",
        headers={"Content-Disposition": "attachment; filename=aventra-payment-records.csv", "Cache-Control": "no-store"},
    )


@router.get("/partner/summary")
def partner_summary(
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
    partner_user_id: str | None = Query(default=None, min_length=1, max_length=100),
) -> dict[str, Any]:
    user = context[1]
    roles = user.get("roles", [])
    data = store.read()
    if "partner" in roles:
        partner = user
    elif "admin" in roles:
        partner = next((item for item in data.get("users", [])
                        if item.get("id") == partner_user_id
                        and item.get("status") == "active"
                        and "partner" in item.get("roles", [])), None)
        if partner is None:
            raise HTTPException(status_code=404, detail="Choose an active regional partner account")
    else:
        raise HTTPException(status_code=403, detail="Partner or admin access is required")
    country = (partner.get("partner_country_code") or "").upper()
    region_name = (partner.get("partner_region") or "").strip()
    if not country or not region_name:
        raise HTTPException(status_code=422, detail="This partner account needs an assigned country and region")
    if not re.fullmatch(r"[A-Z]{2}", country):
        raise HTTPException(status_code=422, detail="This partner account has an invalid country code")
    committees = [item for item in data.get("committees", [])
                  if item.get("country_code") == country and item.get("region") == region_name]
    committee_ids = {item["id"] for item in committees}
    users = [item for item in data.get("users", [])
             if item.get("country_code") == country and item.get("province") == region_name]
    return {
        "country_code": country,
        "region": region_name,
        "users": len(users),
        "committees": len(committees),
        "published_committees": sum(item.get("status") == "published" for item in committees),
        "pending_review": sum(item.get("status") == "pending_review" for item in committees),
        "membership_requests": sum(item.get("committee_id") in committee_ids for item in data.get("applications", [])),
        "financial_data_available": False,
        "demo_data_included": any(item.get("demo_record") for item in committees),
    }
