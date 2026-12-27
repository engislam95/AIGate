"""add full name to users

Revision ID: 09be2a78cd5a
Revises: 7a220cce8e57
Create Date: 2026-12-26 17:12:15.582155

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '09be2a78cd5a'
down_revision: Union[str, Sequence[str], None] = '7a220cce8e57'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column(
        "users",
        sa.Column("fullName", sa.String(length=255), nullable=True),
    )

    op.execute(
        'UPDATE users SET "fullName" = \'Existing User \' || id::text '
        'WHERE "fullName" IS NULL'
    )

    op.alter_column(
        "users",
        "fullName",
        existing_type=sa.String(length=255),
        nullable=False,
    )


def downgrade() -> None:
    op.drop_column("users", "fullName")