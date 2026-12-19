import copy
import json
import os
import tempfile
import threading
from collections.abc import Callable
from functools import lru_cache
from pathlib import Path
from typing import Any, TypeVar

from app.core.config import get_settings

T = TypeVar("T")


class JsonStore:
    """A small, single-process JSON store for local development."""

    def __init__(self, file_path: Path) -> None:
        self.file_path = file_path
        self.file_path.parent.mkdir(parents=True, exist_ok=True)
        self._lock = threading.RLock()

    def is_ready(self) -> bool:
        with self._lock:
            data = self._read_data()
            if not self.file_path.exists():
                self._write_data(data)
            elif not os.access(self.file_path, os.W_OK) or not os.access(
                self.file_path.parent, os.W_OK
            ):
                raise RuntimeError("Local data file is read-only")
        return True

    def read(self) -> dict[str, Any]:
        with self._lock:
            return copy.deepcopy(self._read_data())

    def update(self, operation: Callable[[dict[str, Any]], T]) -> T:
        with self._lock:
            data = self._read_data()
            result = operation(data)
            self._write_data(data)
            return copy.deepcopy(result)

    def _read_data(self) -> dict[str, Any]:
        if not self.file_path.exists():
            return {
                "schema_version": 1,
                "users": [],
                "sessions": [],
                "login_attempts": [],
                "committees": [],
                "applications": [],
                "support_tickets": [],
                "notifications": [],
                "payments": [],
                "payouts": [],
                "audit_events": [],
                "ledger_entries": [],
            }

        try:
            with self.file_path.open("r", encoding="utf-8") as file:
                data = json.load(file)
        except (OSError, json.JSONDecodeError) as exc:
            raise RuntimeError("Local data file could not be read") from exc

        if not isinstance(data, dict) or data.get("schema_version") != 1:
            raise RuntimeError("Local data file has an unsupported format")
        list_fields = (
            "users",
            "sessions",
            "login_attempts",
            "committees",
            "applications",
            "support_tickets",
            "notifications",
            "payments",
            "payouts",
            "audit_events",
            "ledger_entries",
        )
        for key in list_fields:
            data.setdefault(key, [])
        if any(not isinstance(data.get(key), list) for key in list_fields):
            raise RuntimeError("Local data file has an invalid structure")

        return data

    def _write_data(self, data: dict[str, Any]) -> None:
        temp_name = None
        try:
            with tempfile.NamedTemporaryFile(
                mode="w",
                encoding="utf-8",
                dir=self.file_path.parent,
                prefix="aventra-",
                suffix=".tmp",
                delete=False,
            ) as file:
                temp_name = file.name
                if os.name == "posix":
                    os.chmod(temp_name, 0o600)
                json.dump(data, file, separators=(",", ":"), ensure_ascii=False)
                file.flush()
                os.fsync(file.fileno())

            os.replace(temp_name, self.file_path)
        except OSError as exc:
            raise RuntimeError("Local data file could not be written") from exc
        finally:
            if temp_name and os.path.exists(temp_name):
                os.unlink(temp_name)


@lru_cache
def get_store() -> JsonStore:
    return JsonStore(get_settings().data_file)
