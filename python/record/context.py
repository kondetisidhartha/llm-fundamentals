"""Records what the model answers when it sees less and less of a conversation:
uv run python/record/context.py
"""

from ask import chat, save

MESSAGES = [
    ("user", "Hi, I'm Priya. I have a strong nut allergy."),
    ("assistant", "Hi Priya! Thanks for telling me. I will keep it in mind."),
    ("user", "I'm planning a dinner for six friends on Saturday."),
    ("assistant", "That sounds lovely. What kind of food do you like?"),
    ("user", "Something Italian would be great."),
    ("assistant", "Then start with a tomato salad, followed by mushroom risotto."),
    ("user", "Perfect. I also need some music."),
    ("assistant", "Try quiet Italian jazz during the meal."),
    ("user", "Which dessert should I make? Answer in one sentence, and use my name if you know it."),
]


if __name__ == "__main__":
    messages = [{"role": role, "content": text} for role, text in MESSAGES]
    # answers[2] is the answer when the two oldest messages are gone.
    answers = [chat(messages[dropped:]) for dropped in range(len(messages))]
    save("context", {"messages": messages, "answers": answers})
