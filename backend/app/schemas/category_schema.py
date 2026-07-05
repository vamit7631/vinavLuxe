from datetime import datetime
from typing import List

from pydantic import BaseModel

from app.schemas.sub_category_schema import SubCategoryResponse


class CategoryCreate(BaseModel):
    category_name: str
    category_slug: str


class CategoryResponse(BaseModel):
    category_id: int
    category_name: str
    category_slug: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class CategoryWithSubCategoriesResponse(BaseModel):
    category_id: int
    category_name: str
    category_slug: str
    created_at: datetime
    updated_at: datetime

    sub_categories: List[SubCategoryResponse] = []

    class Config:
        from_attributes = True