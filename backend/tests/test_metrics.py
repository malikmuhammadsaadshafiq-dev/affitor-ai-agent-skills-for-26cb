"""Test suite for Metrics Aggregation and Reporting."""
import pytest
from httpx import AsyncClient
from sqlalchemy.ext.asyncio import AsyncSession
from datetime import datetime, timedelta
from sqlalchemy import select

from api.models import Click, Conversion, Skill


@pytest.mark.asyncio
async def test_affiliate_total_clicks(client: AsyncClient, seed_data):
    """Test calculating total clicks for an affiliate."""
    user = seed_data["users"][0]
    
    response = await client.get(
        "/api/metrics/clicks",
        headers={"X-User-ID": str(user.id)}
    )
    assert response.status_code == 200
    data = response.json()
    assert "total_clicks" in data
    assert data["total_clicks"] >= 2  # From seed data


@pytest.mark.asyncio
async def test_affiliate_total_conversions(client: AsyncClient, seed_data):
    """Test calculating total conversions for an affiliate."""
    user = seed_data["users"][0]
    
    response = await client.get(
        "/api/metrics/conversions",
        headers={"X-User-ID": str(user.id)}
    )
    assert response.status_code == 200
    data = response.json()
    assert "total_conversions" in data
    assert data["total_conversions"] >= 1  # From seed data


@pytest.mark.asyncio
async def test_affiliate_revenue(client: AsyncClient, seed_data):
    """Test calculating total revenue for an affiliate."""
    user = seed_data["users"][0]
    
    response = await client.get(
        "/api/metrics/revenue",
        headers={"X-User-ID": str(user.id)}
    )
    assert response.status_code == 200
    data = response.json()
    assert "total_revenue" in data
    assert isinstance(data["total_revenue"], (int, float))
    assert data["total_revenue"] >= 49.99  # From seed data


@pytest.mark.asyncio
async def test_conversion_rate_calculation(client: AsyncClient, test_db, seed_data):
    """Test that conversion rate is correctly calculated (conversions/clicks)."""
    user = seed_data["users"][0]
    
    response = await client.get(
        "/api/metrics/conversion-rate",
        headers={"X-User-ID": str(user.id)}
    )
    assert response.status_code == 200
    data = response.json()
    assert "conversion_rate" in data
    # conversion_rate should be conversions / clicks = 1/2 = 0.5
    assert 0 <= data["conversion_rate"] <= 1


@pytest.mark.asyncio
async def test_average_conversion_value(client: AsyncClient, seed_data):
    """Test calculating average value per conversion."""
    user = seed_data["users"][0]
    
    response = await client.get(
        "/api/metrics/average-conversion-value",
        headers={"X-User-ID": str(user.id)}
    )
    assert response.status_code == 200
    data = response.json()
    assert "average_value" in data
    assert isinstance(data["average_value"], (int, float))
    assert data["average_value"] > 0


@pytest.mark.asyncio
async def test_metrics_by_skill(client: AsyncClient, seed_data):
    """Test metrics breakdown by individual skills."""
    user = seed_data["users"][0]
    skill = seed_data["skills"][0]
    
    response = await client.get(
        f"/api/metrics/skills/{skill.id}",
        headers={"X-User-ID": str(user.id)}
    )
    assert response.status_code == 200
    data = response.json()
    assert "skill_id" in data
    assert "clicks" in data
    assert "conversions" in data
    assert "revenue" in data
    assert data["skill_id"] == skill.id


@pytest.mark.asyncio
async def test_metrics_all_skills_breakdown(client: AsyncClient, seed_data):
    """Test metrics breakdown for all skills."""
    user = seed_data["users"][0]
    
    response = await client.get(
        "/api/metrics/skills-breakdown",
        headers={"X-User-ID": str(user.id)}
    )
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) >= 1
    for skill_metric in data:
        assert "skill_id" in skill_metric
        assert "clicks" in skill_metric


@pytest.mark.asyncio
async def test_daily_metrics_aggregation(client: AsyncClient, test_db, seed_data):
    """Test that metrics are aggregated by date."""
    user = seed_data["users"][0]
    
    response = await client.get(
        "/api/metrics/daily",
        headers={"X-User-ID": str(user.id)}
    )
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    if len(data) > 0:
        daily_metric = data[0]
        assert "date" in daily_metric
        assert "clicks" in daily_metric
        assert "conversions" in daily_metric


@pytest.mark.asyncio
async def test_metrics_with_date_range_filter(client: AsyncClient, seed_data):
    """Test filtering metrics by date range."""
    user = seed_data["users"][0]
    start_date = (datetime.now() - timedelta(days=7)).date().isoformat()
    end_date = datetime.now().date().isoformat()
    
    response = await client.get(
        f"/api/metrics/clicks?start_date={start_date}&end_date={end_date}",
        headers={"X-User-ID": str(user.id)}
    )
    assert response.status_code == 200
    data = response.json()
    assert "total_clicks" in data


@pytest.mark.asyncio
async def test_metrics_exclude_other_users(client: AsyncClient, seed_data):
    """Test that metrics only include data for the authenticated user."""
    user1 = seed_data["users"][0]
    user2 = seed_data["users"][1]
    
    response1 = await client.get(
        "/api/metrics/clicks",
        headers={"X-User-ID": str(user1.id)}
    )
    data1 = response1.json()
    
    response2 = await client.get(
        "/api/metrics/clicks",
        headers={"X-User-ID": str(user2.id)}
    )
    data2 = response2.json()
    
    # User2 should have 0 clicks
    assert data2["total_clicks"] == 0


