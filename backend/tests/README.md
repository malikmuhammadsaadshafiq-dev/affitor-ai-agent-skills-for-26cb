# Backend Test Suite

Comprehensive pytest test suite for the Affitor API.

## Test Coverage

### API Tests (`test_skills_api.py`)
- ✅ Skills list endpoint with pagination
- ✅ Filter by category, tier, tags
- ✅ Search functionality
- ✅ Skill detail endpoint
- ✅ Combined filters
- ✅ Sorting

**Tests:** 10 test functions

### Skill Execution Tests (`test_skill_run.py`)
- ✅ Skill run creates database row
- ✅ Streaming response support
- ✅ Output persistence
- ✅ Mock LLM integration
- ✅ Input validation against schema
- ✅ Authentication requirement
- ✅ Execution time tracking
- ✅ Error handling
- ✅ Run history retrieval

**Tests:** 9 test functions

### Authentication Tests (`test_auth.py`)
- ✅ User signup with validation
- ✅ Password strength validation
- ✅ Duplicate email detection
- ✅ Login with credentials
- ✅ Invalid credentials rejection
- ✅ Inactive user handling
- ✅ JWT token structure and claims
- ✅ JWT validation for requests
- ✅ Expired token rejection
- ✅ Missing/malformed auth header
- ✅ Get current user endpoint
- ✅ Password hashing security
- ✅ Logout token invalidation

**Tests:** 13 test functions

### Tracking Tests (`test_tracking.py`)
- ✅ Click tracking creates row
- ✅ 302 redirect response
- ✅ Metadata storage (user agent, source, etc.)
- ✅ Invalid affiliate handling
- ✅ Conversion postback linking
- ✅ Conversion persistence
- ✅ Commission calculation
- ✅ Idempotent postbacks
- ✅ Orphaned conversion handling
- ✅ Session cookie setting
- ✅ Validation of postback fields
- ✅ Multiple products per session

**Tests:** 12 test functions

### Metrics Tests (`test_metrics.py`)
- ✅ Total clicks aggregation
- ✅ Total conversions aggregation
- ✅ Conversion rate calculation
- ✅ Total revenue calculation
- ✅ Average order value
- ✅ Time range filtering
- ✅ Breakdown by affiliate
- ✅ Breakdown by product
- ✅ Commission tracking
- ✅ Daily breakdown
- ✅ CTR calculation
- ✅ Authentication requirement
- ✅ Timezone handling
- ✅ Response caching

**Tests:** 14 test functions

**Total: 58 test functions**

## Running Tests

### All Tests
```bash
pytest
```

### Specific Test File
```bash
pytest backend/tests/test_skills_api.py
pytest backend/tests/test_auth.py
```

### Specific Test
```bash
pytest backend/tests/test_skills_api.py::test_skills_list_returns_seeded_skills
```

### With Verbose Output
```bash
pytest -v
```

### With Coverage Report
```bash
pytest --cov=api --cov-report=html
```

### Run Only Fast Tests (skip slow)
```bash
pytest -m "not slow"
```

### Run in Parallel
```bash
pytest -n auto
```

## Test Fixtures

### Database Fixtures
- `engine`: Async SQLAlchemy engine with in-memory SQLite
- `db`: AsyncSession for database operations
- `override_get_db`: Dependency override for FastAPI

### User Fixtures
- `user`: Test user with credentials
- `user_token`: JWT token for test user
- `admin_user`: Admin user for privileged operations
- `admin_token`: JWT token for admin

### HTTP Client
- `client`: AsyncClient with FastAPI app

### Factory Fixtures
- `create_test_skill`: Create skills with custom properties
- `create_test_affiliate`: Create affiliates
- `create_test_click`: Create click records
- `create_test_conversion`: Create conversion records

## Test Database

Tests use an in-memory SQLite database that's created fresh for each test session and torn down after. This ensures:
- ✅ Test isolation
- ✅ Fast execution
- ✅ No side effects
- ✅ Clean state for each test

## Mocking Strategy

### LLM Client
All tests that call the LLM use mocks to avoid:
- Network calls
- Rate limiting
- Authentication issues
- Unpredictable latency

```python
with patch("api.core.llm_client.complete_with_tools") as mock_llm:
    mock_llm.return_value = {"result": "mocked response"}
    # Test code here
```

## Edge Cases Covered

### Authentication
- Empty password
- Mismatched passwords
- Invalid email format
- Duplicate email
- SQL injection attempts
- JWT expiration
- Token tampering

### API
- Pagination boundaries (0, negative, huge values)
- Invalid filter combinations
- Non-existent resources
- Missing required fields
- Invalid data types

### Tracking
- Missing click for conversion
- Duplicate postbacks
- Invalid amounts (negative, zero)
- Missing session tracking
- Commission rate precision

### Metrics
- Empty dataset
- Date range edge cases
- Zero conversions
- Division by zero (CTR, AOV)
- Timezone boundaries

## Performance Expectations

- Full suite: < 30 seconds
- Single test: < 1 second average
- Database operations: < 100ms

## Continuous Integration

Tests are designed to work in CI/CD:
- No external dependencies required
- No network calls
- Deterministic results
- Fast execution
- Clear failure messages

### GitHub Actions Example
```yaml
- name: Run Backend Tests
  run: |
    cd backend
    pip install -r requirements.txt pytest pytest-asyncio pytest-cov
    pytest --cov=api --cov-report=xml
```

## Debugging Tests

### Print Test Info
```bash
pytest -v -s
```

### Drop into Debugger
```python
import pdb; pdb.set_trace()
```

### Inspect Database State
```python
# In test
result = await db.execute(select(Click))
clicks = result.scalars().all()
print(clicks)
```

### Increase Timeout for Slow Machines
```python
@pytest.mark.asyncio
async def test_something(client):
    response = await client.get("/api/endpoint")
    # Use longer timeouts if needed
```

## Common Issues

### "Module not found" errors
```bash
cd backend
pip install -e .
```

### Database locked
- Tests create fresh in-memory DB for each run
- If error persists, check for old pytest processes

### Async event loop issues
- Ensure `pytest-asyncio` is installed
- Check `conftest.py` has proper async fixtures

## Adding New Tests

1. **Create test file** or add to existing file
2. **Use fixtures** from conftest.py
3. **Follow naming**: `test_<feature>_<scenario>`
4. **Add docstring**: Describe what's being tested
5. **Mark if async**: `@pytest.mark.asyncio`
6. **Run and verify**: `pytest backend/tests/test_new.py -v`

Example:
```python
@pytest.mark.asyncio
async def test_new_feature_happy_path(client: AsyncClient, db: AsyncSession):
    """Test that new feature works in happy path."""
    # Setup
    user = User(email="test@example.com", ...)
    db.add(user)
    await db.commit()
    
    # Execute
    response = await client.get("/api/new-endpoint")
    
    # Verify
    assert response.status_code == 200
    assert "expected_field" in response.json()
```

## Test Maintenance

### Regular Updates
- Update mock responses when API changes
- Add tests for new endpoints
- Expand edge cases as bugs are found
- Review slow tests and optimize

### Test Cleanup
- Remove tests for deprecated features
- Consolidate duplicate test logic
- Extract common patterns to fixtures

## References

- [Pytest Documentation](https://docs.pytest.org/)
- [pytest-asyncio](https://github.com/pytest-dev/pytest-asyncio)
- [SQLAlchemy Testing](https://docs.sqlalchemy.org/en/14/orm/session_basics.html)
- [FastAPI Testing](https://fastapi.tiangolo.com/advanced/testing-dependencies/)
