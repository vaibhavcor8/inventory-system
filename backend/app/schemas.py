from pydantic import EmailStr, BaseModel, Field

# ==================== PRODUCT SCHEMAS ====================
class ProductBase(BaseModel):
    name: str
    sku: str
    price: float = Field(..., gt=0)
    quantity: int = Field(..., ge=0)  # असेसमेंट के हिसाब से स्टॉक 'int' होना चाहिए

class ProductCreate(ProductBase):
    pass

class ProductResponse(ProductBase):
    id: int 
    class Config:
        from_attributes = True

# ==================== CUSTOMER SCHEMAS ====================
class CustomerBase(BaseModel):
    full_name: str  # असेसमेंट की रिक्वायरमेंट के मुताबिक 'full_name'
    email: EmailStr
    phone_number: str  # main.py के हिसाब से 'phone_number'

class CustomerCreate(CustomerBase):
    pass

class CustomerResponse(CustomerBase):
    id: int
    class Config:
        from_attributes = True

# ==================== ORDER SCHEMAS ====================
class OrderCreate(BaseModel):  # 🟢 'O' को कैपिटल किया (OrderCreate)
    customer_id: int
    product_id: int
    quantity: int = Field(..., gt=0)

class OrderResponse(BaseModel):
    id: int
    customer_id: int
    product_id: int
    quantity: int
    total_amount: float
    class Config:
        from_attributes = True