from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, Field, EmailStr


class RoleCreate(BaseModel):
    title: str


class RoleResponse(BaseModel):
    role_id: int
    title: str

    class Config:
        from_attributes = True

