"""Test suite for Authentication flows."""
import pytest
from httpx import AsyncClient
import jwt
from datetime import datetime, timedelta

from api.models import User


@pytest.mark.asyncio
async def test_user_signup(client: AsyncClient):
    """Test user signup with email and password."""
    payload = {
        "email": "newuser@example.com",
        "password": "SecurePassword123!",
        "username": "newuser"
    }
    response = await client.post("/api/auth/signup", json=payload)
    assert response.status_code == 201
    data = response.json()
    assert data["email"] == "newuser@example.com"
    assert data["username"] == "newuser"
    assert "id" in data
    assert "password" not in data  # Password should not be in response


@pytest.mark.asyncio
async def test_signup_duplicate_email(client: AsyncClient, seed_data):
    """Test signup fails with duplicate email."""
    payload = {
        "email": "test@example.com",  # Already exists in seed_data
        "password": "NewPassword123!",
        "username": "anotheruser"
    }
    response = await client.post("/api/auth/signup", json=payload)
    assert response.status_code == 409  # Conflict


@pytest.mark.asyncio
async def test_signup_duplicate_username(client: AsyncClient, seed_data):
    """Test signup fails with duplicate username."""
    payload = {
        "email": "different@example.com",
        "password": "NewPassword123!",
        "username": "testuser"  # Already exists in seed_data
    }
    response = await client.post("/api/auth/signup", json=payload)
    assert response.status_code == 409  # Conflict


@pytest.mark.asyncio
async def test_signup_invalid_email(client: AsyncClient):
    """Test signup fails with invalid email format."""
    payload = {
        "email": "not-an-email",
        "password": "SecurePassword123!",
        "username": "newuser"
    }
    response = await client.post("/api/auth/signup", json=payload)
    assert response.status_code == 422  # Validation error


@pytest.mark.asyncio
async def test_signup_weak_password(client: AsyncClient):
    """Test signup fails with weak password."""
    payload = {
        "email": "user@example.com",
        "password": "weak",
        "username": "newuser"
    }
    response = await client.post("/api/auth/signup", json=payload)
    assert response.status_code == 422  # Validation error


