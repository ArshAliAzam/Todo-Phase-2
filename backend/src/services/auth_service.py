from sqlmodel import Session, select
from src.models.user import User, UserBase
from passlib.context import CryptContext
from typing import Optional
import uuid

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)

def create_user(db: Session, user: UserBase, password: str) -> User:
    hashed_password = get_password_hash(password)
    db_user = User(
        email=user.email,
        first_name=user.first_name,
        last_name=user.last_name,
        hashed_password=hashed_password
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def authenticate_user(db: Session, email: str, password: str) -> Optional[User]:
    statement = select(User).where(User.email == email)
    user = db.exec(statement).first()
    if not user or not verify_password(password, user.hashed_password):
        return None
    return user