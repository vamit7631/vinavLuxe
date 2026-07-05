from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, Field, EmailStr


class ProductCreate(BaseModel):
    title: str
    description: Optional[str] = None
    category: str
    price: float = Field(gt=0)
    stock_quantity: int = Field(ge=0)


class ProductResponse(BaseModel):
    id: int
    name: str
    description: Optional[str]
    category: str
    price: float
    stock_quantity: int

    class Config:
        from_attributes = True

