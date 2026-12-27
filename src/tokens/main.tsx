import code from "../../python/tokens.py?raw";
import { show } from "../shared/show";
import { TopicPage } from "../shared/TopicPage";
import { QUESTIONS } from "./content";
import { Explanation } from "./Explanation";
import { Languages } from "./Languages";
import { MergeMachine } from "./MergeMachine";
import { Pieces } from "./Pieces";
import { Playground } from "./Playground";
import { Strawberry } from "./Strawberry";
import { TokensQuiz } from "./TokensQuiz";
import { useTokenizer } from "./useTokenizer";

const HEADLINE = "LLMs don't read words";

function TokensPage() {
  const { tokenizer, hasFailed } = useTokenizer("o200k_base");
  return (
    <TopicPage
      path="/tokens/"
      headline={tokenizer ? <Pieces pieces={tokenizer.split(HEADLINE)} showIds /> : HEADLINE}
      headlineText={HEADLINE}
      lead={
        hasFailed ? (
          "The list of tokens could not be loaded. Please check your connection and reload the page."
        ) : (
          <>
            They read <strong>tokens</strong>: small pieces of text, each with a number. The numbers
            above are the real ones, and they are all that the model gets.
          </>
        )
      }
      sections={[
        {
          id: "what",
          label: "What it is",
          title: "What is a token?",
          content: <Explanation tokenizer={tokenizer} />,
        },
        {
          id: "play",
          label: "Play",
          title: "See your own text as tokens",
          content: <Playground tokenizer={tokenizer} />,
        },
        {
          id: "guess",
          label: "Guess",
          title: "How many tokens? Take a guess",
          content: <TokensQuiz tokenizer={tokenizer} />,
        },
        {
          id: "build",
          label: "Build",
          title: "Build your own tokenizer",
          content: <MergeMachine />,
        },
        {
          id: "compare",
          label: "Compare",
          title: "The same sentence can cost more",
          content: <Languages />,
        },
        {
          id: "strawberry",
          label: "Strawberry",
          title: "Now you are the model",
          content: <Strawberry tokenizer={tokenizer} />,
        },
      ]}
      questions={QUESTIONS}
      code={code}
    />
  );
}

show(<TokensPage />);
