import hashlib
import re
import secrets
import time
import uuid
from typing import Annotated, Any, Literal

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel, Field, field_validator

from app.core.config import get_settings
from app.core.locations import COUNTRIES, country_has_location, get_country
from app.identity.passwords import hash_password, verify_password
from app.identity.permissions import Permission, role_has_permission
from app.storage.json_store import JsonStore, get_store

router = APIRouter()
bearer_scheme = HTTPBearer(auto_error=False)
DUMMY_PASSWORD_HASH = hash_password(secrets.token_urlsafe(24))


class RegisterRequest(BaseModel):
    email: str
    phone_number: str | None = None
    password: str = Field(min_length=12, max_length=128)
    display_name: str | None = Field(default=None, max_length=160)
    terms_accepted: Literal[True]

    @field_validator("email")
    @classmethod
    def normalize_email(cls, value: str) -> str:
        email = value.strip().lower()
        if len(email) > 320 or not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email):
            raise ValueError("Enter a valid email address")
        return email

    @field_validator("phone_number")
    @classmethod
    def normalize_phone(cls, value: str | None) -> str | None:
        if value is None:
            return None
        phone = re.sub(r"[\s()-]", "", value)
        if not re.fullmatch(r"\+[1-9]\d{7,14}", phone):
            raise ValueError("Enter a phone number with its country code")
        return phone


class LoginRequest(BaseModel):
    email: str
    password: str = Field(min_length=1, max_length=128)

    @field_validator("email")
    @classmethod
    def normalize_email(cls, value: str) -> str:
        identifier = value.strip().lower()
        if len(identifier) <= 320 and re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", identifier):
            return identifier
        phone = re.sub(r"[\s()-]", "", identifier)
        if re.fullmatch(r"\+[1-9]\d{7,14}", phone):
            return phone
        raise ValueError("Enter a valid email or phone number with country code")


class RefreshRequest(BaseModel):
    refresh_token: str = Field(min_length=32, max_length=256)


class PasswordRecoveryRequest(BaseModel):
    email: str

    @field_validator("email")
    @classmethod
    def normalize_email(cls, value: str) -> str:
        email = value.strip().lower()
        if len(email) > 320 or not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email):
            raise ValueError("Enter a valid email address")
        return email


class PasswordRecoveryConfirm(BaseModel):
    email: str
    code: str = Field(min_length=6, max_length=6, pattern=r"^\d{6}$")
    new_password: str = Field(min_length=12, max_length=128)

    @field_validator("email")
    @classmethod
    def normalize_email(cls, value: str) -> str:
        return PasswordRecoveryRequest.normalize_email(value)


class ProfileUpdateRequest(BaseModel):
    display_name: str = Field(min_length=2, max_length=160)
    phone_number: str | None = None
    country_code: str = Field(min_length=2, max_length=2)
    province: str = Field(min_length=2, max_length=100)
    city: str = Field(min_length=2, max_length=100)
    preferred_language: str = Field(default="en", min_length=2, max_length=12)
    avatar_style: Literal["initials", "sparkles", "sun", "leaf", "star", "moon", "shield", "heart", "compass", "gem", "flower", "mountain"] = "initials"

    @field_validator("phone_number")
    @classmethod
    def normalize_profile_phone(cls, value: str | None) -> str | None:
        if value is None or not value.strip():
            return None
        phone = re.sub(r"[\s()-]", "", value)
        if not re.fullmatch(r"\+[1-9]\d{7,14}", phone):
            raise ValueError("Enter a phone number with country calling code, such as +923001234567")
        return phone


class PasswordChangeRequest(BaseModel):
    current_password: str = Field(min_length=1, max_length=128)
    new_password: str = Field(min_length=12, max_length=128)


class UserResponse(BaseModel):
    id: str
    email: str
    phone_number: str | None = None
    display_name: str | None
    status: str
    email_verified: bool
    roles: list[str]
    country_code: str | None = None
    province: str | None = None
    city: str | None = None
    avatar_style: str = "initials"
    preferred_language: str = "en"
    organizer_verified: bool = False
    partner_country_code: str | None = None
    partner_region: str | None = None


class AuthResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    expires_in: int
    user: UserResponse


def token_hash(token: str) -> str:
    return hashlib.sha256(token.encode("utf-8")).hexdigest()


