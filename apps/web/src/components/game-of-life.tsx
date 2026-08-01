import { useEffect, useRef } from "react";

const CELL = 8;
const DENSITY = 0.13;
const TICK_MS = 500;
const RENDER_INTERVAL = 33;
const HEAT_STEP = 10;
const DECAY = 16;
const MAX_ENERGY = 255;
const RESEED_EVERY = 10;
const RESEED_COUNT = 4;
const ACCENT = "oklch(0.6 0.01 30)";
const ALPHA_BUCKETS = [0.04, 0.07, 0.1, 0.14, 0.18, 0.22];

function hashGrid(alive: Uint8Array): string {
  let hash = 0;
  for (let i = 0; i < alive.length; i++) {
    if (alive[i]) hash = ((hash * 31 + i + 1) >>> 0) % 4294967291;
  }
  return hash.toString(16);
}

interface LifeApi {
  getState: () => { cols: number; rows: number; gen: number; count: number; hash: string };
}

declare global {
  interface Window {
    __conwayLife?: LifeApi;
  }
}

export function GameOfLife() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cols = 0;
    let rows = 0;
    let gen = 0;
    let alive: Uint8Array = new Uint8Array(0);
    let energy: Uint8Array = new Uint8Array(0);
    let raf = 0;
    let lastTick = 0;
    let lastRender = 0;
    let running = true;

    const GLIDER: ReadonlyArray<readonly [number, number]> = [
      [0, 1],
      [1, 2],
      [2, 0],
      [2, 1],
      [2, 2],
    ];

    const BLINKER: ReadonlyArray<readonly [number, number]> = [
      [0, 0],
      [0, 1],
      [0, 2],
    ];

    const TOAD: ReadonlyArray<readonly [number, number]> = [
      [1, 0],
      [1, 1],
      [1, 2],
      [2, 1],
      [2, 2],
      [2, 3],
    ];

    const BEACON: ReadonlyArray<readonly [number, number]> = [
      [0, 0],
      [0, 1],
      [1, 0],
      [2, 3],
      [3, 2],
      [3, 3],
    ];

    const PATTERNS: ReadonlyArray<ReadonlyArray<readonly [number, number]>> = [
      GLIDER,
      GLIDER,
      BLINKER,
      TOAD,
      BEACON,
    ];

    function placePattern(pattern: ReadonlyArray<readonly [number, number]>) {
      const r0 = Math.floor(Math.random() * rows);
      const c0 = Math.floor(Math.random() * cols);
      const rotation = Math.floor(Math.random() * 4);
      let s = 0;
      for (const [dr, dc] of pattern) s = Math.max(s, dr, dc);
      s += 1;
      for (const [dr, dc] of pattern) {
        let r = dr;
        let c = dc;
        for (let k = 0; k < rotation; k++) {
          const tmp = r;
          r = c;
          c = s - 1 - tmp;
        }
        const i = ((r0 + r + rows) % rows) * cols + ((c0 + c + cols) % cols);
        alive[i] = 1;
        energy[i] = MAX_ENERGY;
      }
    }

    function seedRandom() {
      const n = cols * rows;
      alive = new Uint8Array(n);
      energy = new Uint8Array(n);
      for (let i = 0; i < n; i++) {
        if (Math.random() < DENSITY) {
          alive[i] = 1;
          energy[i] = Math.floor(Math.random() * MAX_ENERGY);
        }
      }
      const gliders = Math.max(16, Math.min(32, Math.round(cols / 8)));
      for (let i = 0; i < gliders; i++) placePattern(GLIDER);
      const blinkers = Math.max(6, Math.min(16, Math.round(cols / 20)));
      for (let i = 0; i < blinkers; i++) placePattern(BLINKER);
      const toads = Math.max(6, Math.min(20, Math.round(cols / 16)));
      for (let i = 0; i < toads; i++) placePattern(TOAD);
      const beacons = Math.max(3, Math.min(12, Math.round(cols / 32)));
      for (let i = 0; i < beacons; i++) placePattern(BEACON);
      gen = 0;
    }

    function initGrid() {
      cols = Math.ceil(window.innerWidth / CELL);
      rows = Math.ceil(window.innerHeight / CELL);
      seedRandom();
      sizeGrid();
    }

    function sizeGrid() {
      const newCols = Math.ceil(window.innerWidth / CELL);
      const newRows = Math.ceil(window.innerHeight / CELL);
      if (newCols !== cols || newRows !== rows) {
        const prevAlive = alive;
        const prevEnergy = energy;
        const prevCols = cols;
        const prevRows = rows;
        alive = new Uint8Array(newCols * newRows);
        energy = new Uint8Array(newCols * newRows);
        const w = Math.min(prevCols, newCols);
        const h = Math.min(prevRows, newRows);
        for (let r = 0; r < h; r++) {
          for (let c = 0; c < w; c++) {
            const from = r * prevCols + c;
            const to = r * newCols + c;
            alive[to] = prevAlive[from];
            energy[to] = prevEnergy[from];
          }
        }
        cols = newCols;
        rows = newRows;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    }

    function step() {
      const next = new Uint8Array(cols * rows);
      for (let r = 0; r < rows; r++) {
        const up = (r - 1 + rows) % rows;
        const down = (r + 1) % rows;
        for (let c = 0; c < cols; c++) {
          const left = (c - 1 + cols) % cols;
          const right = (c + 1) % cols;
          const neighbors =
            alive[up * cols + left] +
            alive[up * cols + c] +
            alive[up * cols + right] +
            alive[r * cols + left] +
            alive[r * cols + right] +
            alive[down * cols + left] +
            alive[down * cols + c] +
            alive[down * cols + right];
          const i = r * cols + c;
          next[i] = alive[i]
            ? neighbors === 2 || neighbors === 3
              ? 1
              : 0
            : neighbors === 3
              ? 1
              : 0;
        }
      }
      alive = next;
      for (let i = 0; i < alive.length; i++) {
        if (alive[i]) energy[i] = Math.min(MAX_ENERGY, energy[i] + HEAT_STEP);
      }
      gen++;
      if (gen % RESEED_EVERY === 0) reseed();
    }

    function reseed() {
      for (let n = 0; n < RESEED_COUNT; n++) {
        placePattern(PATTERNS[Math.floor(Math.random() * PATTERNS.length)]);
      }
    }

    function render(decay: boolean) {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.fillStyle = ACCENT;
      let bucket = -1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          if (!alive[i] && energy[i] > 0 && decay) {
            energy[i] = Math.max(0, energy[i] - DECAY);
            if (energy[i] === 0) continue;
          }
          const alpha = alive[i]
            ? 0.04 + (0.18 * energy[i]) / MAX_ENERGY
            : (0.1 * energy[i]) / MAX_ENERGY;
          const nextBucket = Math.min(ALPHA_BUCKETS.length - 1, Math.floor(alpha * 25));
          if (nextBucket !== bucket) {
            ctx.globalAlpha = ALPHA_BUCKETS[nextBucket];
            bucket = nextBucket;
          }
          ctx.fillRect(c * CELL, r * CELL, CELL + 1, CELL + 1);
        }
      }
      ctx.globalAlpha = 1;
    }

    function frame(t: number) {
      raf = requestAnimationFrame(frame);
      if (!running) return;
      if (!reduceMotion && t - lastTick >= TICK_MS) {
        step();
        lastTick = t;
      }
      if (t - lastRender >= RENDER_INTERVAL) {
        render(!reduceMotion);
        lastRender = t;
      }
    }

    function onResize() {
      sizeGrid();
    }

    initGrid();

    window.__conwayLife = {
      getState: () => {
        let count = 0;
        for (let i = 0; i < alive.length; i++) count += alive[i];
        return { cols, rows, gen, count, hash: hashGrid(alive) };
      },
    };

    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      delete window.__conwayLife;
    };
  }, []);

  return (
    <canvas ref={canvasRef} aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none" />
  );
}
