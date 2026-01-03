"""Add profile fields to User model

Revision ID: 8f7b5495666e
Revises: a8abbe9a8942
Create Date: 2026-01-02 22:35:38.257964

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision: str = '8f7b5495666e'
down_revision: Union[str, Sequence[str], None] = 'a8abbe9a8942'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema - Add new profile fields."""

    # Update GoalEnum to add new values
    op.execute("ALTER TYPE goalenum ADD VALUE IF NOT EXISTS 'gain_muscle'")
    op.execute("ALTER TYPE goalenum ADD VALUE IF NOT EXISTS 'improve_fitness'")
    op.execute("ALTER TYPE goalenum ADD VALUE IF NOT EXISTS 'increase_strength'")
    op.execute("ALTER TYPE goalenum ADD VALUE IF NOT EXISTS 'improve_endurance'")

    # Add new columns to user table
    op.add_column('user', sa.Column('target_weight', sa.Float(), nullable=True))
    op.add_column('user', sa.Column('target_body_fat', sa.Float(), nullable=True))
    op.add_column('user', sa.Column('weekly_workout_goal', sa.Integer(), server_default='4', nullable=True))
    op.add_column('user', sa.Column('daily_step_goal', sa.Integer(), server_default='10000', nullable=True))

    # Nutrition goals
    op.add_column('user', sa.Column('calorie_goal', sa.Integer(), nullable=True))
    op.add_column('user', sa.Column('protein_goal', sa.Integer(), nullable=True))
    op.add_column('user', sa.Column('carbs_goal', sa.Integer(), nullable=True))
    op.add_column('user', sa.Column('fats_goal', sa.Integer(), nullable=True))

    # Preferences
    op.add_column('user', sa.Column('weight_unit', sa.String(), server_default='kg', nullable=True))
    op.add_column('user', sa.Column('distance_unit', sa.String(), server_default='km', nullable=True))

    # Notifications
    op.add_column('user', sa.Column('workout_reminders', sa.Boolean(), server_default='true', nullable=True))
    op.add_column('user', sa.Column('meal_reminders', sa.Boolean(), server_default='true', nullable=True))
    op.add_column('user', sa.Column('progress_updates', sa.Boolean(), server_default='true', nullable=True))


def downgrade() -> None:
    """Downgrade schema - Remove profile fields."""

    # Remove columns from user table
    op.drop_column('user', 'progress_updates')
    op.drop_column('user', 'meal_reminders')
    op.drop_column('user', 'workout_reminders')
    op.drop_column('user', 'distance_unit')
    op.drop_column('user', 'weight_unit')
    op.drop_column('user', 'fats_goal')
    op.drop_column('user', 'carbs_goal')
    op.drop_column('user', 'protein_goal')
    op.drop_column('user', 'calorie_goal')
    op.drop_column('user', 'daily_step_goal')
    op.drop_column('user', 'weekly_workout_goal')
    op.drop_column('user', 'target_body_fat')
    op.drop_column('user', 'target_weight')

    # Note: Cannot easily remove values from PostgreSQL ENUM
    # Would need to recreate the enum type, which is complex
    # For now, leaving the new enum values in place on downgrade
