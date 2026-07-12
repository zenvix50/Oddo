from datetime import datetime, timezone, timedelta
from typing import List
from sqlalchemy import func
from sqlalchemy.orm import Session
from app.models.asset import Asset
from app.models.booking import Booking
from app.models.maintenance import Maintenance
from app.models.transfer import Transfer
from app.schemas.dashboard import DashboardKPIs, OverdueItem, UpcomingReturn

class DashboardService:
    def get_kpis(self, db: Session) -> DashboardKPIs:
        """
        Aggregate KPIs from multiple models in the database.
        """
        now = datetime.now(timezone.utc)
        
        # Assets counts
        assets_available = db.query(func.count(Asset.id)).filter(Asset.status == "Available").scalar() or 0
        
        # Allocated = Reserved or Assigned to someone
        assets_allocated = db.query(func.count(Asset.id)).filter(
            (Asset.status == "Reserved") | (Asset.assigned_to_id.isnot(None))
        ).scalar() or 0

        # Maintenance counts
        maintenance_today = db.query(func.count(Maintenance.id)).filter(
            Maintenance.status == "Pending"
        ).scalar() or 0

        # Bookings counts
        active_bookings = db.query(func.count(Booking.id)).filter(
            Booking.status == "Active"
        ).scalar() or 0

        # Transfers counts
        pending_transfers = db.query(func.count(Transfer.id)).filter(
            Transfer.status == "Pending"
        ).scalar() or 0

        # Returns logic based on bookings
        # Upcoming = Active bookings returning in the next 7 days
        seven_days_from_now = now + timedelta(days=7)
        upcoming_returns_count = db.query(func.count(Booking.id)).filter(
            Booking.status == "Active",
            Booking.end_date >= now,
            Booking.end_date <= seven_days_from_now
        ).scalar() or 0

        # Overdue = Active bookings past their end date
        overdue_returns_count = db.query(func.count(Booking.id)).filter(
            Booking.status == "Active",
            Booking.end_date < now
        ).scalar() or 0

        return DashboardKPIs(
            assets_available=assets_available,
            assets_allocated=assets_allocated,
            maintenance_today=maintenance_today,
            active_bookings=active_bookings,
            pending_transfers=pending_transfers,
            upcoming_returns_count=upcoming_returns_count,
            overdue_returns_count=overdue_returns_count
        )

    def get_overdue_returns(self, db: Session) -> List[OverdueItem]:
        """
        Fetch all active bookings past their scheduled end date.
        """
        now = datetime.now(timezone.utc)
        bookings = db.query(Booking).filter(
            Booking.status == "Active",
            Booking.end_date < now
        ).all()

        overdue_list = []
        for booking in bookings:
            delta = now - booking.end_date.replace(tzinfo=timezone.utc)
            days_overdue = max(0, delta.days)
            overdue_list.append(
                OverdueItem(
                    id=booking.id,
                    asset_name=booking.asset.name,
                    serial_number=booking.asset.serial_number,
                    user_name=booking.user.name,
                    end_date=booking.end_date,
                    days_overdue=days_overdue
                )
            )
        return overdue_list

    def get_upcoming_returns(self, db: Session) -> List[UpcomingReturn]:
        """
        Fetch active bookings returning within the next 7 days.
        """
        now = datetime.now(timezone.utc)
        seven_days_from_now = now + timedelta(days=7)
        
        bookings = db.query(Booking).filter(
            Booking.status == "Active",
            Booking.end_date >= now,
            Booking.end_date <= seven_days_from_now
        ).order_by(Booking.end_date.asc()).all()

        return [
            UpcomingReturn(
                id=booking.id,
                asset_name=booking.asset.name,
                serial_number=booking.asset.serial_number,
                user_name=booking.user.name,
                end_date=booking.end_date
            )
            for booking in bookings
        ]

dashboard_service = DashboardService()
