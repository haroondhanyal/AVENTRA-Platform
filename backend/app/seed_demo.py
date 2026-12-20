"""Add clearly labeled, repeatable demo records to the local JSON store."""

import time
from typing import Any

from app.core.config import get_settings
from app.storage.json_store import get_store

DEMO_TERMS = (
    "Local demonstration record only. Review all terms and risks before participating. "
    "No contribution or payout is guaranteed by AVENTRA."
)


def _demo_records(data: dict[str, Any], now: int) -> dict[str, list[dict[str, Any]]]:
    users = {user.get("email"): user for user in data.get("users", [])}
    organizer = users.get("organizer1@test.com")
    customer = users.get("haroon1@test.com")
    customer_two = users.get("haroon.sarahkhan1@test.com")
    admin = users.get("admin1@test.com")
    if not all((organizer, customer, customer_two, admin)):
        raise RuntimeError("Seed the 150 local demo accounts before seeding portal data")

    organizer_id = organizer["id"]
    customer_id = customer["id"]
    customer_two_id = customer_two["id"]
    admin_id = admin["id"]
    organizer_name = organizer.get("display_name") or "Organizer Demo 1"

    committees = [
        {
            "id": "demo-pk-monthly-12", "name": "Community Monthly Circle",
            "description": "A twelve-month community savings circle with a clear contribution calendar and rotating payout order.",
            "location": "Lahore, Punjab", "country_code": "PK", "region": "Punjab",
            "contribution_amount": "5000.00", "currency": "PKR", "frequency": "Monthly",
            "duration": 12, "member_capacity": 12, "available_seats": 10,
            "start_date": "2027-02-01", "contribution_due_day": 5, "collection_cutoff_day": 10,
            "payout_order": "rotation", "organizer_id": organizer_id, "organizer_name": organizer_name,
            "organizer_verified": False, "terms": DEMO_TERMS, "status": "published",
            "created_at": now - 86400 * 8, "updated_at": now - 86400 * 2,
        },
        {
            "id": "demo-pk-weekly-8", "name": "Neighborhood Weekly Circle",
            "description": "An eight-week local circle. Compare the weekly contribution, available seats and start date before applying.",
            "location": "Karachi, Sindh", "country_code": "PK", "region": "Sindh",
            "contribution_amount": "1500.00", "currency": "PKR", "frequency": "Weekly",
            "duration": 8, "member_capacity": 8, "available_seats": 7,
            "start_date": "2027-01-15", "contribution_due_day": 3, "collection_cutoff_day": 6,
            "payout_order": "organizer_defined", "organizer_id": organizer_id, "organizer_name": organizer_name,
            "organizer_verified": False, "terms": DEMO_TERMS, "status": "published",
            "created_at": now - 86400 * 6, "updated_at": now - 86400,
        },
        {
            "id": "demo-pk-family-6", "name": "Family Goals Circle",
            "description": "A six-cycle example listing designed for a small group with a fixed monthly contribution and published schedule.",
            "location": "Islamabad, Islamabad Capital Territory", "country_code": "PK", "region": "Islamabad Capital Territory",
            "contribution_amount": "10000.00", "currency": "PKR", "frequency": "Monthly",
            "duration": 6, "member_capacity": 6, "available_seats": 6,
            "start_date": "2027-03-01", "contribution_due_day": 10, "collection_cutoff_day": 15,
            "payout_order": "rotation", "organizer_id": organizer_id, "organizer_name": organizer_name,
            "organizer_verified": False, "terms": DEMO_TERMS, "status": "published",
            "created_at": now - 86400 * 3, "updated_at": now - 86400,
        },
        {
            "id": "demo-pk-student-10-review", "name": "Student Planning Circle",
            "description": "A sample organizer listing waiting for an operations review before it can appear in discovery.",
            "location": "Lahore, Punjab", "country_code": "PK", "region": "Punjab",
            "contribution_amount": "2500.00", "currency": "PKR", "frequency": "Monthly",
            "duration": 10, "member_capacity": 10, "available_seats": 10,
            "start_date": "2027-04-01", "contribution_due_day": 7, "collection_cutoff_day": 12,
            "payout_order": "rotation", "organizer_id": organizer_id, "organizer_name": organizer_name,
            "organizer_verified": False, "terms": DEMO_TERMS, "status": "pending_review",
            "created_at": now - 3600 * 20, "updated_at": now - 3600 * 4,
        },
        {
            "id": "demo-pk-business-9-review", "name": "Small Business Reserve Circle",
            "description": "A review-queue example with an explicit collection cutoff and nine monthly cycles.",
            "location": "Lahore, Punjab", "country_code": "PK", "region": "Punjab",
            "contribution_amount": "15000.00", "currency": "PKR", "frequency": "Monthly",
            "duration": 9, "member_capacity": 9, "available_seats": 9,
            "start_date": "2027-05-01", "contribution_due_day": 12, "collection_cutoff_day": 17,
            "payout_order": "organizer_defined", "organizer_id": organizer_id, "organizer_name": organizer_name,
            "organizer_verified": False, "terms": DEMO_TERMS, "status": "pending_review",
            "created_at": now - 3600 * 9, "updated_at": now - 3600 * 2,
        },
        {
            "id": "demo-pk-home-draft", "name": "Home Improvement Circle",
            "description": "A private draft example. Complete the schedule and terms before submitting it for review.",
            "location": "Faisalabad, Punjab", "country_code": "PK", "region": "Punjab",
            "contribution_amount": "7500.00", "currency": "PKR", "frequency": "Monthly",
            "duration": 8, "member_capacity": 8, "available_seats": 8,
            "start_date": "2027-06-01", "contribution_due_day": 8, "collection_cutoff_day": 13,
            "payout_order": "rotation", "organizer_id": organizer_id, "organizer_name": organizer_name,
            "organizer_verified": False, "terms": DEMO_TERMS, "status": "draft",
            "created_at": now - 3600 * 5, "updated_at": now - 1800,
        },
    ]

    # Clearly marked local examples make country discovery useful before real
    # organizers have published listings in more regions.
    international_samples = [
        ("gb", "GB", "London, England", "England", "GBP", "London Monthly Circle", "180.00"),
        ("ae", "AE", "Dubai, Dubai", "Dubai", "AED", "Dubai Community Circle", "750.00"),
        ("ca", "CA", "Toronto, Ontario", "Ontario", "CAD", "Toronto Neighbourhood Circle", "220.00"),
        ("us", "US", "New York, New York", "New York", "USD", "New York Shared Goals Circle", "160.00"),
        ("in", "IN", "Mumbai, Maharashtra", "Maharashtra", "INR", "Mumbai Monthly Circle", "6000.00"),
        ("bd", "BD", "Dhaka, Dhaka Division", "Dhaka Division", "BDT", "Dhaka Community Circle", "4500.00"),
        ("ng", "NG", "Lagos, Lagos State", "Lagos State", "NGN", "Lagos Savings Circle", "85000.00"),
        ("au", "AU", "Sydney, New South Wales", "New South Wales", "AUD", "Sydney Shared Progress Circle", "210.00"),
    ]
    for slug, country_code, location, region, currency, name, amount in international_samples:
        committees.append({
            "id": f"demo-{slug}-monthly-12", "name": name,
            "description": f"A local demonstration listing for {location}. Compare the schedule, contribution and terms before sending a membership request.",
            "location": location, "country_code": country_code, "region": region,
            "contribution_amount": amount, "currency": currency, "frequency": "Monthly",
            "duration": 12, "member_capacity": 12, "available_seats": 9,
            "start_date": "2027-03-01", "contribution_due_day": 5, "collection_cutoff_day": 10,
            "payout_order": "rotation", "organizer_id": organizer_id,
            "organizer_name": f"{organizer_name} · Local demo host", "organizer_verified": False,
            "terms": DEMO_TERMS, "status": "published",
            "created_at": now - 86400 * 2, "updated_at": now - 86400,
        })

    applications = [
        {"id": "demo-app-haroon-monthly", "committee_id": "demo-pk-monthly-12", "committee_name": "Community Monthly Circle", "user_id": customer_id, "status": "accepted", "message": "I reviewed the contribution schedule and would like to join.", "created_at": now - 86400 * 5, "updated_at": now - 86400 * 3},
        {"id": "demo-app-haroon-weekly", "committee_id": "demo-pk-weekly-8", "committee_name": "Neighborhood Weekly Circle", "user_id": customer_id, "status": "pending", "message": "Please share the next steps for membership review.", "created_at": now - 3600 * 17},
        {"id": "demo-app-sarah-monthly", "committee_id": "demo-pk-monthly-12", "committee_name": "Community Monthly Circle", "user_id": customer_two_id, "status": "accepted", "message": "I can meet the monthly due date.", "created_at": now - 86400 * 4, "updated_at": now - 86400 * 2},
        {"id": "demo-app-sarah-family", "committee_id": "demo-pk-family-6", "committee_name": "Family Goals Circle", "user_id": customer_two_id, "status": "pending", "message": "Please consider my membership request.", "created_at": now - 3600 * 11},
        {"id": "demo-app-customer3-weekly", "committee_id": "demo-pk-weekly-8", "committee_name": "Neighborhood Weekly Circle", "user_id": users["haroon2@test.com"]["id"], "status": "accepted", "message": "I have checked the terms and calendar.", "created_at": now - 86400 * 3, "updated_at": now - 86400},
        {"id": "demo-app-customer4-family", "committee_id": "demo-pk-family-6", "committee_name": "Family Goals Circle", "user_id": users["haroon.sarahkhan2@test.com"]["id"], "status": "rejected", "message": "Interested in the published schedule.", "created_at": now - 86400 * 2, "updated_at": now - 3600 * 8},
        {"id": "demo-app-haroon-london", "committee_id": "demo-gb-monthly-12", "committee_name": "London Monthly Circle", "user_id": customer_id, "status": "pending", "message": "I would like to learn more about the schedule.", "created_at": now - 3600 * 3},
    ]

    support_tickets = [
        {"id": "demo-support-haroon-001", "user_id": customer_id, "category": "Membership", "subject": "Question about my membership request", "message": "I submitted a request to join the weekly circle. Where can I see the organizer decision and expected start date?", "status": "open", "created_at": now - 3600 * 6, "internal_notes": []},
        {"id": "demo-support-sarah-002", "user_id": customer_two_id, "category": "Account", "subject": "Update my profile location", "message": "I moved to Islamabad and need help updating the city on my account profile.", "status": "in_review", "created_at": now - 86400, "internal_notes": [{"note": "Check profile location update flow and confirm selected city.", "author_id": admin_id, "created_at": now - 3600 * 12}]},
    ]
    payments = [
        {"id": "demo-pay-haroon-001", "user_id": customer_id, "committee_id": "demo-pk-monthly-12", "reference": "AV-PK-2612-001", "currency": "PKR", "amount": "5000.00", "status": "successful", "created_at": now - 86400 * 2},
        {"id": "demo-pay-haroon-002", "user_id": customer_id, "committee_id": "demo-pk-monthly-12", "reference": "AV-PK-2612-002", "currency": "PKR", "amount": "5000.00", "status": "pending", "created_at": now - 3600 * 5},
        {"id": "demo-pay-sarah-001", "user_id": customer_two_id, "committee_id": "demo-pk-monthly-12", "reference": "AV-PK-2612-003", "currency": "PKR", "amount": "5000.00", "status": "failed", "created_at": now - 86400},
        {"id": "demo-pay-customer3-001", "user_id": users["haroon2@test.com"]["id"], "committee_id": "demo-pk-weekly-8", "reference": "AV-PK-2612-004", "currency": "PKR", "amount": "1500.00", "status": "successful", "created_at": now - 3600 * 20},
    ]
    payouts = [
        {"id": "demo-payout-haroon-001", "user_id": customer_id, "committee_id": "demo-pk-monthly-12", "committee_name": "Community Monthly Circle", "reference": "AV-OUT-2602-001", "currency": "PKR", "amount": "60000.00", "status": "scheduled", "scheduled_for": "2027-02-05", "created_at": now - 86400},
        {"id": "demo-payout-haroon-002", "user_id": customer_id, "committee_id": "demo-pk-monthly-12", "committee_name": "Community Monthly Circle", "reference": "AV-OUT-2611-001", "currency": "PKR", "amount": "60000.00", "status": "completed", "scheduled_for": "2026-11-05", "created_at": now - 86400 * 30},
    ]
    notifications = [
        {"id": "demo-notice-haroon-001", "user_id": customer_id, "title": "Membership accepted", "message": "Your request to join Community Monthly Circle was accepted. Review the schedule before making any payment.", "created_at": now - 86400 * 3, "read": False},
        {"id": "demo-notice-haroon-002", "user_id": customer_id, "title": "Payment recorded", "message": "Payment AV-PK-2601-001 is recorded as successful in this local demo.", "created_at": now - 86400 * 2, "read": False},
        {"id": "demo-notice-haroon-003", "user_id": customer_id, "title": "Request received", "message": "Your request for Neighborhood Weekly Circle is waiting for organizer review.", "created_at": now - 3600 * 17, "read": True},
        {"id": "demo-notice-haroon-004", "user_id": customer_id, "title": "Payout schedule updated", "message": "A sample payout date is available to view. It is not a live transfer confirmation.", "created_at": now - 3600 * 8, "read": False},
    ]
    audit_events = [
        {"id": "demo-audit-001", "actor_id": admin_id, "target_id": "demo-pk-student-10-review", "action": "committee.submitted_for_review", "created_at": now - 3600 * 20},
        {"id": "demo-audit-002", "actor_id": admin_id, "target_id": "demo-support-sarah-002", "action": "support.case_opened", "created_at": now - 86400},
        {"id": "demo-audit-003", "actor_id": admin_id, "target_id": "demo-pay-haroon-001", "action": "finance.payment_recorded", "created_at": now - 86400 * 2},
    ]
    ledger_entries = [
        {"id": "demo-ledger-001", "payment_id": "demo-pay-haroon-001", "user_id": customer_id, "committee_id": "demo-pk-monthly-12", "currency": "PKR", "amount": "5000.00", "direction": "inbound", "status": "recorded", "created_at": now - 86400 * 2},
        {"id": "demo-ledger-002", "payment_id": "demo-pay-haroon-002", "user_id": customer_id, "committee_id": "demo-pk-monthly-12", "currency": "PKR", "amount": "5000.00", "direction": "inbound", "status": "pending", "created_at": now - 3600 * 5},
    ]
    return {
        "committees": committees,
        "applications": applications,
        "support_tickets": support_tickets,
        "payments": payments,
        "payouts": payouts,
        "notifications": notifications,
        "audit_events": audit_events,
        "ledger_entries": ledger_entries,
    }


def seed_demo_data() -> int:
    """Idempotently add detailed local portal examples; refuse non-local runs."""
    settings = get_settings()
    if settings.app_env.casefold() not in {"local", "development"}:
        raise RuntimeError("Demo data can only be added when APP_ENV is local or development")
    now = int(time.time())

    def add_missing(data: dict[str, Any]) -> int:
        records = _demo_records(data, now)
        count = 0
        for key, incoming in records.items():
            existing = data.setdefault(key, [])
            existing_ids = {item.get("id") for item in existing}
            for item in incoming:
                if item["id"] in existing_ids:
                    # Fixed demo IDs are seeder-owned and can be refreshed safely;
                    # user-created records use UUIDs and are never changed here.
                    if item["id"].startswith("demo-"):
                        current = next(row for row in existing if row.get("id") == item["id"])
                        current.update(item | {"demo_record": True})
                    continue
                existing.append(item | {"demo_record": True})
                existing_ids.add(item["id"])
                count += 1
        return count

    return get_store().update(add_missing)


if __name__ == "__main__":
    count = seed_demo_data()
    print(f"Added {count} new demo record(s); fixed demo examples are refreshed and user-created UUID records are left unchanged.")
