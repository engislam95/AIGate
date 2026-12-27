from cryptography.fernet import Fernet

from app.core.config import settings


fernet = Fernet(settings.encryption_key.encode())


def encrypt_api_key(api_key: str) -> str:
    encrypted_key = fernet.encrypt(api_key.encode())
    return encrypted_key.decode()


def decrypt_api_key(encrypted_api_key: str) -> str:
    decrypted_key = fernet.decrypt(encrypted_api_key.encode())
    return decrypted_key.decode()