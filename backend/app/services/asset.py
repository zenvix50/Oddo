from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from app.models.asset import Asset
from app.repositories.asset import asset_repository
from app.schemas.asset import AssetCreate, AssetUpdate

VALID_STATUSES = {"Available", "Reserved", "Under Maintenance", "Lost"}

class AssetService:
    def create_asset(self, db: Session, *, obj_in: AssetCreate) -> Asset:
        # Conflict Check: unique serial_number
        existing = asset_repository.get_by_serial(db, obj_in.serial_number)
        if existing:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Asset with serial number '{obj_in.serial_number}' already exists."
            )
        
        if obj_in.status not in VALID_STATUSES:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Invalid status '{obj_in.status}'. Valid statuses are: {VALID_STATUSES}"
            )
            
        return asset_repository.create(db, obj_in=obj_in)

    def update_asset_status(self, db: Session, *, db_obj: Asset, new_status: str) -> Asset:
        # State-machine transitions validation
        current_status = db_obj.status
        
        if new_status not in VALID_STATUSES:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Invalid status '{new_status}'."
            )

        # Transition validation
        if current_status == "Lost" and new_status == "Reserved":
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="A 'Lost' asset cannot be reserved directly. It must be marked as 'Available' first."
            )
            
        if current_status == "Under Maintenance" and new_status == "Reserved":
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Asset under maintenance must be verified 'Available' before reservation."
            )

        db_obj.status = new_status
        db.commit()
        db.refresh(db_obj)
        return db_obj

asset_service = AssetService()
