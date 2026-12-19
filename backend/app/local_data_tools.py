"""Create and restore explicit local JSON data backups (local/dev only)."""

import argparse
import json
import os
import tempfile
from pathlib import Path
from typing import Any

from app.core.config import get_settings
from app.storage.json_store import get_store

LIST_FIELDS = (
    "users", "sessions", "login_attempts", "committees", "applications",
    "support_tickets", "notifications", "payments", "payouts", "audit_events",
    "ledger_entries",
)


def ensure_local_environment() -> None:
    if get_settings().app_env.casefold() not in {"local", "development"}:
        raise RuntimeError("Local data tools are disabled outside local/development")


def validate_data(data: Any) -> dict[str, Any]:
    if not isinstance(data, dict) or data.get("schema_version") != 1:
        raise ValueError("Backup has an unsupported data format")
    for field in LIST_FIELDS:
        data.setdefault(field, [])
        if not isinstance(data[field], list):
            raise TypeError(f"Backup field {field!r} must be a list")
    return data


def atomic_json_write(destination: Path, data: dict[str, Any], overwrite: bool) -> None:
    destination = destination.expanduser().resolve()
    destination.parent.mkdir(parents=True, exist_ok=True)
    if destination.exists() and not overwrite:
        raise FileExistsError(f"Destination already exists: {destination}; pass --overwrite to replace it")
    temporary: str | None = None
    try:
        with tempfile.NamedTemporaryFile("w", encoding="utf-8", dir=destination.parent,
                                         prefix="aventra-backup-", suffix=".tmp", delete=False) as handle:
            temporary = handle.name
            if os.name == "posix":
                os.chmod(temporary, 0o600)
            json.dump(data, handle, ensure_ascii=False, indent=2)
            handle.flush()
            os.fsync(handle.fileno())
        os.replace(temporary, destination)
    finally:
        if temporary and os.path.exists(temporary):
            os.unlink(temporary)


def backup(destination: Path, overwrite: bool = False) -> None:
    ensure_local_environment()
    atomic_json_write(destination, get_store().read(), overwrite)


def restore(source: Path, confirm: bool) -> None:
    ensure_local_environment()
    if not confirm:
        raise ValueError("Restore replaces the configured local data file; pass --confirm after making a backup")
    with source.expanduser().open(encoding="utf-8") as handle:
        data = validate_data(json.load(handle))
    atomic_json_write(get_settings().data_file, data, overwrite=True)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    backup_parser = commands.add_parser("backup", help="copy the local data file to a protected JSON backup")
    backup_parser.add_argument("destination", type=Path)
    backup_parser.add_argument("--overwrite", action="store_true")
    restore_parser = commands.add_parser("restore", help="replace local data from a validated JSON backup")
    restore_parser.add_argument("source", type=Path)
    restore_parser.add_argument("--confirm", action="store_true")
    args = parser.parse_args()
    if args.command == "backup":
        backup(args.destination, args.overwrite)
    else:
        restore(args.source, args.confirm)
    print(f"Local data {args.command} completed.")


if __name__ == "__main__":
    main()
