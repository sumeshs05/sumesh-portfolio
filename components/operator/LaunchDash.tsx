"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const W = 900;
const H = 200;
const GROUND = 168;
const PLAYER_X = 80;
const PLAYER_W = 28;
const PLAYER_H = 32;
const REST_Y = GROUND - PLAYER_H; // 136
const COLORS = { ground: "#252B3B", player: "#38BDF8", eye: "#0A0B10", hazard: "#FF4D6D", boost: "#34D399" };

type Obstacle = { x: number };
type Boost = { x: number; y: number };

/** A small endless runner: jump scope creep, collect CTR boosts.
 * Time-stepped (not frame-counted) so it plays the same on 60 and 120 Hz screens. */
export default function LaunchDash() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<"ready" | "running" | "over">("ready");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const sim = useRef({
    running: false,
    score: 0,
    y: REST_Y,
    vy: 0,
    obstacles: [] as Obstacle[],
    boosts: [] as Boost[],
    obstacleTimer: 0,
    boostTimer: 0,
    boostCount: 0,
    last: 0,
    raf: 0,
  });

  useEffect(() => {
    try {
      const b = Number(localStorage.getItem("launch-dash-best"));
      if (b > 0) setBest(b);
    } catch {
      /* storage blocked: best score just lasts for this visit */
    }
  }, []);

  const draw = useCallback(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const s = sim.current;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = COLORS.ground;
    ctx.fillRect(0, GROUND, W, 2);
    ctx.fillStyle = COLORS.player;
    ctx.fillRect(PLAYER_X, s.y, PLAYER_W, PLAYER_H);
    ctx.fillStyle = COLORS.eye;
    ctx.fillRect(PLAYER_X + 16, s.y + 6, 6, 6);
    ctx.fillStyle = COLORS.hazard;
    for (const o of s.obstacles) ctx.fillRect(o.x, 140, 26, 28);
    ctx.fillStyle = COLORS.boost;
    for (const b of s.boosts) {
      ctx.beginPath();
      ctx.arc(b.x, b.y, 10, 0, Math.PI * 2);
      ctx.fill();
    }
  }, []);

  const jump = useCallback(() => {
    const s = sim.current;
    if (s.running && s.y >= REST_Y - 1) s.vy = -11;
  }, []);

  const end = useCallback(() => {
    const s = sim.current;
    s.running = false;
    cancelAnimationFrame(s.raf);
    setPhase("over");
    setBest((prev) => {
      const next = Math.max(prev, s.score);
      try {
        localStorage.setItem("launch-dash-best", String(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const tick = useCallback(
    (now: number) => {
      const s = sim.current;
      if (!s.running) return;
      const step = Math.min((now - s.last) / (1000 / 60), 2.5);
      s.last = now;
      const speed = 5.5 + Math.min(s.score / 220, 2.5);

      s.vy += 0.6 * step;
      s.y = Math.min(REST_Y, s.y + s.vy * step);
      if (s.y >= REST_Y) s.vy = 0;

      s.obstacleTimer += step;
      if (s.obstacleTimer >= 95) {
        s.obstacleTimer = 0;
        s.obstacles.push({ x: W });
      }
      s.boostTimer += step;
      if (s.boostTimer >= 70) {
        s.boostTimer = 0;
        s.boostCount += 1;
        s.boosts.push({ x: W, y: 95 + (s.boostCount % 2) * 35 });
      }

      for (let i = s.obstacles.length - 1; i >= 0; i--) {
        const o = s.obstacles[i];
        o.x -= speed * step;
        if (o.x < PLAYER_X + PLAYER_W && o.x + 26 > PLAYER_X && s.y + PLAYER_H > 140) {
          draw();
          end();
          return;
        }
        if (o.x < -40) {
          s.obstacles.splice(i, 1);
          s.score += 5;
        }
      }
      for (let i = s.boosts.length - 1; i >= 0; i--) {
        const b = s.boosts[i];
        b.x -= speed * step;
        if (Math.abs(b.x - (PLAYER_X + 14)) < 22 && Math.abs(b.y - (s.y + 16)) < 24) {
          s.score += 15;
          s.boosts.splice(i, 1);
        } else if (b.x < -20) {
          s.boosts.splice(i, 1);
        }
      }
      setScore(s.score);
      draw();
      s.raf = requestAnimationFrame(tick);
    },
    [draw, end]
  );

  const start = useCallback(() => {
    const s = sim.current;
    cancelAnimationFrame(s.raf);
    Object.assign(s, { running: true, score: 0, y: REST_Y, vy: 0, obstacles: [], boosts: [], obstacleTimer: 0, boostTimer: 0, boostCount: 0 });
    s.last = performance.now();
    setScore(0);
    setPhase("running");
    s.raf = requestAnimationFrame(tick);
  }, [tick]);

  useEffect(() => {
    draw();
    const onKey = (e: KeyboardEvent) => {
      if ((e.code === "Space" || e.code === "ArrowUp") && sim.current.running) {
        e.preventDefault();
        jump();
      }
    };
    window.addEventListener("keydown", onKey);
    const s = sim.current;
    return () => {
      window.removeEventListener("keydown", onKey);
      s.running = false;
      cancelAnimationFrame(s.raf);
    };
  }, [draw, jump]);

  return (
    <section id="play" className="flex flex-col gap-4">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs uppercase text-gold">Interactive mini-game</span>
          <h2 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">Launch Dash.</h2>
        </div>
        <p className="text-xs text-muted sm:text-sm">
          Tap or press Space to jump <span className="text-coral">Scope Creep</span> and collect{" "}
          <span className="text-mint">CTR</span> boosts.
        </p>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-stroke bg-panel p-4 sm:p-6">
        <div className="flex items-center justify-between font-mono text-xs">
          <span className="text-sky">launch-dash.exe</span>
          <div className="flex items-center gap-4">
            <span>
              Score: <strong className="tabular-nums text-gold">{score}</strong>
            </span>
            <span>
              Best: <strong className="tabular-nums text-mint">{best}</strong>
            </span>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-stroke bg-void">
          <canvas
            ref={canvasRef}
            width={W}
            height={H}
            role="img"
            aria-label="Launch Dash game board"
            onPointerDown={jump}
            className="block h-44 w-full cursor-pointer touch-manipulation sm:h-52"
          />
          {phase !== "running" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-void/80 p-4 text-center">
              <p role="status" className="font-display text-xl font-bold text-ink sm:text-2xl">
                {phase === "over" ? `Shipped with ${score} pts!` : "Ready to ship Q4?"}
              </p>
              <button
                type="button"
                onClick={start}
                className="press rounded-full bg-gold px-5 py-2 font-display text-sm font-bold text-void hover:opacity-90"
              >
                {phase === "over" ? "Ship again" : "Start launch"}
              </button>
              <span className="font-mono text-[11px] text-muted">Space, tap, or click the board to jump</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
