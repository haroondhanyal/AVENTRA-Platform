from fastapi import APIRouter

from app.api.v1.routes import auth, customer, health

api_router = APIRouter()
api_router.include_router(health.router, prefix="/health", tags=["health"])
api_router.include_router(auth.router, prefix="/auth", tags=["authentication"])
api_router.include_router(customer.router, tags=["customer"])
