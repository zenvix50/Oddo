from datetime import timedelta
from typing import Optional
from fastapi import HTTPException, status
from sqlalchemy.orm import Session
import jwt
from app.models.user import User
from app.repositories.user_repository import user_repository
from app.core.security import verify_password, get_password_hash, create_access_token, decode_access_token
from app.core.config import settings

class AuthService:
    def authenticate_user(
        self, db: Session, email: str, password: str
    ) -> Optional[User]:
        """Authenticate user credentials and return User model if valid."""
        user = user_repository.get_by_email(db, email=email)
        if not user:
            return None
        if not verify_password(password, user.password_hash):
            return None
        if user.status != "Active":
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="User account is inactive. Please contact your system administrator."
            )
        return user

    def signup_employee(
        self, db: Session, name: str, email: str, password: str
    ) -> User:
        """Register a new employee. Roles are default set to Employee."""
        existing_user = user_repository.get_by_email(db, email=email)
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email address already registered"
            )
        
        hashed_pwd = get_password_hash(password)
        return user_repository.create_user(
            db, name=name, email=email, password_hash=hashed_pwd
        )

    def request_password_reset(self, db: Session, email: str) -> str:
        """
        Initiate password recovery. Generates a signed JWT recovery token.
        (Simplified/Hackathon workflow)
        """
        user = user_repository.get_by_email(db, email=email)
        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User with this email not found"
            )
        
        # Reset token expires in 15 minutes
        reset_payload = {"sub": "reset", "email": email}
        reset_token = create_access_token(
            data=reset_payload,
            expires_delta=timedelta(minutes=15)
        )
        return reset_token

    def reset_password(self, db: Session, token: str, new_password: str) -> bool:
        """Verify the reset token and apply new password."""
        payload = decode_access_token(token)
        if not payload or payload.get("sub") != "reset":
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid or expired reset token"
            )
        
        email = payload.get("email")
        if not email:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Token payload is invalid"
            )

        user = user_repository.get_by_email(db, email=email)
        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found"
            )

        user.password_hash = get_password_hash(new_password)
        db.commit()
        return True

auth_service = AuthService()
