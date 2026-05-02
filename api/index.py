from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.database import engine, Base
from api.seeder import seed_skills
from api.routes.auth import router as auth_router
from api.routes.skills import router as skills_router
from api.routes.runs import router as runs_router
from api.routes.tracking import router as tracking_router
from api.routes.metrics import router as metrics_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    await seed_skills()
    yield


app = FastAPI(
    title="Affitor API",
    description="AI-powered affiliate marketing skills platform",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(skills_router)
app.include_router(runs_router)
app.include_router(tracking_router)
app.include_router(metrics_router)


@app.get("/api/health")
async def health():
    return {"status": "ok", "service": "affitor", "version": "1.0.0"}


@app.get("/api/categories")
async def categories():
    return {
        "categories": ["Research", "Content", "Optimization", "Tracking", "Compliance"]
    }
