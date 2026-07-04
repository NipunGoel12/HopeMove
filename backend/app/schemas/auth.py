from datetime import date, datetime
from typing import Literal

from pydantic import BaseModel, EmailStr, Field, field_validator, model_validator


class RegisterRequest(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=100)
    age: int = Field(..., ge=1, le=120)
    gender: Literal["Male", "Female", "Other", "Prefer not to say"]
    phone_number: str = Field(..., min_length=7, max_length=20)
    email: EmailStr
    address: str = Field(..., min_length=5, max_length=300)
    paralysis_type: str = Field(..., min_length=2, max_length=100)
    affected_side: Literal["Left", "Right", "Both"]
    diagnosis_date: date
    emergency_contact_name: str = Field(..., min_length=2, max_length=100)
    emergency_contact_number: str = Field(..., min_length=7, max_length=20)
    password: str = Field(..., min_length=8, max_length=128)
    confirm_password: str = Field(..., min_length=8, max_length=128)

    @field_validator("diagnosis_date")
    @classmethod
    def validate_diagnosis_date(cls, value: date) -> date:
        if value > date.today():
            raise ValueError("Diagnosis date cannot be in the future")
        return value

    @model_validator(mode="after")
    def passwords_match(self) -> "RegisterRequest":
        if self.password != self.confirm_password:
            raise ValueError("Passwords do not match")
        return self


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=1)


class PatientProfileResponse(BaseModel):
    full_name: str
    age: int
    gender: str
    phone_number: str
    email: EmailStr
    address: str
    paralysis_type: str
    affected_side: str
    diagnosis_date: date
    emergency_contact_name: str
    emergency_contact_number: str


class UserResponse(BaseModel):
    id: str
    email: EmailStr
    profile: PatientProfileResponse
    created_at: datetime


class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse


class MessageResponse(BaseModel):
    message: str
