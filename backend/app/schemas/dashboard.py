from datetime import datetime
from pydantic import BaseModel

class DashboardKPIs(BaseModel):
    assets_available: int
    assets_allocated: int
    maintenance_today: int
    active_bookings: int
    pending_transfers: int
    upcoming_returns_count: int
    overdue_returns_count: int

class OverdueItem(BaseModel):
    id: int
    asset_name: str
    serial_number: str
    user_name: str
    end_date: datetime
    days_overdue: int

    class Config:
        from_attributes = True

class UpcomingReturn(BaseModel):
    id: int
    asset_name: str
    serial_number: str
    user_name: str
    end_date: datetime

    class Config:
        from_attributes = True
