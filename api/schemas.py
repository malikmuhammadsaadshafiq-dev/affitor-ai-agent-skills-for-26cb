from datetime import datetime
from typing import Any, Optional
from pydantic import BaseModel, EmailStr


class UserCreate(BaseModel):
    email: EmailStr
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user_id: int
    email: str


class SkillOut(BaseModel):
    id: int
    slug: str
    name: str
    category: str
    description: str
    tags: str
    input_schema_json: str
    output_schema_json: str
    model_config = {"from_attributes": True}


class SkillDetail(SkillOut):
    prompt_template: str


class RunOut(BaseModel):
    id: int
    skill_id: int
    inputs_json: str
    output_text: str
    created_at: datetime
    favorited: bool
    model_config = {"from_attributes": True}


class SkillRunRequest(BaseModel):
    inputs: dict[str, Any] = {}


class ClickRequest(BaseModel):
    link_slug: str


class ConversionCreate(BaseModel):
    click_id: int
    amount: float = 0.0


class MetricsOut(BaseModel):
    total_clicks: int
    total_conversions: int
    total_revenue: float
    epc: float
