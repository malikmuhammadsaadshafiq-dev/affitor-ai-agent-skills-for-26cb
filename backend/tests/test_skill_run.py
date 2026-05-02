"""Test suite for Skill Run execution with LLM integration."""
import pytest
from httpx import AsyncClient
from unittest.mock import AsyncMock, patch, MagicMock
from sqlalchemy.ext.asyncio import AsyncSession
import json

from api.models import SkillRun, Skill, RunStatus


@pytest.mark.asyncio
async def test_create_skill_run(client: AsyncClient, seed_data):
    """Test creating a new skill run."""
    skill = seed_data["skills"][0]
    user = seed_data["users"][0]
    
    payload = {"input": "Find B2B SaaS companies in NYC"}
    response = await client.post(
        f"/api/skills/{skill.id}/runs",
        json=payload,
        headers={"X-User-ID": str(user.id)}
    )
    assert response.status_code == 201
    data = response.json()
    assert data["skill_id"] == skill.id
    assert data["input"] == "Find B2B SaaS companies in NYC"
    assert data["status"] == "PENDING"
    assert "run_id" in data or "id" in data


@pytest.mark.asyncio
async def test_execute_skill_run_with_mocked_llm(client: AsyncClient, seed_data):
    """Test executing skill run with mocked LLM response."""
    skill = seed_data["skills"][0]
    user = seed_data["users"][0]
    
    payload = {"input": "Find 5 prospects"}
    
    with patch("api.services.llm_client.complete") as mock_llm:
        mock_llm.return_value = "Found LinkedIn prospects: John Doe, Jane Smith..."
        
        response = await client.post(
            f"/api/skills/{skill.id}/runs",
            json=payload,
            headers={"X-User-ID": str(user.id)}
        )
        assert response.status_code == 201
        data = response.json()
        assert "run_id" in data or "id" in data


@pytest.mark.asyncio
async def test_skill_run_persists_to_database(client: AsyncClient, test_db, seed_data):
    """Test that skill run is persisted to database."""
    skill = seed_data["skills"][0]
    user = seed_data["users"][0]
    
    payload = {"input": "Test input"}
    
    with patch("api.services.llm_client.complete") as mock_llm:
        mock_llm.return_value = "Test output"
        
        response = await client.post(
            f"/api/skills/{skill.id}/runs",
            json=payload,
            headers={"X-User-ID": str(user.id)}
        )
        assert response.status_code == 201
        run_id = response.json().get("run_id") or response.json().get("id")
        
        # Verify in database
        from sqlalchemy import select
        query = select(SkillRun).where(SkillRun.id == run_id)
        result = await test_db.execute(query)
        run = result.scalar_one_or_none()
        assert run is not None
        assert run.skill_id == skill.id
        assert run.user_id == user.id
        assert run.input == "Test input"


@pytest.mark.asyncio
async def test_skill_run_streaming_response(client: AsyncClient, seed_data):
    """Test streaming response from skill run."""
    skill = seed_data["skills"][0]
    user = seed_data["users"][0]
    
    payload = {"input": "Stream test", "stream": True}
    
    async def mock_stream():
        chunks = [
            "This ",
            "is ",
            "a ",
            "streamed ",
            "response."
        ]
        for chunk in chunks:
            yield f"data: {json.dumps({'content': chunk})}\n"
    
    with patch("api.services.llm_client.stream") as mock_llm:
        mock_llm.return_value = mock_stream()
        
        response = await client.post(
            f"/api/skills/{skill.id}/runs",
            json=payload,
            headers={"X-User-ID": str(user.id), "Accept": "text/event-stream"}
        )
        assert response.status_code in [200, 201]


@pytest.mark.asyncio
async def test_skill_run_status_transitions(client: AsyncClient, seed_data):
    """Test skill run status transitions from PENDING -> RUNNING -> COMPLETED."""
    skill = seed_data["skills"][0]
    user = seed_data["users"][0]
    
    payload = {"input": "Status test"}
    
    with patch("api.services.llm_client.complete") as mock_llm:
        mock_llm.return_value = "Completed"
        
        response = await client.post(
            f"/api/skills/{skill.id}/runs",
            json=payload,
            headers={"X-User-ID": str(user.id)}
        )
        assert response.status_code == 201
        run_id = response.json().get("run_id") or response.json().get("id")
        
        # Get run details
        detail_response = await client.get(
            f"/api/skills/{skill.id}/runs/{run_id}",
            headers={"X-User-ID": str(user.id)}
        )
        assert detail_response.status_code == 200
        data = detail_response.json()
        assert data["status"] in ["PENDING", "RUNNING", "COMPLETED"]


