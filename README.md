# LLM Fundamentals

Play with the ideas behind large language models instead of only reading about them.

The start page lists the topics. Each one begins with a short explanation, followed by things to try.

## Topic 1: Tokens

- **Play:** type any text and see its real tokens and their numbers.
- **Guess:** how many tokens does a word have?
- **Build:** make your own tokenizer, one join at a time.
- **Compare:** see why the same sentence costs more in another language.
- **Strawberry:** try to count letters when you only see tokens.
- **Interview:** common questions with short answers.

Built with React and TypeScript. Everything runs in the browser, without a server or an API key.

## Run it

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
git clone https://github.com/kondetisidhartha/llm-fundamentals
cd llm-fundamentals
npm install
npm run dev
```

The same in Python, with [uv](https://docs.astral.sh/uv/):

```bash
uv run python/tokens.py "Hello world"
```

## Tests

```bash
npm test
```

## Folders

```
src/home/     The start page
src/tokens/   The page about tokens
python/       The Python examples that the page shows
```

The tokens come from [gpt-tokenizer](https://github.com/niieani/gpt-tokenizer), a JavaScript version of OpenAI's
[tiktoken](https://github.com/openai/tiktoken).
