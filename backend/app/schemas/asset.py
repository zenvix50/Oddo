from typing import Optional
from pydantic import BaseModel

class AssetBase(BaseModel):
    name: str
    serial_number: str
    status: str = "Available"
    description: Optional[str] = None
    assigned_to_id: Optional[int] = None

class AssetCreate(AssetBase):
    pass

class AssetUpdate(BaseModel):
    name: Optional[str] = None
    serial_number: Optional[str] = None
    status: Optional[str] = None
    description: Optional[str] = None
    assigned_to_id: Optional[int] = None

class AssetOut(AssetBase):
    id: int

    class Config:
        from_attributes = True
