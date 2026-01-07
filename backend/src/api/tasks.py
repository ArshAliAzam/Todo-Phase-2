from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from src.database import get_session
from src.models.task import Task

router = APIRouter()

# 1. Get All Tasks
@router.get("/tasks")
async def get_tasks(db: AsyncSession = Depends(get_session)):
    result = await db.execute(select(Task))
    return result.scalars().all()

# 2. Add Task (Fixed for encoded URL)
@router.post("/tasks/")
async def create_task(title: str, priority: str = "Medium", db: AsyncSession = Depends(get_session)):
    new_task = Task(title=title, priority=priority, status="Pending")
    db.add(new_task)
    await db.commit()
    await db.refresh(new_task)
    return new_task

# 3. Update Task (PUT)
@router.put("/tasks/{task_id}")
async def update_task(task_id: int, updated_data: dict, db: AsyncSession = Depends(get_session)):
    result = await db.execute(select(Task).where(Task.id == task_id))
    task = result.scalar_one_or_none()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    task.title = updated_data.get("title", task.title)
    task.status = updated_data.get("status", task.status)
    
    await db.commit()
    await db.refresh(task)
    return task

# 4. Delete Task
@router.delete("/tasks/{task_id}")
async def delete_task(task_id: int, db: AsyncSession = Depends(get_session)):
    result = await db.execute(select(Task).where(Task.id == task_id))
    task = result.scalar_one_or_none()
    if task:
        await db.delete(task)
        await db.commit()
    return {"message": "Task deleted"}