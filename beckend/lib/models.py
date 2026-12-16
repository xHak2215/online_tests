from pydantic import BaseModel
from typing import Optional

class UserRegistration(BaseModel):
    name: str
    surname:str
    password: str
    email: str
    role: str 
    classU: Optional[str] = None
    devise_id: str