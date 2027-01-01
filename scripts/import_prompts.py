
from pathlib import Path
import sqlite3

PROJECT_ROOT = Path(__file__).resolve().parents[1]
PROMPTS_DIR = PROJECT_ROOT / "storage" / "prompts"
DATABASE_DIR = PROJECT_ROOT / "database"
DATABASE_PATH = DATABASE_DIR / "promptyar.db"
SCHEMA_PATH = DATABASE_DIR / "schema.sql"

MODEL_NAME = "ChatGPT / DALL·E"


def read_prompt_text(path: Path) -> str:
    return path.read_text(encoding="utf-8-sig").strip()


def main() -> None:
    if not PROMPTS_DIR.exists():
        raise FileNotFoundError(f"Prompt folder not found: {PROMPTS_DIR}")

    DATABASE_DIR.mkdir(parents=True, exist_ok=True)

    with sqlite3.connect(DATABASE_PATH) as connection:
        connection.execute("PRAGMA foreign_keys = ON")
        connection.executescript(
            SCHEMA_PATH.read_text(encoding="utf-8")
        )

        imported = 0
        skipped = 0

        for folder in sorted(PROMPTS_DIR.iterdir()):
            if not folder.is_dir():
                continue

            files = [
                path for path in folder.iterdir()
                if path.is_file()
            ]

            text_files = [
                path for path in files
                if path.suffix.lower() == ".txt"
            ]

            image_files = [
                path for path in files
                if path.suffix.lower() in {".jpg", ".jpeg"}
            ]

            if len(text_files) != 1 or len(image_files) != 1:
                print(
                    f"SKIP {folder.name}: "
                    f"TXT={len(text_files)}, "
                    f"images={len(image_files)}"
                )
                skipped += 1
                continue

            prompt_text = read_prompt_text(text_files[0])

            if not prompt_text:
                print(f"SKIP {folder.name}: prompt text is empty")
                skipped += 1
                continue

            image_path = image_files[0].relative_to(
                PROJECT_ROOT
            ).as_posix()

            number = folder.name.replace("prompt-", "")
            title = f"پرامپت {number}"

            connection.execute(
                """
                INSERT INTO prompts (
                    source_folder,
                    title,
                    prompt_text,
                    language,
                    model_name,
                    image_path,
                    updated_at
                )
                VALUES (?, ?, ?, 'unknown', ?, ?, CURRENT_TIMESTAMP)

                ON CONFLICT(source_folder) DO UPDATE SET
                    title = excluded.title,
                    prompt_text = excluded.prompt_text,
                    model_name = excluded.model_name,
                    image_path = excluded.image_path,
                    updated_at = CURRENT_TIMESTAMP
                """,
                (
                    folder.name,
                    title,
                    prompt_text,
                    MODEL_NAME,
                    image_path
                )
            )

            imported += 1

        connection.commit()

        total = connection.execute(
            "SELECT COUNT(*) FROM prompts"
        ).fetchone()[0]

    print(
        f"Import finished. Processed folders: {imported}; "
        f"skipped: {skipped}; rows in database: {total}"
    )

    print(f"Database: {DATABASE_PATH}")


if __name__ == "__main__":
    main()
