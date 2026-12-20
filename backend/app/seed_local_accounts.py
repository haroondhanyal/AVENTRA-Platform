"""Create 150 repeatable AVENTRA demo accounts in the local JSON store."""

import time
import uuid

from app.core.config import get_settings
from app.identity.passwords import hash_password
from app.storage.json_store import get_store

DEMO_PASSWORD = "Admin@123"


def demo_accounts() -> list[dict[str, str]]:
    accounts: list[dict[str, str]] = []
    for role, prefix, count in (("admin", "admin", 5), ("partner", "partner", 5), ("organizer", "organizer", 10)):
        for index in range(1, count + 1):
            accounts.append({"email": f"{prefix}{index}@test.com", "role": role, "name": f"{role.title()} Demo {index}"})
    for index in range(1, 66):
        accounts.append({"email": f"haroon{index}@test.com", "role": "customer", "name": f"Haroon Customer {index}"})
        accounts.append({"email": f"haroon.sarahkhan{index}@test.com", "role": "customer", "name": f"Haroon Sarah Khan {index}"})
    return accounts


def main() -> None:
    if get_settings().app_env not in {"local", "development"}:
        raise SystemExit("Demo accounts can only be seeded in local or development mode.")
    store = get_store()
    accounts = demo_accounts()
    if len(accounts) != 150:
        raise SystemExit("Demo account count is incorrect.")
    now = int(time.time())
    created = 0
    password_hash = hash_password(DEMO_PASSWORD)

    def seed(data: dict) -> None:
        nonlocal created
        for index, account in enumerate(accounts):
            existing_user = next((user for user in data["users"] if user["email"] == account["email"]), None)
            if existing_user is not None:
                if account["role"] == "partner":
                    existing_user.setdefault("partner_country_code", "PK")
                    existing_user.setdefault("partner_region", "Punjab")
                existing_user.setdefault("country_code", "PK")
                existing_user.setdefault("province", "Punjab")
                existing_user.setdefault("city", "Lahore")
                continue
            user = {
                "id": str(uuid.uuid4()),
                "email": account["email"],
                "phone_number": f"+92300{index:07d}",
                "country_code": "PK",
                "province": "Punjab",
                "city": "Lahore",
                "password_hash": password_hash,
                "display_name": account["name"],
                "status": "active",
                "email_verified": True,
                "terms_accepted": True,
                "organizer_verified": account["role"] == "organizer",
                "roles": [account["role"]],
                "created_at": now,
            }
            if account["role"] == "partner":
                user["partner_country_code"] = "PK"
                user["partner_region"] = "Punjab"
            data["users"].append(user)
            created += 1

    store.update(seed)
    print(f"Local demo accounts ready: {len(accounts)} ({created} newly added).")
    print("Roles: 5 admin, 5 partner, 10 organizer, 130 customer.")
    print("Shared local demo password: Admin@123")


if __name__ == "__main__":
    main()
