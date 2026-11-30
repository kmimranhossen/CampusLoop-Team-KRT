
from pydantic import BaseModel, Field, ConfigDict
from datetime import datetime


class MessageCreate(BaseModel):
    receiver_id: int
    product_id: int
    content: str = Field(min_length=1, max_length=2000)


class MessageResponse(BaseModel):
    id: int
    sender_id: int
    receiver_id: int
    product_id: int
    content: str
    is_read: bool
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
