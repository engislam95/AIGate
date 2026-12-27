from app.api.dependencies import get_current_user
from app.core.security import create_access_token, verify_password
from app.db.session import get_db
from app.models.user import User
from app.schemas.user import (
    TokenResponse,
    UserCreate,
    UserLogin,
    UserResponse,
)
from app.services.user_service import create_user, get_user_by_email
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

router = APIRouter(
    prefix="/api/v1/auth",
    tags=["Authentication"],
)


@router.get("/me")
async def get_me(user: User = Depends(get_current_user)):
    return {
        "user_id": user.id,
        "user_fullName": user.fullName,
        "message": "Authenticated successfully",
    }


@router.post(
    "/register",
    response_model=UserResponse,
    status_code=201,
)
async def register_user(user: UserCreate, db: Session = Depends(get_db)):
    try:
        created_user = create_user(
            db=db,
            fullName=user.fullName,
            email=user.email,
            password=user.password,
        )
    except ValueError as exc:
        raise HTTPException(
            status_code=409,
            detail=str(exc),
        ) from exc

    return created_user


@router.post(
    "/login",
    response_model=TokenResponse,
)
def login_user(credentials: UserLogin, db: Session = Depends(get_db)):
    user = get_user_by_email(db=db, email=credentials.email)

    if user is None or not verify_password(
        credentials.password,
        user.hashed_password,
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    access_token = create_access_token(user.id)

    return {
        "access_token": access_token,
        "token_type": "bearer",
    }
