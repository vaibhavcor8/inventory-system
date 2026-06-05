from sqlalchemy import Column, Integer, String, Float, ForeignKey
from sqlalchemy.orm import relationship
from .database import Base

class Product(Base):
    __tablename__ = "products"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    sku = Column(String, nullable=False, index=True, unique=True)
    price = Column(Float, nullable=False)
    quantity = Column(Integer, nullable=False)

class Customer(Base):
    __tablename__ = "customers"
    id = Column(Integer, primary_key=True, index=True) # index जोड़ा
    full_name = Column(String, nullable=False)        # 🟢 'name' को 'full_name' किया
    email = Column(String, nullable=False, unique=True, index=True)
    phone_number = Column(String, nullable=False)     # 🟢 'phone' को 'phone_number' किया

class Order(Base):
    __tablename__ = "orders"
    id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(Integer, ForeignKey("customers.id", ondelete="CASCADE"), nullable=False) # 🟢 'C' को छोटा 'c' किया (customer_id)
    product_id = Column(Integer, ForeignKey("products.id", ondelete="CASCADE"), nullable=False)
    quantity = Column(Integer, nullable=False)
    total_amount = Column(Float, nullable=False)