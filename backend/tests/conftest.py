import pytest
import asyncio
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from httpx import AsyncClient
from unittest.mock import AsyncMock, patch
import sys
from pathlib import Path

# Add parent directory to path
sys.path.insert(0, str(Path(__file__).parent.parent))

from api.database import get_db, Base
from api.models import User, Skill, SkillRun, Click, Conversion
from main import app


@pytest.fixture(scope="session")
def event_loop():
    """Create event loop for async tests."""
    loop = asyncio.get_event_loop_policy().new_event_loop()
    yield loop
    loop.close()


@pytest.fixture(scope="session")
async def test_engine():
    """Create in-memory SQLite database for testing."""
    engine = create_async_engine(
        "sqlite+aiosqlite:///:memory:",
        echo=False,
        connect_args={"check_same_thread": False}
    )
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield engine
    await engine.dispose()


@pytest.fixture
async def test_db(test_engine):
    """Create test database session."""
    async_session = async_sessionmaker(test_engine, class_=AsyncSession, expire_on_commit=False)
    async with async_session() as session:
        yield session


@pytest.fixture
async def client(test_db):
    """Create test HTTP client with mocked database."""
    async def override_get_db():
        yield test_db
    
    app.dependency_overrides[get_db] = override_get_db
    async with AsyncClient(app=app, base_url="http://test") as ac:
        yield ac
    app.dependency_overrides.clear()


@pytest.fixture
async def seed_data(test_db):
    """Seed test database with sample data."""
    # Create test users
    user1 = User(email="test@example.com", password_hash="hashed_pwd_123", username="testuser")
    user2 = User(email="admin@example.com", password_hash="hashed_pwd_456", username="admin")
    test_db.add(user1)
    test_db.add(user2)
    await test_db.flush()
    
    # Create test skills
    skill1 = Skill(
        name="LinkedIn Prospecting",
        description="Find and connect with prospects on LinkedIn",
        category="outreach",
        creator_id=user1.id,
        model_prompt="You are a LinkedIn outreach specialist...",
        is_public=True
    )
    skill2 = Skill(
        name="Email Campaign",
        description="Create targeted email campaigns",
        category="email",
        creator_id=user1.id,
        model_prompt="You are an email marketing expert...",
        is_public=True
    )
    test_db.add(skill1)
    test_db.add(skill2)
    await test_db.flush()
    
    # Create test clicks and conversions
    click1 = Click(affiliate_id=user1.id, skill_id=skill1.id, ip_hash="ip_hash_123")
    click2 = Click(affiliate_id=user1.id, skill_id=skill2.id, ip_hash="ip_hash_456")
    test_db.add(click1)
    test_db.add(click2)
    await test_db.flush()
    
    conv1 = Conversion(click_id=click1.id, amount=49.99)
    test_db.add(conv1)
    await test_db.commit()
    
    return {
        "users": [user1, user2],
        "skills": [skill1, skill2],
        "clicks": [click1, click2],
        "conversions": [conv1]
    }


@pytest.fixture
def mock_llm():
    """Mock LLM client for skill run testing."""
    mock = AsyncMock()
    mock.complete = AsyncMock()
    return mock


@pytest.fixture
def jwt_secret():
    """Provide JWT secret for testing."""
    return "test_secret_key_1234567890"