def public_user(user: dict[str, Any]) -> UserResponse:
    return UserResponse(
        id=user["id"],
        email=user["email"],
        phone_number=user.get("phone_number"),
        display_name=user.get("display_name"),
        status=user["status"],
        email_verified=user["email_verified"],
        roles=user["roles"],
        country_code=user.get("country_code"),
        province=user.get("province"),
        city=user.get("city"),
        avatar_style=user.get("avatar_style", "initials"),
        preferred_language=user.get("preferred_language", "en"),
        organizer_verified=user.get("organizer_verified", False),
        partner_country_code=user.get("partner_country_code"),
        partner_region=user.get("partner_region"),
    )


def create_session(user: dict[str, Any]) -> tuple[dict[str, Any], str, str]:
    settings = get_settings()
    now = int(time.time())
    access_token = secrets.token_urlsafe(32)
    refresh_token = secrets.token_urlsafe(32)
    session = {
        "id": str(uuid.uuid4()),
        "user_id": user["id"],
        "access_token_hash": token_hash(access_token),
        "refresh_token_hash": token_hash(refresh_token),
        "access_expires_at": now + settings.session_minutes * 60,
        "refresh_expires_at": now + settings.refresh_token_days * 24 * 60 * 60,
        "revoked_at": None,
        "created_at": now,
    }
    return session, access_token, refresh_token


def auth_response(
    user: dict[str, Any], access_token: str, refresh_token: str
) -> AuthResponse:
    return AuthResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        expires_in=get_settings().session_minutes * 60,
        user=public_user(user),
    )


def find_active_session(
    data: dict[str, Any], token_field: str, token: str, expiry_field: str
) -> dict[str, Any] | None:
    hashed_token = token_hash(token)
    now = int(time.time())
    for session in data["sessions"]:
        if (
            secrets.compare_digest(session[token_field], hashed_token)
            and session["revoked_at"] is None
            and session[expiry_field] > now
        ):
            return session
    return None


def get_authenticated_context(
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer_scheme)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> tuple[dict[str, Any], dict[str, Any]]:
    if credentials is None or credentials.scheme.lower() != "bearer":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Sign in to continue",
            headers={"WWW-Authenticate": "Bearer"},
        )

    data = store.read()
    session = find_active_session(
        data, "access_token_hash", credentials.credentials, "access_expires_at"
    )
    if session is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Session is invalid or expired",
            headers={"WWW-Authenticate": "Bearer"},
        )

    user = next((item for item in data["users"] if item["id"] == session["user_id"]), None)
    if user is None or user["status"] != "active":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Account is unavailable",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return session, user


@router.post("/register", response_model=AuthResponse, status_code=status.HTTP_201_CREATED)
def register(
    payload: RegisterRequest,
    store: Annotated[JsonStore, Depends(get_store)],
) -> AuthResponse:
    now = int(time.time())
    user = {
        "id": str(uuid.uuid4()),
        "email": payload.email,
        "phone_number": payload.phone_number,
        "password_hash": hash_password(payload.password),
        "display_name": payload.display_name.strip() if payload.display_name else None,
        "status": "active",
        "email_verified": False,
        "terms_accepted": True,
        "roles": ["customer"],
        "created_at": now,
    }
    session, access_token, refresh_token = create_session(user)

    def add_user(data: dict[str, Any]) -> bool:
        if any(item["email"] == payload.email or (payload.phone_number and item.get("phone_number") == payload.phone_number) for item in data["users"]):
            return False
        data["users"].append(user)
        data["sessions"].append(session)
        return True

    if not store.update(add_user):
        raise HTTPException(status_code=409, detail="An account with this email or phone number already exists")

    return auth_response(user, access_token, refresh_token)


@router.post("/register-organizer", response_model=AuthResponse, status_code=status.HTTP_201_CREATED)
def register_organizer(
    payload: RegisterRequest,
    store: Annotated[JsonStore, Depends(get_store)],
) -> AuthResponse:
    """Create a local organizer account; all new committees still require review."""
    now = int(time.time())
    user = {
        "id": str(uuid.uuid4()),
        "email": payload.email,
        "phone_number": payload.phone_number,
        "password_hash": hash_password(payload.password),
        "display_name": payload.display_name.strip() if payload.display_name else None,
        "status": "active",
        "email_verified": False,
        "terms_accepted": True,
        "organizer_verified": False,
        "roles": ["organizer"],
        "created_at": now,
    }
    session, access_token, refresh_token = create_session(user)

    def add_user(data: dict[str, Any]) -> bool:
        if any(item["email"] == payload.email or (payload.phone_number and item.get("phone_number") == payload.phone_number) for item in data["users"]):
            return False
        data["users"].append(user)
        data["sessions"].append(session)
        return True

    if not store.update(add_user):
        raise HTTPException(status_code=409, detail="An account with this email or phone number already exists")
    return auth_response(user, access_token, refresh_token)


