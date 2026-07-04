from datetime import datetime, timezone

from bson import ObjectId
from fastapi import APIRouter, Depends, HTTPException, status

from app.database import get_database
from app.schemas.progress import ProgressItem, ProgressSummary, ProgressUpdateRequest
from app.utils.auth import get_current_user_id

router = APIRouter(prefix="/api/progress", tags=["progress"])

TOTAL_DAYS = 30
EXERCISES_PER_DAY = 10
TOTAL_EXERCISES = TOTAL_DAYS * EXERCISES_PER_DAY


def build_progress_summary(items: list[dict]) -> ProgressSummary:
    completed_count = sum(1 for item in items if item.get("completed"))
    percentage = round((completed_count / TOTAL_EXERCISES) * 100, 1) if TOTAL_EXERCISES else 0.0

    return ProgressSummary(
        total_exercises=TOTAL_EXERCISES,
        completed_exercises=completed_count,
        progress_percentage=percentage,
        items=[
            ProgressItem(
                day=item["day"],
                exercise=item["exercise"],
                completed=item["completed"],
            )
            for item in items
        ],
    )


@router.get("", response_model=ProgressSummary)
async def get_progress(user_id: str = Depends(get_current_user_id)) -> ProgressSummary:
    db = get_database()
    cursor = db.exercise_progress.find({"user_id": ObjectId(user_id)})
    items = await cursor.to_list(length=TOTAL_EXERCISES)
    return build_progress_summary(items)


@router.post("", response_model=ProgressSummary)
async def update_progress(
    payload: ProgressUpdateRequest,
    user_id: str = Depends(get_current_user_id),
) -> ProgressSummary:
    db = get_database()
    now = datetime.now(timezone.utc)

    result = await db.exercise_progress.update_one(
        {
            "user_id": ObjectId(user_id),
            "day": payload.day,
            "exercise": payload.exercise,
        },
        {
            "$set": {
                "completed": payload.completed,
                "updated_at": now,
            },
            "$setOnInsert": {
                "user_id": ObjectId(user_id),
                "day": payload.day,
                "exercise": payload.exercise,
                "created_at": now,
            },
        },
        upsert=True,
    )

    if not result.acknowledged:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to save progress",
        )

    cursor = db.exercise_progress.find({"user_id": ObjectId(user_id)})
    items = await cursor.to_list(length=TOTAL_EXERCISES)
    return build_progress_summary(items)
