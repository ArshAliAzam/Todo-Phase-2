from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker, declarative_base
# Password ki jagah khali chor dein kyunki 'trust' enable hai
DATABASE_URL = "postgresql+asyncpg://postgres@127.0.0.1:5432/todo_db"

engine = create_async_engine(DATABASE_URL, echo=True)
SessionLocal = sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)
Base = declarative_base()

async def get_session():
    async with SessionLocal() as session:
        yield session