import { useState } from "react";
import { TIER_COLORS } from "../data/colors.js";
import titleCase from "./titleCase.js";
import { TIER_NAMES, TIER_POINTS, TOP_TIER } from "../lib/scoring.js";

const TOP = TIER_POINTS[TOP_TIER];
const capitalize = (s) => s[0].toUpperCase() + s.slice(1);

const SHOWN = 24; // long lists stay folded until asked for

function Chips({ words, mine }) {
  const [all, setAll] = useState(false);
  // The player's own answer always makes the short list
  const sorted = words.includes(mine) ? [mine, ...words.filter((w) => w !== mine)] : words;
  const shown = all || words.length <= SHOWN ? words : sorted.slice(0, SHOWN);

  return (
    <div className="chips">
      {shown.map((word) => (
        <span key={word} className={word === mine ? "chip you" : "chip"}>
          {titleCase(word)}
        </span>
      ))}
      {shown.length < words.length && (
        <button className="quiet more" onClick={() => setAll(true)}>
          Show all {words.length}
        </button>
      )}
    </div>
  );
}

export default function Review({ questions, answers }) {
  const [tab, setTab] = useState(0);
  const question = questions[tab];
  const answer = answers[tab];
  const points = answer ? TIER_POINTS[answer.tier] : 0;
  const mine = answer?.value;

  return (
    <>
      <div className="tabs">
        {questions.map((_, i) => (
          <button key={i} aria-pressed={i === tab} onClick={() => setTab(i)}>
            Question {i + 1}
          </button>
        ))}
      </div>

      <p className="prompt">{question.text}</p>
      <p>
        {answer ? (
          <>
            You said <b>{titleCase(answer.value)}</b> for {points} points.
          </>
        ) : (
          "You skipped this one."
        )}{" "}
        {points < TOP
          ? `The ${TIER_NAMES[TOP_TIER]} answer was worth ${TOP - points} more.`
          : "You found the universal answer."}
      </p>

      {[3, 2, 1, 0].map((tier) => (
        <div key={`${tab}-${tier}`}>
          <p className="tier" style={{ "--c": TIER_COLORS[tier] }}>
            {capitalize(TIER_NAMES[tier])} <span>{TIER_POINTS[tier]} points</span>
          </p>
          <Chips words={question.tiers[tier]} mine={mine} />
        </div>
      ))}
    </>
  );
}
