from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models.category import Category
from app.models.sub_category import SubCategory

from app.schemas.sub_category_schema import (
    SubCategoryCreate,
    SubCategoryResponse
)

router = APIRouter( prefix="/sub-category", tags=["Sub Category"])


@router.post(
    "/create",
    response_model=SubCategoryResponse
)
async def create_sub_category(
    data: SubCategoryCreate,
    db: AsyncSession = Depends(get_db)
):
    category_result = await db.execute(
        select(Category).filter(
            Category.category_id == data.category_id
        )
    )

    category = category_result.scalars().first()

    if not category:
        raise HTTPException(
            status_code=404,
            detail="Category not found"
        )

    sub_category = SubCategory(
        category_id=data.category_id,
        sub_category_name=data.sub_category_name,
        sub_category_slug=data.sub_category_slug
    )

    db.add(sub_category)

    await db.commit()
    await db.refresh(sub_category)

    return sub_category


@router.get(
    "/list",
    response_model=List[SubCategoryResponse]
)
async def list_sub_categories(
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(SubCategory)
    )

    return result.scalars().all()


@router.get(
    "/{sub_category_id}",
    response_model=SubCategoryResponse
)
async def get_sub_category(
    sub_category_id: int,
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(SubCategory).filter(
            SubCategory.sub_category_id == sub_category_id
        )
    )

    sub_category = result.scalars().first()

    if not sub_category:
        raise HTTPException(
            status_code=404,
            detail="Sub Category not found"
        )

    return sub_category


@router.get(
    "/category/{category_id}",
    response_model=List[SubCategoryResponse]
)
async def get_sub_categories_by_category(
    category_id: int,
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(SubCategory).filter(
            SubCategory.category_id == category_id
        )
    )

    return result.scalars().all()


@router.delete(
    "/delete/{sub_category_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
async def delete_sub_category(
    sub_category_id: int,
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(SubCategory).filter(
            SubCategory.sub_category_id == sub_category_id
        )
    )

    sub_category = result.scalars().first()

    if not sub_category:
        raise HTTPException(
            status_code=404,
            detail="Sub Category not found"
        )

    await db.delete(sub_category)
    await db.commit()

    return None