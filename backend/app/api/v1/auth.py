from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import BaseModel, EmailStr
from app.db.base import get_db
from app.schemas.auth import SignupRequest, LoginRequest, TokenResponse, UserOut
from app.services.auth_service import auth_service
from app.core.security import create_access_token
from app.core.dependencies import get_current_user
from app.models.user import User

router = APIRouter(prefix="/auth", tags=["Authentication"])

class ForgotPasswordRequest(BaseModel):
    email: EmailStr

class ResetPasswordRequest(BaseModel):
    token: str
    new_password: str

@router.post("/signup", response_model=UserOut, status_code=status.HTTP_201_CREATED)
def signup(req: SignupRequest, db: Session = Depends(get_db)) -> User:
    """Register a new employee. Always maps role to Employee."""
    return auth_service.signup_employee(db, name=req.name, email=req.email, password=req.password)

@router.post("/login", response_model=TokenResponse)
def login(req: LoginRequest, db: Session = Depends(get_db)) -> dict:
    """Authenticate user email and password and return session token."""
    user = auth_service.authenticate_user(db, email=req.email, password=req.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Store user id (sub) as string inside JWT payload
    access_token = create_access_token(data={"sub": str(user.id), "role": user.role})
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": user
    }

@router.post("/forgot-password")
def forgot_password(req: ForgotPasswordRequest, db: Session = Depends(get_db)) -> dict:
    """Initiate password recovery flow and generate a token."""
    token = auth_service.request_password_reset(db, email=req.email)
    return {
        "reset_token": token,
        "message": "Password reset token generated successfully."
    }

@router.post("/reset-password")
def reset_password(req: ResetPasswordRequest, db: Session = Depends(get_db)) -> dict:
    """Reset password using a signed recovery token."""
    auth_service.reset_password(db, token=req.token, new_password=req.new_password)
    return {
        "message": "Password has been reset successfully."
    }

@router.get("/me", response_model=UserOut)
def read_current_user(current_user: User = Depends(get_current_user)) -> User:
    """Return profile details for the authenticated user session."""
    return current_user
