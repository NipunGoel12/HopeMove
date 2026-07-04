from datetime import datetime, timezone

from bson import ObjectId
from fastapi import APIRouter, Depends, HTTPException, status

from app.database import get_database
from app.schemas.auth import (
    AuthResponse,
    LoginRequest,
    PatientProfileResponse,
    RegisterRequest,
    UserResponse,
)
from app.utils.auth import (
    create_access_token,
    get_current_user_id,
    hash_password,
    verify_password,
)

router = APIRouter(prefix="/api/auth", tags=["auth"])


def serialize_user(user: dict, profile: dict) -> UserResponse:
    return UserResponse(
        id=str(user["_id"]),
        email=user["email"],
        profile=PatientProfileResponse(
            full_name=profile["full_name"],
            age=profile["age"],
            gender=profile["gender"],
            phone_number=profile["phone_number"],
            email=profile["email"],
            address=profile["address"],
            paralysis_type=profile["paralysis_type"],
            affected_side=profile["affected_side"],
            diagnosis_date=profile["diagnosis_date"],
            emergency_contact_name=profile["emergency_contact_name"],
            emergency_contact_number=profile["emergency_contact_number"],
        ),
        created_at=user["created_at"],
    )


@router.post("/register", response_model=AuthResponse, status_code=status.HTTP_201_CREATED)
async def register(payload: RegisterRequest) -> AuthResponse:
    db = get_database()

    existing_user = await db.users.find_one({"email": payload.email.lower()})
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email is already registered",
        )

    now = datetime.now(timezone.utc)
    user_doc = {
        "email": payload.email.lower(),
        "hashed_password": hash_password(payload.password),
        "created_at": now,
        "updated_at": now,
    }

    user_result = await db.users.insert_one(user_doc)
    user_id = user_result.inserted_id

    profile_doc = {
        "user_id": user_id,
        "full_name": payload.full_name.strip(),
        "age": payload.age,
        "gender": payload.gender,
        "phone_number": payload.phone_number.strip(),
        "email": payload.email.lower(),
        "address": payload.address.strip(),
        "paralysis_type": payload.paralysis_type.strip(),
        "affected_side": payload.affected_side,
        "diagnosis_date": payload.diagnosis_date.isoformat(),
        "emergency_contact_name": payload.emergency_contact_name.strip(),
        "emergency_contact_number": payload.emergency_contact_number.strip(),
        "created_at": now,
        "updated_at": now,
    }

    await db.patient_profiles.insert_one(profile_doc)

    user = await db.users.find_one({"_id": user_id})
    profile = await db.patient_profiles.find_one({"user_id": user_id})

    if not user or not profile:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to create user profile",
        )

    profile["diagnosis_date"] = payload.diagnosis_date

    access_token = create_access_token(str(user_id))
    return AuthResponse(
        access_token=access_token,
        user=serialize_user(user, profile),
    )


@router.post("/login", response_model=AuthResponse)
async def login(payload: LoginRequest) -> AuthResponse:
    db = get_database()
    user = await db.users.find_one({"email": payload.email.lower()})

    if not user or not verify_password(payload.password, user["hashed_password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
        )

    profile = await db.patient_profiles.find_one({"user_id": user["_id"]})
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Patient profile not found",
        )

    from datetime import date

    profile["diagnosis_date"] = date.fromisoformat(profile["diagnosis_date"])

    access_token = create_access_token(str(user["_id"]))
    return AuthResponse(
        access_token=access_token,
        user=serialize_user(user, profile),
    )


@router.get("/me", response_model=UserResponse)
async def get_me(user_id: str = Depends(get_current_user_id)) -> UserResponse:
    db = get_database()
    user = await db.users.find_one({"_id": ObjectId(user_id)})
    profile = await db.patient_profiles.find_one({"user_id": ObjectId(user_id)})

    if not user or not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found",
        )

    from datetime import date

    profile["diagnosis_date"] = date.fromisoformat(profile["diagnosis_date"])
    return serialize_user(user, profile)