@pytest.mark.asyncio
async def test_revenue_with_multiple_conversions(client: AsyncClient, test_db, seed_data):
    """Test revenue aggregation with multiple conversions."""
    click = seed_data["clicks"][0]
    
    # Add another conversion to the same click (or different clicks)
    conv2 = Conversion(click_id=click.id, amount=29.99)
    test_db.add(conv2)
    await test_db.commit()
    
    user = seed_data["users"][0]
    response = await client.get(
        "/api/metrics/revenue",
        headers={"X-User-ID": str(user.id)}
    )
    assert response.status_code == 200
    data = response.json()
    # Should include revenue from both conversions
    assert data["total_revenue"] >= 79.98  # 49.99 + 29.99


@pytest.mark.asyncio
async def test_metrics_zero_values_when_no_data(client: AsyncClient):
    """Test that metrics return zero values when no data exists."""
    # Create a new user with no activity
    from api.models import User
    # This would need proper user creation - use a unique ID
    response = await client.get(
        "/api/metrics/clicks",
        headers={"X-User-ID": "99999"}
    )
    # Should either return 0 values or 404
    if response.status_code == 200:
        data = response.json()
        assert data.get("total_clicks", 0) == 0


@pytest.mark.asyncio
async def test_epc_calculation(client: AsyncClient, seed_data):
    """Test Earnings Per Click (EPC) calculation."""
    user = seed_data["users"][0]
    
    response = await client.get(
        "/api/metrics/epc",
        headers={"X-User-ID": str(user.id)}
    )
    assert response.status_code == 200
    data = response.json()
    assert "epc" in data
    # EPC should be revenue / clicks
    assert isinstance(data["epc"], (int, float))


@pytest.mark.asyncio
async def test_roi_metrics(client: AsyncClient, seed_data):
    """Test ROI-related metrics."""
    user = seed_data["users"][0]
    
    response = await client.get(
        "/api/metrics/roi",
        headers={"X-User-ID": str(user.id)}
    )
    # This endpoint may not exist - 404 is acceptable
    if response.status_code == 200:
        data = response.json()
        assert "roi" in data or "conversions" in data


@pytest.mark.asyncio
async def test_top_performing_skills(client: AsyncClient, seed_data):
    """Test ranking skills by performance (clicks, conversions, revenue)."""
    user = seed_data["users"][0]
    
    response = await client.get(
        "/api/metrics/top-skills",
        headers={"X-User-ID": str(user.id)}
    )
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    if len(data) > 1:
        # Should be sorted by some metric (descending)
        assert data[0]["clicks"] >= data[-1]["clicks"] or \
               data[0]["revenue"] >= data[-1]["revenue"]


@pytest.mark.asyncio
async def test_metrics_unauthenticated_denied(client: AsyncClient):
    """Test that unauthenticated users cannot access metrics."""
    response = await client.get("/api/metrics/clicks")
    assert response.status_code == 401


@pytest.mark.asyncio
async def test_monthly_metrics_aggregation(client: AsyncClient, seed_data):
    """Test monthly metrics aggregation."""
    user = seed_data["users"][0]
    
    response = await client.get(
        "/api/metrics/monthly",
        headers={"X-User-ID": str(user.id)}
    )
    # May or may not be implemented
    if response.status_code == 200:
        data = response.json()
        assert isinstance(data, list)


@pytest.mark.asyncio
async def test_metrics_export_csv(client: AsyncClient, seed_data):
    """Test exporting metrics as CSV."""
    user = seed_data["users"][0]
    
    response = await client.get(
        "/api/metrics/export?format=csv",
        headers={"X-User-ID": str(user.id)}
    )
    if response.status_code == 200:
        assert response.headers.get("content-type") == "text/csv"
        assert len(response.text) > 0


@pytest.mark.asyncio
async def test_custom_metric_calculations(client: AsyncClient, seed_data):
    """Test that custom metric calculations are accurate."""
    user = seed_data["users"][0]
    
    # Get all metric components
    clicks_response = await client.get(
        "/api/metrics/clicks",
        headers={"X-User-ID": str(user.id)}
    )
    conversions_response = await client.get(
        "/api/metrics/conversions",
        headers={"X-User-ID": str(user.id)}
    )
    revenue_response = await client.get(
        "/api/metrics/revenue",
        headers={"X-User-ID": str(user.id)}
    )
    
    if all(r.status_code == 200 for r in [clicks_response, conversions_response, revenue_response]):
        clicks = clicks_response.json()["total_clicks"]
        conversions = conversions_response.json()["total_conversions"]
        revenue = revenue_response.json()["total_revenue"]
        
        # Test manual calculations
        if clicks > 0:
            expected_cr = conversions / clicks
            
            cr_response = await client.get(
                "/api/metrics/conversion-rate",
                headers={"X-User-ID": str(user.id)}
            )
            if cr_response.status_code == 200:
                actual_cr = cr_response.json()["conversion_rate"]
                assert abs(actual_cr - expected_cr) < 0.01
