from fastapi import APIRouter

from app.api.v1.routes import admin, auth, customer, health, organizer

api_router = APIRouter()
api_router.include_router(health.router, prefix="/health", tags=["health"])
api_router.include_router(auth.router, prefix="/auth", tags=["authentication"])
api_router.include_router(customer.router, tags=["customer"])
api_router.include_router(organizer.router, prefix="/organizer", tags=["organizer"])
api_router.include_router(admin.router, prefix="/admin", tags=["admin and partner operations"])
