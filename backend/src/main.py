from fastapi import FastAPI
from src.api.auth import router as auth_router
from src.api.tasks import router as task_router
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# CORS settings (Frontend ko allow karne ke liye)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Ye dono lines lazmi check karein
app.include_router(auth_router)
app.include_router(task_router)