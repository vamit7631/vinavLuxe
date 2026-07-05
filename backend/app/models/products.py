from datetime import datetime

from sqlalchemy import (
    Column,
    Integer,
    String,
    Float,
    Text,
    DateTime,
    ForeignKey
)
from sqlalchemy.orm import relationship

from app.database import Base


class Product(Base):
    __tablename__ = "products"

    product_id = Column(Integer, primary_key=True, index=True)

    title = Column(String(255), nullable=False, index=True)
    description = Column(Text)

    category_id = Column(
        Integer,
        ForeignKey("categories.category_id"),
        nullable=False
    )

    sub_category_id = Column(
        Integer,
        ForeignKey("sub_categories.sub_category_id"),
        nullable=False
    )

    price = Column(Float, nullable=False)
    stock_quantity = Column(Integer, default=0)

    created_at = Column(DateTime, default=datetime.utcnow)

    category = relationship(
        "Category",
        back_populates="products"
    )

    sub_category = relationship(
        "SubCategory",
        back_populates="products"
    )