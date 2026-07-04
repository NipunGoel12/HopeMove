from pydantic import BaseModel, Field


class ProgressItem(BaseModel):
    day: int = Field(..., ge=1, le=30)
    exercise: int = Field(..., ge=1, le=10)
    completed: bool


class ProgressUpdateRequest(BaseModel):
    day: int = Field(..., ge=1, le=30)
    exercise: int = Field(..., ge=1, le=10)
    completed: bool


class ProgressSummary(BaseModel):
    total_exercises: int
    completed_exercises: int
    progress_percentage: float
    items: list[ProgressItem]
