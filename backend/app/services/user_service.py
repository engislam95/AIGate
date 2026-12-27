from app.core.security import hash_password
from app.models.user import User
from sqlalchemy import select
from sqlalchemy.orm import Session

users = []


def create_user(db: Session, fullName: str, email: str, password: str) -> User:

    existing_user = db.scalar(select(User).where(User.email == email))

    if existing_user:
        raise ValueError("Email already registered")

    user = User(
        fullName=fullName,
        email=email,
        hashed_password=hash_password(password),
    )

    db.add(user)
    db.commit()
    db.refresh(user)

    return user


def get_user_by_email(db: Session, email: str) -> User | None:
    return db.scalar(select(User).where(User.email == email))
