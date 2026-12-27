import { useEffect, useState } from "react";
import { loadTokenizer, type Tokenizer, type TokenizerName } from "./tokenizer";

export function useTokenizer(name: TokenizerName) {
  const [state, setState] = useState<{ name?: TokenizerName; tokenizer?: Tokenizer }>({});
  const [hasFailed, setHasFailed] = useState(false);
  useEffect(() => {
    let isCurrent = true;
    loadTokenizer(name).then(
      (tokenizer) => {
        if (!isCurrent) return;
        setState({ name, tokenizer });
        setHasFailed(false);
      },
      () => isCurrent && setHasFailed(true),
    );
    return () => {
      isCurrent = false;
    };
  }, [name]);
  return { tokenizer: state.name === name ? state.tokenizer : undefined, hasFailed };
}
