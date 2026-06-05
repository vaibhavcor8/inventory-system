import os
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker  # 👈 sessionmaker ठीक किया

 
DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://app_user:secure_password123@localhost:5432/inventory"
)

engine = create_engine(DATABASE_URL)

 
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

 
def get_db():
    db = SessionLocal()   
    try:
        yield db
    finally:
        db.close()