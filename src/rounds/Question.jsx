import AnswerForm from "../components/AnswerForm.jsx";
import RoundIcon from "../components/RoundIcon.jsx";
import { TIER_COLORS } from "../data/colors.js";
import { findAnswer } from "../lib/answers.js";
import { QUESTIONS_PER_DAY, TIER_NAMES, TIER_POINTS } from "../lib/scoring.js";

const QUESTION_ROUND = 1; // any question round has the same picture

export default function Question({ index, question, send }) {
  const check = (typed) => {
    const found = findAnswer(question, typed);
    if (found) send({ type: "answered", question: index, ...found });
    else send({ type: "say", message: "Not on the list. Check the spelling or try another." });
  };

  return (
    <>
      <p className="eyebrow">
        <RoundIcon round={QUESTION_ROUND} />
        Question {index + 1} of {QUESTIONS_PER_DAY}
      </p>
      <p className="prompt big">{question.text}</p>
      <AnswerForm type="text" label="Your answer" onSubmit={check} />
      <ul className="worth" aria-label="Points for each kind of answer">
        {TIER_NAMES.map((name, tier) => (
          <li key={name} style={{ "--c": TIER_COLORS[tier] }}>
            {name} <b>{TIER_POINTS[tier]}</b>
          </li>
        ))}
      </ul>
    </>
  );
}
