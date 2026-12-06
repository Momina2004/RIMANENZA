
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.models.material import Material
from app.routes.materials import router as materials_router

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="RIMANENZA API",
    description="A platform for reusing leftover materials through smart matching.",
    version="1.0.0"
)

# Allow frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register materials API
app.include_router(materials_router)


@app.get("/")
def root():
    return {
        "message": "Welcome to RIMANENZA API",
        "status": "running"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}
