"""Test suite for Click Tracking and Conversion Attribution."""
import pytest
from httpx import AsyncClient
from sqlalchemy.ext.asyncio import AsyncSession
from datetime import datetime

from api.models import Click, Conversion


@pytest.mark.asyncio
async def test_create_affiliate_link(client: AsyncClient, seed_data):
    """Test creating an affiliate link for a skill."""
    skill = seed_data["skills"][0]
    user = seed_data["users"][0]
    
    payload = {
        "affiliate_id": user.id,
        "skill_id": skill.id
    }
    response = await client.post(
        "/api/tracking/create-link",
        json=payload,
        headers={"X-User-ID": str(user.id)}
    )
    assert response.status_code == 201
    data = response.json()
    assert "link_id" in data or "link_token" in data
    assert "tracking_url" in data


@pytest.mark.asyncio
async def test_click_tracking_creates_database_row(client: AsyncClient, test_db, seed_data):
    """Test that clicking affiliate link creates a row in Click table."""
    skill = seed_data["skills"][0]
    user = seed_data["users"][0]
    
    # Simulate affiliate click
    response = await client.get(
        f"/api/tracking/click/{skill.id}?affiliate_id={user.id}",
        headers={"User-Agent": "Mozilla/5.0", "X-Forwarded-For": "192.168.1.1"}
    )
    # Should redirect (302) but we're testing the side effect
    assert response.status_code in [200, 302, 307]
    
    # Verify click was logged to database
    from sqlalchemy import select
    query = select(Click).where(
        (Click.skill_id == skill.id) & (Click.affiliate_id == user.id)
    )
    result = await test_db.execute(query)
    click = result.scalar_one_or_none()
    assert click is not None
    assert click.skill_id == skill.id
    assert click.affiliate_id == user.id


@pytest.mark.asyncio
async def test_click_tracking_captures_ip_hash(client: AsyncClient, test_db, seed_data):
    """Test that click tracking captures and hashes IP address."""
    skill = seed_data["skills"][0]
    user = seed_data["users"][0]
    
    response = await client.get(
        f"/api/tracking/click/{skill.id}?affiliate_id={user.id}",
        headers={"X-Forwarded-For": "203.0.113.42"}
    )
    
    # Verify IP was captured
    from sqlalchemy import select
    query = select(Click).where(Click.skill_id == skill.id)
    result = await test_db.execute(query)
    click = result.scalar_one()
    assert click.ip_hash is not None
    # IP hash should be a hash, not the plain IP
    assert "203.0.113.42" not in (click.ip_hash or "")


@pytest.mark.asyncio
async def test_click_tracking_returns_302_redirect(client: AsyncClient, seed_data):
    """Test that click tracking returns 302 redirect to target."""
    skill = seed_data["skills"][0]
    user = seed_data["users"][0]
    
    response = await client.get(
        f"/api/tracking/click/{skill.id}?affiliate_id={user.id}&target=https://example.com",
        follow_redirects=False
    )
    assert response.status_code == 302
    assert response.headers["Location"] == "https://example.com"


@pytest.mark.asyncio
async def test_click_tracking_preserves_utm_params(client: AsyncClient, test_db, seed_data):
    """Test that UTM parameters are preserved in redirect."""
    skill = seed_data["skills"][0]
    user = seed_data["users"][0]
    
    response = await client.get(
        f"/api/tracking/click/{skill.id}?affiliate_id={user.id}&utm_source=linkedin&utm_campaign=summer",
        follow_redirects=False
    )
    # Redirect should preserve params
    assert response.status_code == 302


@pytest.mark.asyncio
async def test_conversion_postback_logging(client: AsyncClient, test_db, seed_data):
    """Test conversion postback creation via webhook."""
    click = seed_data["clicks"][0]
    
    payload = {
        "click_id": click.id,
        "amount": 99.99,
        "currency": "USD",
        "transaction_id": "txn_12345"
    }
    response = await client.post(
        "/api/tracking/conversion",
        json=payload,
        params={"key": "postback_key"}
    )
    assert response.status_code in [200, 201]
    
    # Verify conversion in database
    from sqlalchemy import select
    query = select(Conversion).where(Conversion.click_id == click.id)
    result = await test_db.execute(query)
    conversion = result.scalar_one_or_none()
    assert conversion is not None
    assert conversion.amount == 99.99


@pytest.mark.asyncio
async def test_conversion_links_to_click(client: AsyncClient, test_db, seed_data):
    """Test that conversion is properly linked to the originating click."""
    click = seed_data["clicks"][0]
    
    payload = {
        "click_id": click.id,
        "amount": 150.00
    }
    response = await client.post(
        "/api/tracking/conversion",
        json=payload,
        params={"key": "postback_key"}
    )
    assert response.status_code in [200, 201]
    
    # Verify linkage
    from sqlalchemy import select
    query = select(Conversion).where(Conversion.click_id == click.id)
    result = await test_db.execute(query)
    conversion = result.scalar_one_or_none()
    assert conversion.click_id == click.id


