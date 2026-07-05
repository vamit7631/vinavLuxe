from fastapi import FastAPI
from contextlib import asynccontextmanager
from fastapi.middleware.cors import CORSMiddleware
from app.database import Base, engine

from app.api import auth, product, role, category, sub_category

@asynccontextmanager
async def lifespan(app: FastAPI):
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield

app = FastAPI(
    title="Ecommence Multiagent App",
    description="Langgraph multi-agent ecommerce",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(auth.router, prefix="/api")
app.include_router(product.router, prefix="/api")
app.include_router(role.router, prefix="/api")
app.include_router(category.router, prefix="/api")
app.include_router(sub_category.router, prefix="/api")

@app.get("/api/health")
def health():
    return {"status": "ok", "agents": ["chatbot", "postgres", "recommendation", "purchase", "inventory", "invoice", "human_intervention"]}