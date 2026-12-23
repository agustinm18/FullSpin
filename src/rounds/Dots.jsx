import { useEffect, useRef, useState } from "react";
import { HEIGHT, RADIUS, WIDTH } from "../lib/makeDots.js";
import AnswerForm from "../components/AnswerForm.jsx";
import RoundIcon from "../components/RoundIcon.jsx";

const DOTS_ROUND = 2;
const SHOW_MS = 2000;
const SHARP = 2; // drawn at twice the size so it stays crisp
const GLOW = 13; // how far the light round a star reaches

// Every star is a copy of this one picture, so they are all equally easy to see.
function makeStar() {
  const c = document.createElement("canvas");
  c.width = c.height = RADIUS * 2 * SHARP;
  const ctx = c.getContext("2d");
  const cell = SHARP; // one star pixel
  for (let row = 0; row < RADIUS * 2; row++) {
    for (let col = 0; col < RADIUS * 2; col++) {
      const x = col + 0.5 - RADIUS;
      const y = row + 0.5 - RADIUS;
      const d = Math.hypot(x, y) / RADIUS;
      if (d > 1) continue;
      ctx.fillStyle = d < 0.45 ? "#fffaf0" : d < 0.78 ? "#ffe0a3" : "#ffad66";
      ctx.fillRect(col * cell, row * cell, cell, cell);
    }
  }
  return c;
}

function drawSky(ctx, dots) {
  ctx.setTransform(SHARP, 0, 0, SHARP, 0, 0);
  const space = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
  space.addColorStop(0, "#0a1230");
  space.addColorStop(0.55, "#0d1a40");
  space.addColorStop(1, "#120f33");
  ctx.fillStyle = space;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // All the glows go first, so light never falls across a neighbouring star.
  for (const { x, y } of dots) {
    const glow = ctx.createRadialGradient(x, y, RADIUS * 0.8, x, y, GLOW);
    glow.addColorStop(0, "rgb(255 160 90 / 0.42)");
    glow.addColorStop(1, "rgb(255 160 90 / 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(x - GLOW, y - GLOW, GLOW * 2, GLOW * 2);
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const star = makeStar();
  for (const { x, y } of dots) {
    ctx.drawImage(star, Math.round((x - RADIUS) * SHARP), Math.round((y - RADIUS) * SHARP));
  }
}

export default function Dots({ dots, send }) {
  const [showing, setShowing] = useState(true);
  const canvasRef = useRef(null);

  useEffect(() => {
    drawSky(canvasRef.current.getContext("2d"), dots);
    const id = setTimeout(() => setShowing(false), SHOW_MS);
    return () => clearTimeout(id);
  }, [dots]);

  const check = (value) => {
    const guess = Number(value);
    if (!(guess > 0)) send({ type: "say", message: "Type a number." });
    else send({ type: "dotsGuessed", guess, actual: dots.length });
  };

  return (
    <>
      <p className="eyebrow">
        <RoundIcon round={DOTS_ROUND} />
        {showing ? "You get 2 seconds to look" : "Closer guesses score more"}
      </p>
      <p className="prompt big">{showing ? "How many dots?" : "How many dots were there?"}</p>
      {showing ? (
        <>
          <canvas
            ref={canvasRef}
            className="board"
            width={WIDTH * SHARP}
            height={HEIGHT * SHARP}
            role="img"
            aria-label="Flashing dots"
          />
          <div className="fuse" style={{ animationDuration: `${SHOW_MS}ms` }} />
        </>
      ) : (
        <AnswerForm type="number" label="Number of dots" onSubmit={check} />
      )}
    </>
  );
}
