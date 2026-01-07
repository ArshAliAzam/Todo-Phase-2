from sqlalchemy import Column, Integer, String, Boolean
from src.database import Base

class Task(Base):
    __tablename__ = "tasks"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    priority = Column(String, default="Medium") # High, Critical, Medium
    status = Column(String, default="Pending") # Pending, Completed