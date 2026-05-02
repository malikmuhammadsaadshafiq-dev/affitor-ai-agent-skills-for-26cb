import os
from typing import AsyncGenerator
from openai import AsyncOpenAI

_client = AsyncOpenAI(
    api_key=os.getenv("NVIDIA_API_KEY", ""),
    base_url=os.getenv("NVIDIA_BASE_URL", "https://integrate.api.nvidia.com/v1"),
    timeout=300.0,
)

MODEL = os.getenv("NVIDIA_MODEL", "nvidia/kimi-k2-instruct")

SYSTEM = (
    "You are Affitor, an expert affiliate marketing AI. "
    "Provide detailed, actionable, and specific responses tailored for affiliate marketers."
)


async def stream_skill(prompt: str) -> AsyncGenerator[str, None]:
    """Stream LLM response token by token."""
    stream = await _client.chat.completions.create(
        model=MODEL,
        messages=[
            {"role": "system", "content": SYSTEM},
            {"role": "user", "content": prompt},
        ],
        stream=True,
        max_tokens=2000,
    )
    async for chunk in stream:
        delta = chunk.choices[0].delta.content if chunk.choices else None
        if delta:
            yield delta


async def complete_skill(prompt: str) -> str:
    """Non-streaming completion."""
    resp = await _client.chat.completions.create(
        model=MODEL,
        messages=[
            {"role": "system", "content": SYSTEM},
            {"role": "user", "content": prompt},
        ],
        max_tokens=2000,
    )
    return resp.choices[0].message.content or ""
