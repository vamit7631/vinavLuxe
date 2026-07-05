from datetime import datetime

from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.orm import relationship

from app.database import Base


class Category(Base):
    __tablename__ = "categories"

    category_id = Column(Integer, primary_key=True, index=True)
    category_name = Column(String(100), nullable=False, index=True)
    category_slug = Column(String(100), unique=True, nullable=False, index=True)

    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    sub_categories = relationship(
        "SubCategory",
        back_populates="category",
        cascade="all, delete-orphan"
    )

    products = relationship(
        "Product",
        back_populates="category"
    )

    def __repr__(self):
        return f"<Category(category_id={self.category_id}, category_name='{self.category_name}')>"