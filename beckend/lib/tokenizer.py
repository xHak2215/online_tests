import time
import hashlib
import secrets

from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(password: str) -> str:
    """хешируем парель"""
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """проверка пороля"""
    return pwd_context.verify(plain_password, hashed_password)

def creat_refresh_token(name:str, surname:str, email:str, key:str):
    time_t = str(time.time()) 
    data = f"{name}{surname}{email}{time_t}{key}"
    token = hashlib.sha256(data.encode()).hexdigest()

    return {"token": token, "time": time_t}

def verify_refresh_token(token:str, name:str, surname:str, email:str, key:str, time:str):
    data = f"{name}{surname}{email}{str(time)}{key}"
    token_v = hashlib.sha256(data.encode()).hexdigest()
    return token == token_v

def creat_media_id(numder:int):
    data = str(numder) + secrets.token_urlsafe(16)
    return hashlib.sha256(data.encode()).hexdigest()