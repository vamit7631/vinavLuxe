from fastapi import APIRouter, Depends, HTTPException, status
from typing import List
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import Session
from sqlalchemy import select
from app.database import get_db
from app.models.products import Product
from app.schemas.product_schema import ProductCreate, ProductResponse
from app.auth.security import (
    get_password_hash
)

router = APIRouter(prefix="/product", tags=["Products"])

@router.post("/create", response_model=ProductResponse)
async def register(data: ProductCreate, db: AsyncSession = Depends(get_db)):
    product = Product(
        title=data.title,
        description=data.description,
        category=data.category,
        price=data.price,
        stock_quantity=data.stock_quantity
    )

    db.add(product)
    await db.commit()
    await db.refresh(product)
    return product

@router.get("/list", response_model=List[ProductResponse])
async def list_all(db: Session = Depends(get_db)):
    result = await db.execute(select(Product))
    return result.scalars().all()

@router.get("/{product_id}", response_model=ProductResponse)
def get_product(product_id: int, db: Session = Depends(get_db)):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product


@router.delete("/delete/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_user(product_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Product).filter(Product.id == product_id))
    product = result.scalars().first()

    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )

    await db.delete(product)
    await db.commit()
    return None