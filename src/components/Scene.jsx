import { useEffect, useRef } from "react";
import { createScene } from "../scene/engine.js";
import { finalScores } from "../lib/game.js";
import { toDegrees } from "../lib/scoring.js";
import { SCORE_COLORS } from "../data/colors.js";

// The full-page space view. All the drawing happens in scene/engine.js.
export default function Scene({ game }) {
  const sky = useRef(null);
  const actors = useRef(null);
  const scene = useRef(null);

  useEffect(() => {
    scene.current = createScene(sky.current, actors.current);
    return () => scene.current.destroy();
  }, []);

  useEffect(() => {
    const segments = [];
    if (game.phase === "launch") {
      const scores = finalScores(game);
      for (const key of ["time", "rarity"]) {
        segments.push([toDegrees(scores[key]), SCORE_COLORS[key]]);
      }
    }
    scene.current.setPhase(game.phase, {
      round: game.round,
      travelled: game.travelled,
      jetpack: game.jetpack,
      upgrade: game.upgrade,
      leg: game.leg,
      segments,
    });
  }, [game]);

  return (
    <div className="scene" aria-hidden="true">
      <canvas ref={sky} />
      <canvas ref={actors} />
    </div>
  );
}
