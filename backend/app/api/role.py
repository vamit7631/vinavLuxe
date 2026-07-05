from fastapi import APIRouter, Depends, HTTPException, status
from typing import List
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import Session
from sqlalchemy import select
from app.database import get_db
from app.models.role import Role
from app.schemas.role_schema import RoleCreate, RoleResponse
from app.auth.security import (
    get_password_hash
)

router = APIRouter(prefix="/role", tags=["Roles"])

@router.post("/create", response_model=RoleResponse)
async def register(data: RoleCreate, db: AsyncSession = Depends(get_db)):

    user = Role(
        title=data.title
    )

    db.add(user)
    await db.commit()
    await db.refresh(user)
    return user


@router.get("/list", response_model=List[RoleResponse])
async def list_all(db: Session = Depends(get_db)):
    result = await db.execute(select(Role))
    return result.scalars().all()


@router.delete("/delete/{role_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_user(user_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Role).filter(Role.id == user_id))
    role = result.scalars().first()

    if not role:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Role not found"
        )

    await db.delete(role)
    await db.commit()
    return None