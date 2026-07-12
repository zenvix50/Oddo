from typing import List
from sqlalchemy.orm import Session
from app.models.asset import Asset
from app.repositories.base import BaseRepository

class AssetRepository(BaseRepository[Asset]):
    def __init__(self) -> None:
        super().__init__(Asset)

    def get_by_serial(self, db: Session, serial_number: str) -> Asset | None:
        return db.query(self.model).filter(self.model.serial_number == serial_number).first()

    def get_by_status(self, db: Session, status: str) -> List[Asset]:
        return db.query(self.model).filter(self.model.status == status).all()

    def get_by_user(self, db: Session, user_id: int) -> List[Asset]:
        return db.query(self.model).filter(self.model.assigned_to_id == user_id).all()

asset_repository = AssetRepository()
