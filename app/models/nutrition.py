from datetime import datetime

from app.core.database import Base
from sqlalchemy import Column, Integer, Float, DateTime, ForeignKey, String, Text
from sqlalchemy.orm import relationship
from sqlalchemy.dialects.postgresql import UUID


class NutritionLog(Base):
    __tablename__ = "nutrition_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(UUID(as_uuid=True), ForeignKey("user.id", ondelete="CASCADE"))

    meal_type = Column(String, nullable=False)  # breakfast / lunch / dinner / snack
    food_items = Column(Text, nullable=True)    # "2 eggs, 100g chicken"
    calories = Column(Float, nullable=True)
    protein = Column(Float, nullable=True)
    fat = Column(Float, nullable=True)
    carbs = Column(Float, nullable=True)

    created_at = Column(DateTime, default=datetime.now())

    user = relationship("User", back_populates="nutrition_logs", passive_deletes=True)