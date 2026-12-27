// The real tokenizers of OpenAI models. Their token lists are large, so each one loads when needed.

export type TokenizerName = "o200k_base" | "cl100k_base";

type Encoding = {
  encode: (text: string, options: { disallowedSpecial: Set<string> }) => number[];
  decode: (ids: number[]) => string;
};

/** Usually one token. Some characters, like 🦜, need several tokens for a single character. */
export type Piece = { text: string; ids: number[] };

export type Tokenizer = { split: (text: string) => Piece[]; count: (text: string) => number };

const LOADERS: Record<TokenizerName, () => Promise<Encoding>> = {
  o200k_base: () => import("gpt-tokenizer/encoding/o200k_base"),
  cl100k_base: () => import("gpt-tokenizer/encoding/cl100k_base"),
};

const loaded = new Map<TokenizerName, Promise<Tokenizer>>();

export function loadTokenizer(name: TokenizerName): Promise<Tokenizer> {
  let tokenizer = loaded.get(name);
  if (!tokenizer) {
    tokenizer = LOADERS[name]().then(makeTokenizer);
    tokenizer.catch(() => loaded.delete(name)); // So that the next visit can try again
    loaded.set(name, tokenizer);
  }
  return tokenizer;
}

function makeTokenizer({ encode, decode }: Encoding): Tokenizer {
  // Text like <|endoftext|> is treated as normal text, because it is only shown here.
  const toIds = (text: string) => encode(text, { disallowedSpecial: new Set() });

  function split(text: string): Piece[] {
    const pieces: Piece[] = [];
    let ids: number[] = [];
    let position = 0;
    for (const id of toIds(text)) {
      ids.push(id);
      const part = decode(ids);
      // Half a character cannot be shown, so it waits for its next token.
      if (text.startsWith(part, position)) {
        pieces.push({ text: part, ids });
        position += part.length;
        ids = [];
      }
    }
    if (ids.length) pieces.push({ text: text.slice(position), ids });
    return pieces;
  }

  return { split, count: (text) => toIds(text).length };
}
