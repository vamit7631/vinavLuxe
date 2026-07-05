from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, Field, EmailStr


class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6)
    role_id: int = Field(default=1)
    firstname: str
    lastname: str


class UserResponse(BaseModel):
    id: int
    email: str
    firstname: str
    lastname: str
    is_active: bool
    role_id: int

    class Config:
        from_attributes = True



class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str