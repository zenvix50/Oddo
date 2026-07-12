from typing import Optional
from sqlalchemy.orm import Session
from app.models.user import User
from app.repositories.base import BaseRepository

class UserRepository(BaseRepository[User]):
    def __init__(self) -> None:
        super().__init__(User)

    def get_by_email(self, db: Session, email: str) -> Optional[User]:
        """Fetch user by unique email."""
        return db.query(self.model).filter(self.model.email == email).first()

    def get_by_id(self, db: Session, id: int) -> Optional[User]:
        """Fetch user by unique ID."""
        return db.query(self.model).filter(self.model.id == id).first()

    def create_user(
        self, db: Session, *, name: str, email: str, password_hash: str
    ) -> User:
        """Create a new user with Employee role and Active status."""
        db_obj = User(
            name=name,
            email=email,
            password_hash=password_hash,
            role="Employee",
            status="Active"
        )
        db.add(db_obj)
        db.commit()
        db.refresh(db_obj)
        return db_obj

    def update_role(self, db: Session, *, user_id: int, role: str) -> Optional[User]:
        """Update the system role for a user."""
        user = self.get_by_id(db, id=user_id)
        if user:
            user.role = role
            db.commit()
            db.refresh(user)
        return user

user_repository = UserRepository()