@router.post("/login", response_model=AuthResponse)
def login(
    payload: LoginRequest,
    store: Annotated[JsonStore, Depends(get_store)],
) -> AuthResponse:
    now = int(time.time())
    settings = get_settings()
    session_data: dict[str, Any] = {}
    issued_tokens: dict[str, str] = {}

    def check_credentials(data: dict[str, Any]) -> str:
        window_start = now - settings.login_lock_minutes * 60
        recent_failures = [
            item
            for item in data["login_attempts"]
            if item["email"] == payload.email and item["at"] > window_start
        ]
        data["login_attempts"] = [
            item for item in data["login_attempts"] if item["at"] > window_start
        ]
        if len(recent_failures) >= settings.login_max_attempts:
            return "locked"

        user = next((item for item in data["users"] if item["email"] == payload.email or item.get("phone_number") == payload.email), None)
        password_hash = user["password_hash"] if user else DUMMY_PASSWORD_HASH
        password_matches = verify_password(payload.password, password_hash)

        if user is None or not password_matches or user["status"] != "active":
            data["login_attempts"].append({"email": payload.email, "at": now})
            return "invalid"

        data["login_attempts"] = [
            item for item in data["login_attempts"] if item["email"] != payload.email
        ]
        session, access_token, refresh_token = create_session(user)
        data["sessions"].append(session)
        session_data.update(user=user)
        issued_tokens.update(access=access_token, refresh=refresh_token)
        return "ok"

    result = store.update(check_credentials)
    if result == "locked":
        raise HTTPException(status_code=429, detail="Too many sign-in attempts; try again later")
    if result != "ok":
        raise HTTPException(status_code=401, detail="Email or password is incorrect")

    return auth_response(session_data["user"], issued_tokens["access"], issued_tokens["refresh"])


@router.post("/password-recovery/request")
def request_password_recovery(
    payload: PasswordRecoveryRequest,
    store: Annotated[JsonStore, Depends(get_store)],
) -> dict[str, Any]:
    if get_settings().app_env not in {"local", "development"}:
        raise HTTPException(status_code=503, detail="Password recovery email is not configured")
    code = f"{secrets.randbelow(1_000_000):06d}"
    expires = int(time.time()) + 600

    def save_code(data: dict[str, Any]) -> None:
        user = next((item for item in data["users"] if item["email"] == payload.email), None)
        data.setdefault("password_reset_codes", []).append({
            "email": payload.email,
            "user_id": user["id"] if user else None,
            "code_hash": token_hash(code),
            "expires_at": expires,
            "attempts": 0,
            "used_at": None,
        })

    store.update(save_code)
    return {"message": "If the account exists, a reset code is ready.", "development_code": code}


@router.post("/password-recovery/confirm")
def confirm_password_recovery(
    payload: PasswordRecoveryConfirm,
    store: Annotated[JsonStore, Depends(get_store)],
) -> dict[str, str]:
    if get_settings().app_env not in {"local", "development"}:
        raise HTTPException(status_code=503, detail="Password recovery email is not configured")
    now = int(time.time())
    result = store.update(lambda data: _apply_password_reset(data, payload, now))
    if not result:
        raise HTTPException(status_code=400, detail="Reset code is invalid or expired")
    return {"message": "Password updated. You can now sign in."}


def _apply_password_reset(data: dict[str, Any], payload: PasswordRecoveryConfirm, now: int) -> bool:
    codes = data.setdefault("password_reset_codes", [])
    record = next((item for item in reversed(codes) if item["email"] == payload.email and item["used_at"] is None and item["expires_at"] > now), None)
    if record is None or record.get("attempts", 0) >= 5:
        return False
    if not secrets.compare_digest(record["code_hash"], token_hash(payload.code)):
        record["attempts"] = record.get("attempts", 0) + 1
        return False
    user = next((item for item in data["users"] if item["id"] == record["user_id"]), None)
    if user is None:
        record["used_at"] = now
        return False
    user["password_hash"] = hash_password(payload.new_password)
    record["used_at"] = now
    for session in data["sessions"]:
        if session["user_id"] == user["id"] and session["revoked_at"] is None:
            session["revoked_at"] = now
    return True


