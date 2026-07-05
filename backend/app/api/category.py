from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload
from app.database import get_db
from app.models.category import Category
from app.schemas.category_schema import (
    CategoryCreate,
    CategoryResponse,
    CategoryWithSubCategoriesResponse
)

router = APIRouter(prefix="/category", tags=["Category"])


@router.post("/create", response_model=CategoryResponse)
async def create_category(
    data: CategoryCreate,
    db: AsyncSession = Depends(get_db)
):
    category = Category(
        category_name=data.category_name,
        category_slug=data.category_slug
    )

    db.add(category)
    await db.commit()
    await db.refresh(category)

    return category


@router.get("/list", response_model=List[CategoryResponse])
async def list_categories(
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Category))
    return result.scalars().all()


@router.get("/{category_id}", response_model=CategoryResponse)
async def get_category(
    category_id: int,
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Category).filter(
            Category.category_id == category_id
        )
    )

    category = result.scalars().first()

    if not category:
        raise HTTPException(
            status_code=404,
            detail="Category not found"
        )

    return category


@router.delete(
    "/delete/{category_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
async def delete_category(
    category_id: int,
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Category).filter(
            Category.category_id == category_id
        )
    )

    category = result.scalars().first()

    if not category:
        raise HTTPException(
            status_code=404,
            detail="Category not found"
        )

    await db.delete(category)
    await db.commit()

    return None


@router.get(
    "/with-subcategories/{category_id}",
    response_model=CategoryWithSubCategoriesResponse
)
async def get_category_with_subcategories(
    category_id: int,
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Category)
        .options(
            selectinload(Category.sub_categories)
        )
        .filter(
            Category.category_id == category_id
        )
    )

    category = result.scalars().first()

    if not category:
        raise HTTPException(
            status_code=404,
            detail="Category not found"
        )

    return category