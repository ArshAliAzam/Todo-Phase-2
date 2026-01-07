from sqlmodel import Session, select
from src.models.task import Task, TaskBase
from typing import List, Optional
import uuid

def create_task(db: Session, task: TaskBase) -> Task:
    db_task = Task(
        title=task.title,
        description=task.description,
        due_date=task.due_date,
        user_id=task.user_id
    )
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task

def get_task_by_id(db: Session, task_id: uuid.UUID, user_id: uuid.UUID) -> Optional[Task]:
    statement = select(Task).where(Task.id == task_id, Task.user_id == user_id)
    task = db.exec(statement).first()
    return task

def get_tasks_by_user(db: Session, user_id: uuid.UUID, completed: Optional[bool] = None) -> List[Task]:
    statement = select(Task).where(Task.user_id == user_id)
    if completed is not None:
        statement = statement.where(Task.completed == completed)
    tasks = db.exec(statement).all()
    return tasks

def update_task(db: Session, task_id: uuid.UUID, user_id: uuid.UUID, **kwargs) -> Optional[Task]:
    task = get_task_by_id(db, task_id, user_id)
    if task:
        for key, value in kwargs.items():
            setattr(task, key, value)
        db.add(task)
        db.commit()
        db.refresh(task)
    return task

def delete_task(db: Session, task_id: uuid.UUID, user_id: uuid.UUID) -> bool:
    task = get_task_by_id(db, task_id, user_id)
    if task:
        db.delete(task)
        db.commit()
        return True
    return False

def complete_task(db: Session, task_id: uuid.UUID, user_id: uuid.UUID, completed: bool) -> Optional[Task]:
    task = get_task_by_id(db, task_id, user_id)
    if task:
        task.completed = completed
        if completed:
            from datetime import datetime
            task.completed_at = datetime.utcnow()
        else:
            task.completed_at = None
        db.add(task)
        db.commit()
        db.refresh(task)
    return task