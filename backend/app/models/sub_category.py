from datetime import datetime

from sqlalchemy import (
    Column,
    Integer,
    String,
    DateTime,
    ForeignKey
)
from sqlalchemy.orm import relationship

from app.database import Base


class SubCategory(Base):
    __tablename__ = "sub_categories"

    sub_category_id = Column(Integer, primary_key=True, index=True)

    category_id = Column(
        Integer,
        ForeignKey("categories.category_id", ondelete="CASCADE"),
        nullable=False
    )

    sub_category_name = Column(
        String(100),
        nullable=False,
        index=True
    )

    sub_category_slug = Column(
        String(100),
        unique=True,
        nullable=False,
        index=True
    )

    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    category = relationship(
        "Category",
        back_populates="sub_categories"
    )

    products = relationship(
        "Product",
        back_populates="sub_category"
    )

    def __repr__(self):
        return f"<SubCategory(sub_category_id={self.sub_category_id}, sub_category_name='{self.sub_category_name}')>"