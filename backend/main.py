
from pathlib import Path

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from database import (
    get_all_prompts,
    get_prompt_by_id,
    PROJECT_ROOT,
    PROMPTS_DIRECTORY
)

app = FastAPI(
    title="PromptYar API",
    description="Personal AI Prompt Library API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

app.mount(
    "/images",
    StaticFiles(directory=str(PROMPTS_DIRECTORY)),
    name="images"
)


@app.get("/")
def home():
    return {
        "message": "PromptYar API is running",
        "status": "success"
    }


@app.get("/api/prompts")
def read_prompts(search: str = Query(default="")):
    prompts = get_all_prompts(search)

    for prompt in prompts:
        prompt["image_url"] = (
            f"/images/{prompt['image_path'].split('/')[-2]}/"
            f"{Path(prompt['image_path']).name}"
        )

    return {
        "count": len(prompts),
        "results": prompts
    }


@app.get("/api/prompts/{prompt_id}")
def read_prompt(prompt_id: int):
    prompt = get_prompt_by_id(prompt_id)

    if prompt is None:
        raise HTTPException(
            status_code=404,
            detail="Prompt not found"
        )

    folder_name = Path(prompt["image_path"]).parent.name

    prompt["image_url"] = (
        f"/images/{folder_name}/{Path(prompt['image_path']).name}"
    )

    return prompt
