from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.base import get_db
from app.schemas.dashboard import DashboardKPIs, OverdueItem, UpcomingReturn
from app.services.dashboard_service import dashboard_service
from app.core.dependencies import get_current_user
from app.models.user import User

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])

@router.get("/kpis", response_model=DashboardKPIs)
def get_dashboard_kpis(
    db: Session = Depends(get_db),
    _current_user: User = Depends(get_current_user)
) -> DashboardKPIs:
    """
    Fetch system-wide KPIs: available assets, allocated assets,
    maintenance logs scheduled today, active bookings, pending transfers, and returns counts.
    """
    return dashboard_service.get_kpis(db)

@router.get("/overdue-returns", response_model=List[OverdueItem])
def get_overdue_returns(
    db: Session = Depends(get_db),
    _current_user: User = Depends(get_current_user)
) -> List[OverdueItem]:
    """
    List active bookings past their scheduled end dates.
    """
    return dashboard_service.get_overdue_returns(db)

@router.get("/upcoming-returns", response_model=List[UpcomingReturn])
def get_upcoming_returns(
    db: Session = Depends(get_db),
    _current_user: User = Depends(get_current_user)
) -> List[UpcomingReturn]:
    """
    List active bookings scheduled to return in the next 7 days.
    """
    return dashboard_service.get_upcoming_returns(db)
