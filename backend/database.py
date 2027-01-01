
import sqlite3
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[1]

DATABASE_PATH = PROJECT_ROOT / "database" / "promptyar.db"
PROMPTS_DIRECTORY = PROJECT_ROOT / "storage" / "prompts"


def get_connection():
    connection = sqlite3.connect(DATABASE_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def get_all_prompts(search: str = ""):
    connection = get_connection()

    try:
        if search:
            rows = connection.execute(
                """
                SELECT id, title, prompt_text, language,
                       model_name, image_path, created_at
                FROM prompts
                WHERE title LIKE ? OR prompt_text LIKE ?
                ORDER BY id ASC
                """,
                (f"%{search}%", f"%{search}%")
            ).fetchall()
        else:
            rows = connection.execute(
                """
                SELECT id, title, prompt_text, language,
                       model_name, image_path, created_at
                FROM prompts
                ORDER BY id ASC
                """
            ).fetchall()

        return [dict(row) for row in rows]

    finally:
        connection.close()


def get_prompt_by_id(prompt_id: int):
    connection = get_connection()

    try:
        row = connection.execute(
            """
            SELECT id, title, prompt_text, language,
                   model_name, image_path, created_at
            FROM prompts
            WHERE id = ?
            """,
            (prompt_id,)
        ).fetchone()

        return dict(row) if row else None

    finally:
        connection.close()
