from datetime import datetime
from typing import Optional

from pydantic import BaseModel


class SubCategoryCreate(BaseModel):
    category_id: int
    sub_category_name: str
    sub_category_slug: str


class SubCategoryUpdate(BaseModel):
    sub_category_name: Optional[str] = None
    sub_category_slug: Optional[str] = None


class SubCategoryResponse(BaseModel):
    sub_category_id: int
    category_id: int
    sub_category_name: str
    sub_category_slug: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True