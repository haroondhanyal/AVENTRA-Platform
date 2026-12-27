import uuid
from pathlib import Path

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.openapi.docs import get_swagger_ui_html
from fastapi.responses import HTMLResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from starlette.exceptions import HTTPException as StarletteHTTPException

from app.api.v1.router import api_router
from app.core.config import get_settings

settings = get_settings()

app = FastAPI(
    title=settings.app_name,
    version="0.1.0",
    description="Central versioned API for AVENTRA applications.",
    docs_url=None,
)

app.mount(
    "/api-assets",
    StaticFiles(directory=Path(__file__).parent / "static"),
    name="api-assets",
)


@app.get("/docs", include_in_schema=False, response_class=HTMLResponse)
def branded_swagger_docs() -> HTMLResponse:
    page = get_swagger_ui_html(
        openapi_url=app.openapi_url or "/openapi.json",
        title="AVENTRA API · Interactive documentation",
        swagger_favicon_url="/api-assets/aventra-mark.svg",
    )
    html = page.body.decode("utf-8")
    html = html.replace(
        '<div id="swagger-ui"></div>',
        '<header class="aventra-docs-header">'
        '<img src="/api-assets/aventra-mark.svg" alt="AVENTRA logo">'
        '<span><strong>AVENTRA</strong><small>Central API · Interactive documentation</small></span>'
        '<b>OPENAPI 3</b>'
        '</header><div id="swagger-ui"></div>',
    )
    html = html.replace(
        "</head>",
        "<style>"
        "body{background:#f4f5f2!important}"
        ".aventra-docs-header{position:sticky;top:0;z-index:20;display:flex;min-height:76px;align-items:center;gap:13px;padding:10px max(22px,calc((100vw - 1280px)/2));border-bottom:3px solid #167c78;background:#101d32;color:#fff;font-family:Inter,Arial,sans-serif;box-shadow:0 7px 24px rgba(16,29,50,.12)}"
        ".aventra-docs-header img{width:46px;height:46px;flex:0 0 auto}"
        ".aventra-docs-header span{display:grid;gap:4px}"
        ".aventra-docs-header strong{font-size:15px;letter-spacing:.2em}"
        ".aventra-docs-header small{color:#c2cbd5;font-size:11px}"
        ".aventra-docs-header b{margin-left:auto;padding:7px 10px;border:1px solid rgba(216,185,120,.4);border-radius:20px;color:#e5ca89;font-size:9px;letter-spacing:.1em}"
        ".swagger-ui{max-width:1280px;margin:0 auto;padding:18px 22px 48px}"
        ".swagger-ui .topbar{display:none}"
        "@media(max-width:520px){.aventra-docs-header{min-height:66px;padding:9px 15px}.aventra-docs-header img{width:40px;height:40px}.aventra-docs-header small{font-size:9px}.swagger-ui{padding:12px 10px 32px}}"
        "</style></head>",
    )
    return HTMLResponse(html, status_code=page.status_code)


@app.middleware("http")
async def add_request_id(request: Request, call_next):
    request_id = request.headers.get("X-Request-ID")
    try:
        request.state.request_id = str(uuid.UUID(request_id)) if request_id else str(uuid.uuid4())
    except ValueError:
        request.state.request_id = str(uuid.uuid4())

    response = await call_next(request)
    response.headers["X-Request-ID"] = request.state.request_id
    return response


@app.exception_handler(StarletteHTTPException)
async def handle_http_error(request: Request, exc: StarletteHTTPException) -> JSONResponse:
    if exc.status_code == 404:
        code = "NOT_FOUND"
    elif exc.status_code == 401:
        code = "UNAUTHORIZED"
    elif exc.status_code == 403:
        code = "FORBIDDEN"
    elif exc.status_code == 409:
        code = "CONFLICT"
    elif exc.status_code == 429:
        code = "RATE_LIMITED"
    elif exc.status_code == 503:
        code = "SERVICE_UNAVAILABLE"
    elif exc.status_code >= 500:
        code = "INTERNAL_SERVER_ERROR"
    else:
        code = "HTTP_ERROR"
    message = exc.detail if isinstance(exc.detail, str) else "Request could not be completed"
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "error": {
                "code": code,
                "message": message,
                "request_id": getattr(request.state, "request_id", ""),
                "details": [],
            }
        },
    )


@app.exception_handler(RequestValidationError)
async def handle_validation_error(request: Request, exc: RequestValidationError) -> JSONResponse:
    details = [
        {"field": ".".join(str(part) for part in error["loc"]), "message": error["msg"]}
        for error in exc.errors()
    ]
    return JSONResponse(
        status_code=422,
        content={
            "error": {
                "code": "VALIDATION_ERROR",
                "message": "Request validation failed",
                "request_id": getattr(request.state, "request_id", ""),
                "details": details,
            }
        },
    )


app.include_router(api_router, prefix="/api/v1")
