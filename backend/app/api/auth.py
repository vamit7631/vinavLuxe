from fastapi import APIRouter, Depends, HTTPException, status
from typing import List
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import Session
from sqlalchemy import select
from app.database import get_db
from app.models.user import User
from app.schemas.user_schema import UserCreate, UserResponse, LoginRequest, TokenResponse
from app.auth.security import (
    get_password_hash,
    verify_password,
    create_access_token,
    get_current_user
)

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/create", response_model=UserResponse)
async def register(data: UserCreate, db: AsyncSession = Depends(get_db)):
    email_exist = await exist_email(data.email, db)

    if email_exist:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )

    user = User(
        firstname=data.firstname,
        lastname=data.lastname,
        email=data.email,
        hashed_password=get_password_hash(data.password),
        role_id=data.role_id
    )

    db.add(user)
    await db.commit()
    await db.refresh(user)
    return user


@router.get("/list", response_model=List[UserResponse])
async def list_all(db: Session = Depends(get_db)):
    result = await db.execute(select(User))
    return result.scalars().all()

@router.delete("/delete/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_user(user_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).filter(User.id == user_id))
    user = result.scalars().first()

    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )

    await db.delete(user)
    await db.commit()
    return None


@router.post( "/login", response_model=TokenResponse)
async def login(
    data: LoginRequest,
    db: AsyncSession = Depends(get_db)
):

    result = await db.execute(
        select(User).filter(
            User.email == data.email
        )
    )

    user = result.scalars().first()

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    if not verify_password(
        data.password,
        user.hashed_password
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    access_token = create_access_token(
        data={
            "sub": str(user.id),  # use user.id if your PK is id
            "email": user.email,
            "role_id": user.role_id
        }
    )

    return {
        "access_token": access_token,
        "token_type": "bearer"
    }


@router.get("/me")
async def get_profile(
    current_user: User = Depends(get_current_user)
):
    return current_user

async def exist_email(email, db: AsyncSession):
    result = await db.execute(select(User).filter(User.email == email))
    return result.scalars().first()
