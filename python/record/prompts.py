"""Records the answers to all versions of a prompt: uv run python/record/prompts.py"""

from itertools import combinations

from ask import chat, save

EMAIL = """Hi, I ordered a coffee machine on 3 December. It arrived yesterday, but the glass is broken \
and the box was already open. This is the second time! I don't want a new one. \
Regards, Lena Vogt"""

# In the order in which they appear in the prompt
PARTS = {
    "context": "You help the support team of an online shop. They read hundreds of emails a day.",
    "task": "Say what went wrong and what the customer wants.",
    "example": """Example:
Email: "My lamp never came. Please send it again. Tom"
Answer:
Problem: Lamp not delivered
Wants: New delivery""",
    "format": 'Answer in two lines that start with "Problem:" and "Wants:". Use at most 6 words per line.',
}
BASE = f'Look at this email:\n"{EMAIL}"'


def make_prompt(chosen: tuple[str, ...]) -> str:
    return "\n\n".join([*(PARTS[name] for name in PARTS if name in chosen), BASE])


if __name__ == "__main__":
    answers = {
        "+".join(chosen): chat([{"role": "user", "content": make_prompt(chosen)}])
        for size in range(len(PARTS) + 1)
        for chosen in combinations(PARTS, size)
    }
    save("prompts", {"base": BASE, "parts": PARTS, "answers": answers})