@pytest.mark.asyncio
async def test_get_skill_run_detail(client: AsyncClient, seed_data):
    """Test retrieving skill run details."""
    skill = seed_data["skills"][0]
    user = seed_data["users"][0]
    
    payload = {"input": "Detail test"}
    
    with patch("api.services.llm_client.complete") as mock_llm:
        mock_llm.return_value = "Output text"
        
        create_response = await client.post(
            f"/api/skills/{skill.id}/runs",
            json=payload,
            headers={"X-User-ID": str(user.id)}
        )
        run_id = create_response.json().get("run_id") or create_response.json().get("id")
        
        response = await client.get(
            f"/api/skills/{skill.id}/runs/{run_id}",
            headers={"X-User-ID": str(user.id)}
        )
        assert response.status_code == 200
        data = response.json()
        assert data["input"] == "Detail test"
        assert "created_at" in data
        assert "updated_at" in data


@pytest.mark.asyncio
async def test_skill_run_output_captured(client: AsyncClient, test_db, seed_data):
    """Test that skill run output is captured and stored."""
    skill = seed_data["skills"][0]
    user = seed_data["users"][0]
    
    expected_output = "Found prospects: Alice, Bob, Charlie"
    payload = {"input": "Find prospects"}
    
    with patch("api.services.llm_client.complete") as mock_llm:
        mock_llm.return_value = expected_output
        
        response = await client.post(
            f"/api/skills/{skill.id}/runs",
            json=payload,
            headers={"X-User-ID": str(user.id)}
        )
        assert response.status_code == 201
        run_id = response.json().get("run_id") or response.json().get("id")
        
        # Verify output in database
        from sqlalchemy import select
        query = select(SkillRun).where(SkillRun.id == run_id)
        result = await test_db.execute(query)
        run = result.scalar_one_or_none()
        assert run is not None
        assert run.output == expected_output


@pytest.mark.asyncio
async def test_skill_run_with_error_handling(client: AsyncClient, seed_data):
    """Test skill run error handling when LLM fails."""
    skill = seed_data["skills"][0]
    user = seed_data["users"][0]
    
    payload = {"input": "Error test"}
    
    with patch("api.services.llm_client.complete") as mock_llm:
        mock_llm.side_effect = Exception("LLM service unavailable")
        
        response = await client.post(
            f"/api/skills/{skill.id}/runs",
            json=payload,
            headers={"X-User-ID": str(user.id)}
        )
        # Should return error or mark as failed
        assert response.status_code in [500, 201]  # Either error or queued for retry


@pytest.mark.asyncio
async def test_list_skill_runs(client: AsyncClient, seed_data):
    """Test listing all runs for a skill."""
    skill = seed_data["skills"][0]
    user = seed_data["users"][0]
    
    # Create multiple runs
    for i in range(3):
        payload = {"input": f"Run {i+1}"}
        with patch("api.services.llm_client.complete") as mock_llm:
            mock_llm.return_value = f"Output {i+1}"
            await client.post(
                f"/api/skills/{skill.id}/runs",
                json=payload,
                headers={"X-User-ID": str(user.id)}
            )
    
    response = await client.get(
        f"/api/skills/{skill.id}/runs",
        headers={"X-User-ID": str(user.id)}
    )
    assert response.status_code == 200
    data = response.json()
    assert len(data) >= 3


@pytest.mark.asyncio
async def test_skill_run_preserves_input_format(client: AsyncClient, seed_data):
    """Test that skill run preserves the input format."""
    skill = seed_data["skills"][0]
    user = seed_data["users"][0]
    
    complex_input = {
        "query": "Find prospects",
        "filters": {"industry": "tech", "company_size": "50-200"},
        "limit": 10
    }
    payload = {"input": json.dumps(complex_input)}
    
    with patch("api.services.llm_client.complete") as mock_llm:
        mock_llm.return_value = "Results"
        
        response = await client.post(
            f"/api/skills/{skill.id}/runs",
            json=payload,
            headers={"X-User-ID": str(user.id)}
        )
        assert response.status_code == 201
        
        run_id = response.json().get("run_id") or response.json().get("id")
        detail_response = await client.get(
            f"/api/skills/{skill.id}/runs/{run_id}",
            headers={"X-User-ID": str(user.id)}
        )
        data = detail_response.json()
        assert json.loads(data["input"]) == complex_input


@pytest.mark.asyncio
async def test_skill_run_unauthenticated_fails(client: AsyncClient, seed_data):
    """Test that unauthenticated users cannot run skills."""
    skill = seed_data["skills"][0]
    payload = {"input": "Unauthorized test"}
    
    response = await client.post(
        f"/api/skills/{skill.id}/runs",
        json=payload
    )
    assert response.status_code == 401