@router.post("/refresh", response_model=AuthResponse)
def refresh(
    payload: RefreshRequest,
    store: Annotated[JsonStore, Depends(get_store)],
) -> AuthResponse:
    result: dict[str, Any] = {}
    now = int(time.time())

    def rotate_session(data: dict[str, Any]) -> bool:
        session = find_active_session(
            data, "refresh_token_hash", payload.refresh_token, "refresh_expires_at"
        )
        if session is None:
            return False
        user = next((item for item in data["users"] if item["id"] == session["user_id"]), None)
        if user is None or user["status"] != "active":
            return False

        access_token = secrets.token_urlsafe(32)
        refresh_token = secrets.token_urlsafe(32)
        session["access_token_hash"] = token_hash(access_token)
        session["refresh_token_hash"] = token_hash(refresh_token)
        session["access_expires_at"] = now + get_settings().session_minutes * 60
        session["refresh_expires_at"] = now + get_settings().refresh_token_days * 24 * 60 * 60
        result.update(user=user, access=access_token, refresh=refresh_token)
        return True

    if not store.update(rotate_session):
        raise HTTPException(status_code=401, detail="Refresh token is invalid or expired")
    return auth_response(result["user"], result["access"], result["refresh"])


@router.post("/logout", status_code=status.HTTP_204_NO_CONTENT)
def logout(
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> None:
    session_id = context[0]["id"]
    now = int(time.time())

    def revoke(data: dict[str, Any]) -> None:
        for session in data["sessions"]:
            if session["id"] == session_id:
                session["revoked_at"] = now
                break

    store.update(revoke)


@router.get("/me", response_model=UserResponse)
def me(
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
) -> UserResponse:
    if not role_has_permission(context[1]["roles"], Permission.USER_READ):
        raise HTTPException(status_code=403, detail="You do not have permission to view this profile")
    return public_user(context[1])


@router.patch("/me", response_model=UserResponse)
def update_me(
    payload: ProfileUpdateRequest,
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> UserResponse:
    user_id = context[1]["id"]
    country_code = payload.country_code.strip().upper()
    if not any(country["code"] == country_code for country in COUNTRIES):
        raise HTTPException(status_code=422, detail="Choose a supported country")
    if get_country(country_code) is None or not country_has_location(country_code, payload.province, payload.city):
        raise HTTPException(status_code=422, detail="Choose a country, region, and city from the available lists")

    def update_profile(data: dict[str, Any]) -> dict[str, Any] | None:
        user = next((item for item in data["users"] if item["id"] == user_id), None)
        if user is None:
            return None
        if payload.phone_number and any(item["id"] != user_id and item.get("phone_number") == payload.phone_number for item in data["users"]):
            raise HTTPException(status_code=409, detail="That phone number is already linked to another account")
        user.update(payload.model_dump(exclude_unset=True) | {"country_code": country_code})
        return user

    updated_user = store.update(update_profile)
    if updated_user is None:
        raise HTTPException(status_code=404, detail="Account was not found")
    return public_user(updated_user)


@router.post("/me/password")
def change_password(
    payload: PasswordChangeRequest,
    context: Annotated[tuple[dict[str, Any], dict[str, Any]], Depends(get_authenticated_context)],
    store: Annotated[JsonStore, Depends(get_store)],
) -> dict[str, str]:
    user_id = context[1]["id"]
    current_session_id = context[0]["id"]
    user_password_hash = context[1]["password_hash"]
    if not verify_password(payload.current_password, user_password_hash):
        raise HTTPException(status_code=400, detail="Current password is incorrect")
    if verify_password(payload.new_password, user_password_hash):
        raise HTTPException(status_code=400, detail="Choose a new password that is different from the current one")
    now = int(time.time())

    def update_password(data: dict[str, Any]) -> None:
        user = next((item for item in data.get("users", []) if item.get("id") == user_id), None)
        if user is None:
            raise HTTPException(status_code=404, detail="Account was not found")
        user["password_hash"] = hash_password(payload.new_password)
        for session in data.get("sessions", []):
            if session.get("user_id") == user_id and session.get("id") != current_session_id and session.get("revoked_at") is None:
                session["revoked_at"] = now
        data.setdefault("notifications", []).append({
            "id": str(uuid.uuid4()),
            "user_id": user_id,
            "title": "Password changed",
            "message": "Your AVENTRA password was updated. Other active sessions were signed out.",
            "created_at": now,
            "read": False,
        })

    store.update(update_password)
    return {"message": "Password changed. Other active sessions were signed out."}
