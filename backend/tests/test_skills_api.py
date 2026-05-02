"""Test suite for Skills API endpoints."""
import pytest
from httpx import AsyncClient
from sqlalchemy.ext.asyncio import AsyncSession

from api.models import Skill


@pytest.mark.asyncio
async def test_list_skills_empty(client: AsyncClient):
    """Test listing skills when database is empty."""
    response = await client.get("/api/skills")
    assert response.status_code == 200
    assert response.json() == []


@pytest.mark.asyncio
async def test_list_skills_with_seeded_data(client: AsyncClient, seed_data):
    """Test listing all seeded skills."""
    response = await client.get("/api/skills")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 2
    assert data[0]["name"] == "LinkedIn Prospecting"
    assert data[1]["name"] == "Email Campaign"


@pytest.mark.asyncio
async def test_list_skills_pagination(client: AsyncClient, seed_data):
    """Test pagination parameters for skill list."""
    response = await client.get("/api/skills?skip=0&limit=1")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1
    assert data[0]["name"] == "LinkedIn Prospecting"


@pytest.mark.asyncio
async def test_filter_skills_by_category(client: AsyncClient, seed_data):
    """Test filtering skills by category."""
    response = await client.get("/api/skills?category=outreach")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1
    assert data[0]["name"] == "LinkedIn Prospecting"
    assert data[0]["category"] == "outreach"


@pytest.mark.asyncio
async def test_filter_skills_by_creator(client: AsyncClient, seed_data):
    """Test filtering skills by creator."""
    creator_id = seed_data["users"][0].id
    response = await client.get(f"/api/skills?creator_id={creator_id}")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 2
    assert all(s["creator_id"] == creator_id for s in data)


@pytest.mark.asyncio
async def test_filter_skills_public_only(client: AsyncClient, seed_data):
    """Test filtering for public skills only."""
    response = await client.get("/api/skills?public_only=true")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 2
    assert all(s["is_public"] for s in data)


@pytest.mark.asyncio
async def test_get_skill_detail(client: AsyncClient, seed_data):
    """Test retrieving a single skill by ID."""
    skill = seed_data["skills"][0]
    response = await client.get(f"/api/skills/{skill.id}")
    assert response.status_code == 200
    data = response.json()
    assert data["id"] == skill.id
    assert data["name"] == "LinkedIn Prospecting"
    assert data["description"] == "Find and connect with prospects on LinkedIn"
    assert data["category"] == "outreach"
    assert "model_prompt" in data


@pytest.mark.asyncio
async def test_get_skill_detail_not_found(client: AsyncClient):
    """Test retrieving non-existent skill returns 404."""
    response = await client.get("/api/skills/99999")
    assert response.status_code == 404


@pytest.mark.asyncio
async def test_get_skill_detail_includes_creator_info(client: AsyncClient, seed_data):
    """Test that skill detail includes creator information."""
    skill = seed_data["skills"][0]
    response = await client.get(f"/api/skills/{skill.id}")
    assert response.status_code == 200
    data = response.json()
    assert data["creator_id"] == seed_data["users"][0].id
    assert "creator_username" in data


@pytest.mark.asyncio
async def test_create_skill_authenticated(client: AsyncClient, seed_data):
    """Test creating a new skill when authenticated."""
    user = seed_data["users"][0]
    # Note: Assuming auth headers are set in test client
    payload = {
        "name": "SMS Marketing Bot",
        "description": "Send automated SMS campaigns",
        "category": "sms",
        "model_prompt": "You are an SMS marketing specialist...",
        "is_public": True
    }
    response = await client.post(
        "/api/skills",
        json=payload,
        headers={"X-User-ID": str(user.id)}
    )
    assert response.status_code == 201
    data = response.json()
    assert data["name"] == "SMS Marketing Bot"
    assert data["creator_id"] == user.id


@pytest.mark.asyncio
async def test_create_skill_unauthenticated(client: AsyncClient):
    """Test creating skill without authentication fails."""
    payload = {
        "name": "SMS Marketing Bot",
        "description": "Send automated SMS campaigns",
        "category": "sms",
        "model_prompt": "You are an SMS marketing specialist...",
        "is_public": True
    }
    response = await client.post("/api/skills", json=payload)
    assert response.status_code == 401


@pytest.mark.asyncio
async def test_update_skill_by_creator(client: AsyncClient, seed_data):
    """Test updating a skill by its creator."""
    user = seed_data["users"][0]
    skill = seed_data["skills"][0]
    payload = {"description": "Updated description"}
    response = await client.patch(
        f"/api/skills/{skill.id}",
        json=payload,
        headers={"X-User-ID": str(user.id)}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["description"] == "Updated description"


@pytest.mark.asyncio
async def test_update_skill_not_creator(client: AsyncClient, seed_data):
    """Test updating skill fails when not the creator."""
    user = seed_data["users"][1]  # Different user
    skill = seed_data["skills"][0]  # Created by user[0]
    payload = {"description": "Hacker update"}
    response = await client.patch(
        f"/api/skills/{skill.id}",
        json=payload,
        headers={"X-User-ID": str(user.id)}
    )
    assert response.status_code == 403


@pytest.mark.asyncio
async def test_delete_skill_by_creator(client: AsyncClient, seed_data):
    """Test deleting a skill by its creator."""
    user = seed_data["users"][0]
    skill = seed_data["skills"][0]
    response = await client.delete(
        f"/api/skills/{skill.id}",
        headers={"X-User-ID": str(user.id)}
    )
    assert response.status_code == 204
    
    # Verify deletion
    check_response = await client.get(f"/api/skills/{skill.id}")
    assert check_response.status_code == 404


@pytest.mark.asyncio
async def test_search_skills_by_name(client: AsyncClient, seed_data):
    """Test searching skills by name."""
    response = await client.get("/api/skills?search=LinkedIn")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1
    assert "LinkedIn" in data[0]["name"]


@pytest.mark.asyncio
async def test_filter_multiple_categories(client: AsyncClient, seed_data):
    """Test filtering skills by multiple categories."""
    response = await client.get("/api/skills?categories=outreach,email")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 2


@pytest.mark.asyncio
async def test_list_skills_respects_public_flag(client: AsyncClient, test_db, seed_data):
    """Test that private skills don't appear in public list."""
    user = seed_data["users"][0]
    # Create private skill
    from api.models import Skill
    private_skill = Skill(
        name="Private Skill",
        description="Only for me",
        category="private",
        creator_id=user.id,
        model_prompt="Private...",
        is_public=False
    )
    test_db.add(private_skill)
    await test_db.commit()
    
    response = await client.get("/api/skills")
    assert response.status_code == 200
    data = response.json()
    assert len(data) == 2  # Only public skills
    assert all(s["is_public"] for s in data)
