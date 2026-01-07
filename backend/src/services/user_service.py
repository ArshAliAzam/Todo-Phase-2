from sqlmodel import Session, select
from src.models.user import User
from typing import Optional
import uuid

def get_user_by_id(db: Session, user_id: uuid.UUID) -> Optional[User]:
    statement = select(User).where(User.id == user_id)
    user = db.exec(statement).first()
    return user

def get_user_by_email(db: Session, email: str) -> Optional[User]:
    statement = select(User).where(User.email == email)
    user = db.exec(statement).first()
    return user

def update_user(db: Session, user_id: uuid.UUID, **kwargs) -> Optional[User]:
    user = get_user_by_id(db, user_id)
    if user:
        for key, value in kwargs.items():
            setattr(user, key, value)
        db.add(user)
        db.commit()
        db.refresh(user)
    return user

def delete_user(db: Session, user_id: uuid.UUID) -> bool:
    user = get_user_by_id(db, user_id)
    if user:
        db.delete(user)
        db.commit()
        return True
    return False