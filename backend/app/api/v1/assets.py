from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.db.base import get_db
from app.schemas.asset import AssetCreate, AssetUpdate, AssetOut
from app.repositories.asset import asset_repository
from app.services.asset import asset_service
from app.core.dependencies import get_current_user, RoleChecker
from app.models.user import User

router = APIRouter(prefix="/assets", tags=["Assets"])

# Dependency shortcut
require_admin_or_manager = Depends(RoleChecker(["admin", "manager"]))

@router.post("", response_model=AssetOut, status_code=status.HTTP_201_CREATED)
def create_asset(
    asset_in: AssetCreate,
    db: Session = Depends(get_db),
    _current_user: User = require_admin_or_manager
) -> AssetOut:
    return asset_service.create_asset(db, obj_in=asset_in)

@router.get("", response_model=List[AssetOut])
def read_assets(
    skip: int = 0,
    limit: int = 100,
    status: Optional[str] = None,
    db: Session = Depends(get_db),
    _current_user: User = Depends(get_current_user)
) -> List[AssetOut]:
    if status:
        return asset_repository.get_by_status(db, status=status)
    return asset_repository.get_multi(db, skip=skip, limit=limit)

@router.get("/{asset_id}", response_model=AssetOut)
def read_asset(
    asset_id: int,
    db: Session = Depends(get_db),
    _current_user: User = Depends(get_current_user)
) -> AssetOut:
    asset = asset_repository.get(db, id=asset_id)
    if not asset:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Asset not found"
        )
    return asset

@router.patch("/{asset_id}/status", response_model=AssetOut)
def update_status(
    asset_id: int,
    new_status: str,
    db: Session = Depends(get_db),
    _current_user: User = Depends(get_current_user)
) -> AssetOut:
    asset = asset_repository.get(db, id=asset_id)
    if not asset:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Asset not found"
        )
    return asset_service.update_asset_status(db, db_obj=asset, new_status=new_status)
