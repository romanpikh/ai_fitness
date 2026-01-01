from datetime import datetime

from app.core.database import Base
from sqlalchemy import Column, Integer, Float, DateTime, ForeignKey, String, Text
from sqlalchemy.orm import relationship
from sqlalchemy.dialects.postgresql import UUID


class WorkoutLog(Base):
    __tablename__ = "workout_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(UUID(as_uuid=True), ForeignKey("user.id", ondelete="CASCADE"))

    workout_type = Column(String, nullable=False)  # cardio / strength / yoga / etc
    duration_minutes = Column(Integer, nullable=True)
    calories_burned = Column(Float, nullable=True)
    notes = Column(Text, nullable=True)  # "5 km run",

    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="workout_logs", passive_deletes=True)