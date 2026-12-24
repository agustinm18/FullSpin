import { useState } from "react";
import AnswerForm from "../components/AnswerForm.jsx";
import RoundIcon from "../components/RoundIcon.jsx";
import titleCase from "../components/titleCase.js";
import { TIER_COLORS } from "../data/colors.js";
import { findAnswer, suggestAnswer } from "../lib/answers.js";
import { QUESTIONS_PER_DAY, TIER_NAMES, TIER_POINTS } from "../lib/scoring.js";

const QUESTION_ROUND = 1; // any question round has the same picture
const FITS = 20; // letters that fit in the answer box on a phone

export default function Question({ index, question, send }) {
  const [meant, setMeant] = useState(null); // the answer a mistyping was corrected to

  const check = (typed) => {
    const found = findAnswer(question, typed);
    if (found) {
      send({ type: "answered", question: index, ...found });
      return;
    }
    const answer = suggestAnswer(question, typed);
    setMeant(answer);
    send({ type: "say", message: answer ? "" : "Not on the list. Check the spelling or try another." });
    // The right spelling goes in the box, so submitting again accepts it.
    return answer && titleCase(answer);
  };

  return (
    <>
      <p className="eyebrow">
        <RoundIcon round={QUESTION_ROUND} />
        Question {index + 1} of {QUESTIONS_PER_DAY}
      </p>
      <p className="prompt big">{question.text}</p>
      {/* Always here, so nothing moves when the words appear */}
      <p className="meant" role="status">
        {meant && (
          <>
            Did you mean to say:{" "}
            {/* The box shows the answer. A long one gets cut off there, so show it here as well. */}
            <span className={meant.length > FITS ? undefined : "visually-hidden"}>{titleCase(meant)}</span>
          </>
        )}
      </p>
      <AnswerForm
        type="text"
        label="Your answer"
        onSubmit={check}
        onEdit={() => setMeant(null)}
        button={meant ? "Yes" : "Enter"}
      />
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