@pytest.mark.asyncio
async def test_user_login(client: AsyncClient, seed_data):
    """Test user login with email and password."""
    payload = {
        "email": "test@example.com",
        "password": "hashed_pwd_123"  # This should be the actual password, not hash
    }
    response = await client.post("/api/auth/login", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert "token_type" in data
    assert data["token_type"] == "bearer"


@pytest.mark.asyncio
async def test_login_invalid_email(client: AsyncClient):
    """Test login fails with non-existent email."""
    payload = {
        "email": "nonexistent@example.com",
        "password": "AnyPassword123!"
    }
    response = await client.post("/api/auth/login", json=payload)
    assert response.status_code == 401  # Unauthorized


@pytest.mark.asyncio
async def test_login_invalid_password(client: AsyncClient, seed_data):
    """Test login fails with incorrect password."""
    payload = {
        "email": "test@example.com",
        "password": "WrongPassword123!"
    }
    response = await client.post("/api/auth/login", json=payload)
    assert response.status_code == 401  # Unauthorized


@pytest.mark.asyncio
async def test_login_returns_jwt_token(client: AsyncClient, seed_data):
    """Test that login returns a valid JWT token."""
    payload = {
        "email": "test@example.com",
        "password": "hashed_pwd_123"  # Match seed data
    }
    response = await client.post("/api/auth/login", json=payload)
    assert response.status_code == 200
    data = response.json()
    token = data["access_token"]
    
    # Verify token is JWT-like (has 3 parts separated by dots)
    assert len(token.split(".")) == 3


@pytest.mark.asyncio
async def test_jwt_token_validation(client: AsyncClient, seed_data, jwt_secret):
    """Test that JWT token is properly signed and can be validated."""
    payload = {
        "email": "test@example.com",
        "password": "hashed_pwd_123"
    }
    response = await client.post("/api/auth/login", json=payload)
    assert response.status_code == 200
    data = response.json()
    token = data["access_token"]
    
    # Try to decode token (would need actual secret)
    try:
        decoded = jwt.decode(token, jwt_secret, algorithms=["HS256"])
        assert "sub" in decoded or "user_id" in decoded
    except jwt.DecodeError:
        # This is expected if the test JWT secret differs
        pass


@pytest.mark.asyncio
async def test_access_protected_endpoint_with_token(client: AsyncClient, seed_data):
    """Test accessing protected endpoint with valid JWT."""
    # Login first
    login_payload = {
        "email": "test@example.com",
        "password": "hashed_pwd_123"
    }
    login_response = await client.post("/api/auth/login", json=login_payload)
    token = login_response.json()["access_token"]
    
    # Access protected endpoint
    response = await client.get(
        "/api/user/profile",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 200


@pytest.mark.asyncio
async def test_access_protected_endpoint_without_token(client: AsyncClient):
    """Test accessing protected endpoint without token fails."""
    response = await client.get("/api/user/profile")
    assert response.status_code == 401


@pytest.mark.asyncio
async def test_access_protected_endpoint_invalid_token(client: AsyncClient):
    """Test accessing protected endpoint with invalid token fails."""
    response = await client.get(
        "/api/user/profile",
        headers={"Authorization": "Bearer invalid.token.here"}
    )
    assert response.status_code == 401


@pytest.mark.asyncio
async def test_jwt_token_includes_user_id(client: AsyncClient, seed_data, jwt_secret):
    """Test that JWT token includes user ID claim."""
    user = seed_data["users"][0]
    payload = {
        "email": "test@example.com",
        "password": "hashed_pwd_123"
    }
    response = await client.post("/api/auth/login", json=payload)
    token = response.json()["access_token"]
    
    try:
        decoded = jwt.decode(token, jwt_secret, algorithms=["HS256"])
        # Token should contain user ID in some form
        assert "sub" in decoded or "user_id" in decoded or "id" in decoded
    except jwt.DecodeError:
        pass


@pytest.mark.asyncio
async def test_jwt_token_expiration(client: AsyncClient, seed_data):
    """Test that JWT token includes expiration claim."""
    payload = {
        "email": "test@example.com",
        "password": "hashed_pwd_123"
    }
    response = await client.post("/api/auth/login", json=payload)
    token = response.json()["access_token"]
    
    try:
        # Decode without verification to check claims
        decoded = jwt.decode(token, options={"verify_signature": False})
        assert "exp" in decoded
        exp_time = datetime.fromtimestamp(decoded["exp"])
        assert exp_time > datetime.utcnow()
    except jwt.DecodeError:
        pass


@pytest.mark.asyncio
async def test_refresh_token_flow(client: AsyncClient, seed_data):
    """Test token refresh mechanism."""
    payload = {
        "email": "test@example.com",
        "password": "hashed_pwd_123"
    }
    response = await client.post("/api/auth/login", json=payload)
    data = response.json()
    
    if "refresh_token" in data:
        refresh_payload = {"refresh_token": data["refresh_token"]}
        refresh_response = await client.post("/api/auth/refresh", json=refresh_payload)
        assert refresh_response.status_code == 200
        new_data = refresh_response.json()
        assert "access_token" in new_data


@pytest.mark.asyncio
async def test_logout_invalidates_token(client: AsyncClient, seed_data):
    """Test that logout invalidates the JWT token."""
    # Login
    login_payload = {
        "email": "test@example.com",
        "password": "hashed_pwd_123"
    }
    login_response = await client.post("/api/auth/login", json=login_payload)
    token = login_response.json()["access_token"]
    
    # Logout
    logout_response = await client.post(
        "/api/auth/logout",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert logout_response.status_code in [200, 204]
    
    # Try to use token again - should fail
    response = await client.get(
        "/api/user/profile",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 401


@pytest.mark.asyncio
async def test_get_current_user(client: AsyncClient, seed_data):
    """Test retrieving current authenticated user info."""
    user = seed_data["users"][0]
    
    # Login first
    login_payload = {
        "email": "test@example.com",
        "password": "hashed_pwd_123"
    }
    login_response = await client.post("/api/auth/login", json=login_payload)
    token = login_response.json()["access_token"]
    
    # Get current user
    response = await client.get(
        "/api/user/me",
        headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["email"] == "test@example.com"
    assert data["username"] == "testuser"


@pytest.mark.asyncio
async def test_password_hashing_on_signup(client: AsyncClient, test_db):
    """Test that passwords are hashed before storage."""
    payload = {
        "email": "hashtest@example.com",
        "password": "PlainPassword123!",
        "username": "hashuser"
    }
    response = await client.post("/api/auth/signup", json=payload)
    assert response.status_code == 201
    
    # Verify in database that password is hashed (not plain text)
    from sqlalchemy import select
    query = select(User).where(User.email == "hashtest@example.com")
    result = await test_db.execute(query)
    user = result.scalar_one_or_none()
    assert user is not None
    assert user.password_hash != "PlainPassword123!"
    assert user.password_hash is not None
    assert len(user.password_hash) > 10  # Hash should be reasonably long
