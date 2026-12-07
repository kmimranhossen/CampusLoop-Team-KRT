from pydantic import BaseModel, Field, ConfigDict


class ProductCreate(BaseModel):
    title: str = Field(min_length=2, max_length=150)
    description: str | None = None
    price: float = Field(gt=0)
    category: str
    condition: str
    image_url: str | None = None


class ProductResponse(BaseModel):
    id: int
    title: str
    description: str | None
    price: float
    category: str
    condition: str
    image_url: str | None
    is_available: bool
    seller_id: int

    model_config = ConfigDict(from_attributes=True)


class SellerInfo(BaseModel):
    id: int
    name: str
    email: str
    university_name: str

    model_config = ConfigDict(from_attributes=True)


class ProductDetailsResponse(ProductResponse):
    seller: SellerInfo
