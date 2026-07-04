from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import get_settings
from app.database import close_mongo_connection, connect_to_mongo, get_database
from app.routes import auth, progress


@asynccontextmanager
async def lifespan(_: FastAPI):
    await connect_to_mongo()
    db = get_database()
    await db.users.create_index("email", unique=True)
    await db.patient_profiles.create_index("user_id", unique=True)
    await db.exercise_progress.create_index(
        [("user_id", 1), ("day", 1), ("exercise", 1)],
        unique=True,
    )
    yield
    await close_mongo_connection()


app = FastAPI(
    title="HopeMove API",
    description="Rehabilitation platform API for paralysis and stroke patients",
    version="1.0.0",
    lifespan=lifespan,
)

settings = get_settings()
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(progress.router)


@app.get("/api/health")
async def health_check():
    return {"status": "ok", "service": "HopeMove API"}
