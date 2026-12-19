"""Add safe, clearly labeled committee examples to a local JSON store."""

from typing import Any

from app.core.config import get_settings
from app.storage.json_store import get_store

DEMO_COMMITTEES: list[dict[str, Any]] = [
    {
        "id": "demo-pk-monthly-12",
        "name": "Community Monthly Circle",
        "description": "A sample listing for exploring the AVENTRA customer and organizer journeys. This is development data, not a financial offer.",
        "location": "Lahore, Punjab",
        "contribution_amount": "5000.00",
        "currency": "PKR",
        "frequency": "Monthly",
        "duration": 12,
        "member_capacity": 12,
        "available_seats": 8,
        "start_date": "2027-02-01",
        "contribution_due_day": 5,
        "collection_cutoff_day": 10,
        "payout_order": "rotation",
        "organizer_id": "demo-organizer",
        "organizer_name": "AVENTRA Demo Organizer",
        "organizer_verified": False,
        "terms": "Sample local-development data only. Review all risks and terms before participating. AVENTRA does not guarantee contributions or payouts.",
        "status": "published",
        "created_at": 0,
        "updated_at": 0,
    },
    {
        "id": "demo-pk-weekly-8",
        "name": "Neighborhood Weekly Circle",
        "description": "A second sample listing to try search, location, frequency, amount and availability filters.",
        "location": "Karachi, Sindh",
        "contribution_amount": "1500.00",
        "currency": "PKR",
        "frequency": "Weekly",
        "duration": 8,
        "member_capacity": 8,
        "available_seats": 3,
        "start_date": "2027-01-15",
        "contribution_due_day": 3,
        "collection_cutoff_day": 6,
        "payout_order": "organizer_defined",
        "organizer_id": "demo-organizer",
        "organizer_name": "AVENTRA Demo Organizer",
        "organizer_verified": False,
        "terms": "Sample local-development data only. Review all risks and terms before participating. AVENTRA does not guarantee contributions or payouts.",
        "status": "published",
        "created_at": 0,
        "updated_at": 0,
    },
]


def seed_demo_data() -> int:
    settings = get_settings()
    if settings.app_env.casefold() not in {"local", "development"}:
        raise RuntimeError("Demo data can only be added when APP_ENV is local or development")

    def add_missing(data: dict[str, Any]) -> int:
        existing_ids = {item.get("id") for item in data.setdefault("committees", [])}
        missing = [item for item in DEMO_COMMITTEES if item["id"] not in existing_ids]
        data["committees"].extend(missing)
        return len(missing)

    return get_store().update(add_missing)


if __name__ == "__main__":
    count = seed_demo_data()
    print(f"Added {count} local demo committee(s). Existing records were left unchanged.")
