from enum import StrEnum


class Permission(StrEnum):
    USER_READ = "users:read"
    USER_MANAGE = "users:manage"
    COMMITTEE_READ = "committees:read"
    COMMITTEE_MANAGE = "committees:manage"
    PAYMENT_READ = "payments:read"
    PAYMENT_REVIEW = "payments:review"
    SUPPORT_MANAGE = "support:manage"
    ADMIN_REVIEW = "admin:review"
    PARTNER_REPORT_READ = "partner:reports:read"


ROLE_PERMISSIONS = {
    "customer": {Permission.USER_READ},
    "organizer": {
        Permission.USER_READ,
        Permission.COMMITTEE_READ,
        Permission.COMMITTEE_MANAGE,
    },
    "admin": {
        Permission.USER_READ,
        Permission.USER_MANAGE,
        Permission.COMMITTEE_READ,
        Permission.COMMITTEE_MANAGE,
        Permission.PAYMENT_READ,
        Permission.PAYMENT_REVIEW,
        Permission.SUPPORT_MANAGE,
        Permission.ADMIN_REVIEW,
    },
    "partner": {Permission.USER_READ, Permission.PARTNER_REPORT_READ},
}


def has_permission(granted: set[str], required: Permission) -> bool:
    return required.value in granted


def role_has_permission(user_roles: list[str], required: Permission) -> bool:
    return any(required in ROLE_PERMISSIONS.get(role, set()) for role in user_roles)


def has_any_role(user_roles: list[str], allowed_roles: set[str]) -> bool:
    return bool(set(user_roles) & allowed_roles)