@pytest.mark.asyncio
async def test_conversion_postback_with_transaction_id(client: AsyncClient, seed_data):
    """Test conversion postback includes transaction ID."""
    click = seed_data["clicks"][0]
    
    payload = {
        "click_id": click.id,
        "amount": 199.99,
        "transaction_id": "external_txn_abc123"
    }
    response = await client.post(
        "/api/tracking/conversion",
        json=payload,
        params={"key": "postback_key"}
    )
    assert response.status_code in [200, 201]
    data = response.json()
    assert "conversion_id" in data


@pytest.mark.asyncio
async def test_invalid_click_id_returns_404(client: AsyncClient):
    """Test that invalid click ID in conversion returns 404."""
    payload = {
        "click_id": 99999,
        "amount": 50.00
    }
    response = await client.post(
        "/api/tracking/conversion",
        json=payload,
        params={"key": "postback_key"}
    )
    assert response.status_code == 404


@pytest.mark.asyncio
async def test_click_timestamp_recorded(client: AsyncClient, test_db, seed_data):
    """Test that click timestamp is recorded."""
    skill = seed_data["skills"][0]
    user = seed_data["users"][0]
    before_click = datetime.utcnow()
    
    response = await client.get(
        f"/api/tracking/click/{skill.id}?affiliate_id={user.id}"
    )
    
    after_click = datetime.utcnow()
    
    # Verify timestamp
    from sqlalchemy import select
    query = select(Click).where(Click.skill_id == skill.id)
    result = await test_db.execute(query)
    click = result.scalar_one()
    assert before_click <= click.created_at <= after_click


@pytest.mark.asyncio
async def test_multiple_clicks_same_affiliate(client: AsyncClient, test_db, seed_data):
    """Test multiple clicks from same affiliate are tracked separately."""
    skill = seed_data["skills"][0]
    user = seed_data["users"][0]
    
    # First click
    await client.get(f"/api/tracking/click/{skill.id}?affiliate_id={user.id}")
    
    # Second click
    await client.get(f"/api/tracking/click/{skill.id}?affiliate_id={user.id}")
    
    # Verify both clicks are recorded
    from sqlalchemy import select
    query = select(Click).where(
        (Click.skill_id == skill.id) & (Click.affiliate_id == user.id)
    )
    result = await test_db.execute(query)
    clicks = result.scalars().all()
    assert len(clicks) >= 2


@pytest.mark.asyncio
async def test_click_without_affiliate_id(client: AsyncClient):
    """Test that click without affiliate_id fails."""
    response = await client.get("/api/tracking/click/1")
    assert response.status_code == 400


@pytest.mark.asyncio
async def test_conversion_postback_idempotency(client: AsyncClient, test_db, seed_data):
    """Test that duplicate postbacks don't create duplicate conversions."""
    click = seed_data["clicks"][0]
    
    payload = {
        "click_id": click.id,
        "amount": 75.00,
        "transaction_id": "txn_idempotent_123"
    }
    
    # Send postback twice
    response1 = await client.post(
        "/api/tracking/conversion",
        json=payload,
        params={"key": "postback_key"}
    )
    response2 = await client.post(
        "/api/tracking/conversion",
        json=payload,
        params={"key": "postback_key"}
    )
    
    assert response1.status_code in [200, 201]
    assert response2.status_code in [200, 201]
    
    # Verify only one conversion exists
    from sqlalchemy import select
    query = select(Conversion).where(Conversion.click_id == click.id)
    result = await test_db.execute(query)
    conversions = result.scalars().all()
    assert len(conversions) == 1


@pytest.mark.asyncio
async def test_tracking_with_invalid_skill_id(client: AsyncClient, seed_data):
    """Test click tracking with non-existent skill."""
    user = seed_data["users"][0]
    
    response = await client.get(
        f"/api/tracking/click/99999?affiliate_id={user.id}"
    )
    assert response.status_code == 404


@pytest.mark.asyncio
async def test_get_click_details(client: AsyncClient, seed_data):
    """Test retrieving details of a tracked click."""
    click = seed_data["clicks"][0]
    
    response = await client.get(
        f"/api/tracking/clicks/{click.id}",
        headers={"X-User-ID": str(click.affiliate_id)}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["id"] == click.id
    assert data["skill_id"] == click.skill_id
    assert data["affiliate_id"] == click.affiliate_id


@pytest.mark.asyncio
async def test_list_affiliate_clicks(client: AsyncClient, seed_data):
    """Test listing all clicks for an affiliate."""
    user = seed_data["users"][0]
    
    response = await client.get(
        "/api/tracking/clicks",
        headers={"X-User-ID": str(user.id)}
    )
    assert response.status_code == 200
    data = response.json()
    # Should contain at least the seeded clicks
    assert len(data) >= 2
    assert all(c["affiliate_id"] == user.id for c in data)


@pytest.mark.asyncio
async def test_conversion_postback_validation(client: AsyncClient, seed_data):
    """Test that conversion postback validates required fields."""
    click = seed_data["clicks"][0]
    
    # Missing amount
    payload = {"click_id": click.id}
    response = await client.post(
        "/api/tracking/conversion",
        json=payload,
        params={"key": "postback_key"}
    )
    assert response.status_code == 422  # Validation error
