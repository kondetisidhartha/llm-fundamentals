# LLM Fundamentals

Play with the ideas behind large language models instead of only reading about them.

The start page lists 17 topics in three levels: Basic, Intermediate and Advanced.
Every topic has the same order: a short explanation, things to try, interview questions and a Python example.

| Basic              | What you can try                                                      |
| ------------------ | --------------------------------------------------------------------- |
| **Tokens**         | See the tokens of your own text, build a tokenizer, compare languages |
| **Next word**      | Change temperature and top-p, write a sentence with the model         |
| **Embeddings**     | Explore a map of words, search by meaning                             |
| **Context window** | Make a model forget, see why long chats get expensive                 |
| **Prompts**        | Build a prompt part by part and check the answers                     |

| Intermediate         | What you can try                                                               |
| -------------------- | ------------------------------------------------------------------------------ |
| **Attention**        | See which words a real model connects, calculate attention by hand             |
| **Training**         | Train a tiny language model in the browser                                     |
| **Fine-tuning**      | Teach it something new and see what it forgets, find bad training examples     |
| **RAG**              | Compare answers with and without documents, cut a text into chunks             |
| **Tools and agents** | Follow an agent step by step and see how a check in code stops a wrong answer  |
| **Evaluation**       | Compare two prompts, test a model as a judge, see how many test cases you need |

| Advanced                   | What you can try                                                  |
| -------------------------- | ----------------------------------------------------------------- |
| **Transformer**            | Look at the parts of a model, follow one word through all layers  |
| **KV cache**               | Write with and without a cache, see measured waiting times        |
| **Quantization**           | Squeeze a model until it breaks, see which models fit on a laptop |
| **LoRA**                   | Switch small adapters on and off                                  |
| **Learning from feedback** | Vote for better names, and see how a model tricks a judge         |
| **Mixture of experts**     | Train a team of experts and see who does the work                 |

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
src/shared/      What all pages share: layout, quiz, bars, list of topics
src/<topic>/     One folder for every topic, with its recorded data
python/          The Python examples that the pages show
python/record/   Records the predictions, embeddings and answers
```

## Real data

The predictions, tool calls, waiting times and answers were recorded with Llama 3.2 (3B) in [Ollama](https://ollama.com), the embeddings
and the attention with [bge-small-en-v1.5](https://huggingface.co/BAAI/bge-small-en-v1.5). To record them again, start Ollama and run the
scripts in `python/record/`.

The tokens come from [gpt-tokenizer](https://github.com/niieani/gpt-tokenizer), a JavaScript version of OpenAI's
[tiktoken](https://github.com/openai/tiktoken).
