from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from api.database import Base


class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True)
    email = Column(String, unique=True, nullable=False)
    password_hash = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    runs = relationship("Run", back_populates="user")
    affiliate_links = relationship("AffiliateLink", back_populates="user")


class Skill(Base):
    __tablename__ = "skills"
    id = Column(Integer, primary_key=True)
    slug = Column(String, unique=True, nullable=False)
    name = Column(String, nullable=False)
    category = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    prompt_template = Column(Text, nullable=False)
    input_schema_json = Column(Text, default="{}")
    output_schema_json = Column(Text, default="{}")
    tags = Column(String, default="")


class Run(Base):
    __tablename__ = "runs"
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    skill_id = Column(Integer, ForeignKey("skills.id"))
    inputs_json = Column(Text, default="{}")
    output_text = Column(Text, default="")
    created_at = Column(DateTime, default=datetime.utcnow)
    favorited = Column(Boolean, default=False)
    user = relationship("User", back_populates="runs")
    skill = relationship("Skill")


class AffiliateLink(Base):
    __tablename__ = "affiliate_links"
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    slug = Column(String, unique=True, nullable=False)
    target_url = Column(String, nullable=False)
    network = Column(String, default="")
    user = relationship("User", back_populates="affiliate_links")
    clicks = relationship("Click", back_populates="link")


class Click(Base):
    __tablename__ = "clicks"
    id = Column(Integer, primary_key=True)
    link_id = Column(Integer, ForeignKey("affiliate_links.id"))
    ip = Column(String, default="")
    ua = Column(String, default="")
    referrer = Column(String, default="")
    ts = Column(DateTime, default=datetime.utcnow)
    link = relationship("AffiliateLink", back_populates="clicks")
    conversions = relationship("Conversion", back_populates="click")


class Conversion(Base):
    __tablename__ = "conversions"
    id = Column(Integer, primary_key=True)
    click_id = Column(Integer, ForeignKey("clicks.id"))
    amount = Column(Float, default=0.0)
    ts = Column(DateTime, default=datetime.utcnow)
    click = relationship("Click", back_populates="conversions")
