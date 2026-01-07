from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from src.database import get_session
# Apne models import karein

# Yahan prefix check karein
router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/register") # Iska full path ab "/auth/register" ban jayega
async def register_user(user_data: dict, db: AsyncSession = Depends(get_session)):
    # Aapki registration logic yahan hogi
    print(f"Registering user: {user_data}")
    return {"status": "success", "message": "User Registered"}