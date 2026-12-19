"""Assign a staff role to an existing account in a local development store."""

import argparse

from app.core.config import get_settings
from app.storage.json_store import get_store


def assign(email: str, role: str, country_code: str | None, region: str | None) -> None:
    if get_settings().app_env.casefold() not in {"local", "development"}:
        raise RuntimeError("Local role assignment is disabled outside local/development")
    if role not in {"admin", "partner"}:
        raise ValueError("Role must be admin or partner")
    if role == "partner" and (not country_code or not region):
        raise ValueError("Partner role requires --country-code and --region")

    def update(data: dict) -> bool:
        user = next((row for row in data["users"] if row["email"] == email.casefold()), None)
        if user is None:
            return False
        user["roles"] = list(dict.fromkeys([*user.get("roles", []), role]))
        if role == "partner":
            user["partner_country_code"] = country_code.upper()
            user["partner_region"] = region
        return True

    if not get_store().update(update):
        raise RuntimeError(f"No local account found for {email}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("email")
    parser.add_argument("role", choices=("admin", "partner"))
    parser.add_argument("--country-code")
    parser.add_argument("--region")
    args = parser.parse_args()
    assign(args.email, args.role, args.country_code, args.region)
    print(f"Assigned {args.role} role to {args.email} in the local store.")
