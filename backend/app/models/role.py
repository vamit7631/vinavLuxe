import enum
from datetime import datetime

from sqlalchemy import DateTime, Integer, Enum, Boolean, String, Column
from sqlalchemy.orm import relationship

from app.database import Base

class Role(Base):
    __tablename__ = "roles"

    role_id = Column(Integer, primary_key=True, index=True)
    title = Column(String(100), nullable=False, index=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


    users = relationship("User", back_populates="role", cascade="all, delete")

    def __repr__(self):
        return f"<Role(role_id={self.role_id}, title='{self.title}')>"