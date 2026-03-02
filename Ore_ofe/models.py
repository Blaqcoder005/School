from sqlalchemy import Column, Integer, String, DateTime
from datetime import datetime
from database import Base

class Admin(Base):
    __tablename__ = "admins"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True)
    password = Column(String)

class Application(Base):
    __tablename__ = "applications"

    id = Column(Integer, primary_key=True, index=True)
    student_name = Column(String)
    parent_name = Column(String)
    class_level = Column(String)
    submitted_at = Column(DateTime, default=datetime.utcnow)
