"use client";

import { useState, useCallback, useMemo } from "react";

// ── Real Claude Code spinner verbs ──────────────────────────────────────────
const REAL_VERBS = [
  "Accomplishing", "Actioning", "Actualizing", "Architecting", "Baking",
  "Beaming", "Beboppin'", "Befuddling", "Billowing", "Blanching",
  "Bloviating", "Boogieeing", "Boondoggling", "Booping", "Bootstrapping",
  "Brewing", "Bunning", "Burrowing", "Calculating", "Canoodling",
  "Caramelizing", "Cascading", "Catapulting", "Cerebrating", "Channeling",
  "Channelling", "Choreographing", "Churning", "Clauding", "Coalescing",
  "Cogitating", "Combobulating", "Composing", "Computing", "Concocting",
  "Considering", "Contemplating", "Cooking", "Crafting", "Creating",
  "Crunching", "Crystallizing", "Cultivating", "Deciphering", "Deliberating",
  "Determining", "Dilly-dallying", "Discombobulating", "Doing", "Doodling",
  "Drizzling", "Ebbing", "Effecting", "Elucidating", "Embellishing",
  "Enchanting", "Envisioning", "Evaporating", "Fermenting",
  "Fiddle-faddling", "Finagling", "Flambéing", "Flibbertigibbeting",
  "Flowing", "Flummoxing", "Fluttering", "Forging", "Forming", "Frolicking",
  "Frosting", "Gallivanting", "Galloping", "Garnishing", "Generating",
  "Gesticulating", "Germinating", "Gitifying", "Grooving", "Gusting",
  "Harmonizing", "Hashing", "Hatching", "Herding", "Honking",
  "Hullaballooing", "Hyperspacing", "Ideating", "Imagining", "Improvising",
  "Incubating", "Inferring", "Infusing", "Ionizing", "Jitterbugging",
  "Julienning", "Kneading", "Leavening", "Levitating", "Lollygagging",
  "Manifesting", "Marinating", "Meandering", "Metamorphosing", "Misting",
  "Moonwalking", "Moseying", "Mulling", "Mustering", "Musing", "Nebulizing",
  "Nesting", "Newspapering", "Noodling", "Nucleating", "Orbiting",
  "Orchestrating", "Osmosing", "Perambulating", "Percolating", "Perusing",
  "Philosophising", "Photosynthesizing", "Pollinating", "Pondering",
  "Pontificating", "Pouncing", "Precipitating", "Prestidigitating",
  "Processing", "Proofing", "Propagating", "Puttering", "Puzzling",
  "Quantumizing", "Razzle-dazzling", "Razzmatazzing", "Recombobulating",
  "Reticulating", "Roosting", "Ruminating", "Sautéing", "Scampering",
  "Schlepping", "Scurrying", "Seasoning", "Shenaniganing", "Shimmying",
  "Simmering", "Skedaddling", "Sketching", "Slithering", "Smooshing",
  "Sock-hopping", "Spelunking", "Spinning", "Sprouting", "Stewing",
  "Sublimating", "Swirling", "Swooping", "Symbioting", "Synthesizing",
  "Tempering", "Thinking", "Thundering", "Tinkering", "Tomfoolering",
  "Topsy-turvying", "Transfiguring", "Transmuting", "Twisting",
  "Undulating", "Unfurling", "Unravelling", "Vibing", "Waddling",
  "Wandering", "Warping", "Whatchamacalliting", "Whirlpooling",
];

// ── Fake verbs (plausible but NOT in the real list) ─────────────────────────
const FAKE_VERBS = [
  "Bamboozling", "Bedazzling", "Caterwauling", "Confabulating",
  "Defenestrating", "Discouraging", "Flabbergasting", "Galavanting",
  "Gobsmacking", "Hornswoggling", "Kerfuffling", "Lollygagging",
  "Persnicketing", "Rigamaroling", "Absquatulating", "Brouhaha-ing",
  "Cattywampusing", "Collywobbling", "Dillydallying", "Fiddle-sticking",
  "Flibberjibbeting", "Hodgepodging", "Hubbubbing", "Jiggery-poking",
  "Katzenjammering", "Lickety-splitting", "Mumbo-jumboing",
  "Nincompooping", "Obfuscating", "Pandiculating", "Sashaying",
  "Serendipiting", "Skedoodling", "Snollygostering", "Bumfuzzling",
  "Codswalloping", "Cantankerizing", "Discombobbing", "Fandangoing",
  "Higgledy-piggling", "Wonkifying", "Xeroxing", "Yodeling",
  "Zigzagging", "Wibble-wobbling", "Transmogrifying", "Skullduggering",
  "Ragamuffining", "Palaver-ing", "Machinating",
];

const ROUNDS_PER_GAME = 15;

type RoundResult = {
  verb: string;
  isReal: boolean;
  playerSaidReal: boolean;
  correct: boolean;
};

function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateRounds(): { verb: string; isReal: boolean }[] {
  const realCount = Math.floor(ROUNDS_PER_GAME / 2) + (Math.random() > 0.5 ? 1 : 0);
  const fakeCount = ROUNDS_PER_GAME - realCount;

  const pickedReal = shuffleArray(REAL_VERBS).slice(0, realCount);
  const pickedFake = shuffleArray(FAKE_VERBS).slice(0, fakeCount);

  const combined = [
    ...pickedReal.map((v) => ({ verb: v, isReal: true })),
    ...pickedFake.map((v) => ({ verb: v, isReal: false })),
  ];

  return shuffleArray(combined);
}

// ── Spinner dots component ──────────────────────────────────────────────────
function SpinnerDots() {
  return (
    <span className="inline-flex gap-[3px] ml-1">
      <span className="spinner-dot w-[5px] h-[5px] rounded-full bg-claude-accent inline-block" />
      <span className="spinner-dot w-[5px] h-[5px] rounded-full bg-claude-accent inline-block" />
      <span className="spinner-dot w-[5px] h-[5px] rounded-full bg-claude-accent inline-block" />
    </span>
  );
}

// ── Claw'd mascot ───────────────────────────────────────────────────────────
function Clawd({ className = "" }: { className?: string }) {
  const p = 8; // pixel size
  return (
    <svg
      viewBox={`0 0 ${p * 13} ${p * 11}`}
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Body */}
      <rect x={p * 2} y={0} width={p * 9} height={p} fill="#C96442" />
      <rect x={p * 1} y={p} width={p * 11} height={p} fill="#C96442" />
      <rect x={p * 0} y={p * 2} width={p * 13} height={p} fill="#C96442" />
      <rect x={p * 0} y={p * 3} width={p * 13} height={p} fill="#C96442" />
      <rect x={p * 0} y={p * 4} width={p * 13} height={p} fill="#C96442" />
      <rect x={p * 0} y={p * 5} width={p * 13} height={p} fill="#C96442" />
      <rect x={p * 1} y={p * 6} width={p * 11} height={p} fill="#C96442" />
      {/* Eyes */}
      <g className="clawd-eyes" style={{ transformOrigin: "center 36px" }}>
        <rect x={p * 3} y={p * 3} width={p * 2} height={p * 2} fill="#1F1E1D" />
        <rect x={p * 8} y={p * 3} width={p * 2} height={p * 2} fill="#1F1E1D" />
      </g>
      {/* Legs */}
      <g className="clawd-legs">
        <rect x={p * 1} y={p * 7} width={p * 2} height={p * 2} fill="#C96442" />
        <rect x={p * 4} y={p * 7} width={p * 2} height={p * 2} fill="#C96442" />
        <rect x={p * 7} y={p * 7} width={p * 2} height={p * 2} fill="#C96442" />
        <rect x={p * 10} y={p * 7} width={p * 2} height={p * 2} fill="#C96442" />
        {/* Feet */}
        <rect x={p * 1} y={p * 9} width={p * 1} height={p} fill="#C96442" />
        <rect x={p * 5} y={p * 9} width={p * 1} height={p} fill="#C96442" />
        <rect x={p * 7} y={p * 9} width={p * 1} height={p} fill="#C96442" />
        <rect x={p * 11} y={p * 9} width={p * 1} height={p} fill="#C96442" />
      </g>
    </svg>
  );
}

// ── Score emoji bar for sharing ─────────────────────────────────────────────
function buildShareData(results: RoundResult[], score: number) {
  const bar = results.map((r) => (r.correct ? "\u2705" : "\u274C")).join("");
  const bits = results.map((r) => (r.correct ? "1" : "0")).join("");
  const slug = `${score}-${ROUNDS_PER_GAME}-${bits}`;
  const url = `${typeof window !== "undefined" ? window.location.origin : ""}/r/${slug}`;
  const text = `Do you know your spinner verbs? ${score}/${ROUNDS_PER_GAME}\n${bar}\nCan you beat my score?`;
  return { text, url };
}

// ── Main page ───────────────────────────────────────────────────────────────
export default function Home() {
  const [phase, setPhase] = useState<"start" | "playing" | "loading" | "result">("start");
  const [rounds, setRounds] = useState<{ verb: string; isReal: boolean }[]>([]);
  const [currentRound, setCurrentRound] = useState(0);
  const [results, setResults] = useState<RoundResult[]>([]);
  const [feedback, setFeedback] = useState<null | "correct" | "wrong">(null);

  const startGame = useCallback(() => {
    setRounds(generateRounds());
    setCurrentRound(0);
    setResults([]);
    setFeedback(null);
    setPhase("playing");
  }, []);

  const handleAnswer = useCallback(
    (playerSaidReal: boolean) => {
      if (feedback) return; // prevent double-tap
      const round = rounds[currentRound];
      const correct = round.isReal === playerSaidReal;
      const result: RoundResult = {
        verb: round.verb,
        isReal: round.isReal,
        playerSaidReal,
        correct,
      };
      setResults((prev) => [...prev, result]);
      setFeedback(correct ? "correct" : "wrong");

      setTimeout(() => {
        setFeedback(null);
        if (currentRound + 1 >= ROUNDS_PER_GAME) {
          setPhase("loading");
          setTimeout(() => setPhase("result"), 2500);
        } else {
          setCurrentRound((r) => r + 1);
        }
      }, 800);
    },
    [currentRound, feedback, rounds]
  );

  const score = useMemo(
    () => results.filter((r) => r.correct).length,
    [results]
  );

  const handleShare = useCallback(() => {
    const { text, url } = buildShareData(results, score);
    const xUrl = `https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
    window.open(xUrl, "_blank", "noopener,noreferrer");
  }, [results, score]);

  // ── Start screen ──────────────────────────────────────────────────────────
  if (phase === "start") {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-4">
        <div className="w-full max-w-md text-center">
          {/* Terminal-style header */}
          <div className="mb-8">
            <div className="bg-claude-terminal-bg rounded-t-lg px-4 py-2 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
              <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
              <span className="w-3 h-3 rounded-full bg-[#28C840]" />
              <span className="flex-1 text-center text-claude-terminal-dim font-mono text-xs">
                claude
              </span>
            </div>
            <div className="bg-claude-terminal-bg rounded-b-lg px-6 py-8 border-t border-claude-terminal-border">
              <p className="font-mono text-claude-terminal-dim text-sm mb-3">
                <span className="text-claude-accent">$</span> claude --verb-game
              </p>
              <div className="font-mono text-claude-terminal-fg text-lg mb-1">
                <span className="text-claude-accent">Pondering</span>
                <SpinnerDots />
              </div>
            </div>
          </div>

          <h1 className="text-3xl font-bold text-claude-fg mb-3 font-mono">
            Do you know your spinner verbs?
          </h1>
          <p className="text-claude-muted mb-2 text-base leading-relaxed">
            Claude Code shows quirky verbs while it thinks.
          </p>
          <p className="text-claude-muted mb-8 text-base leading-relaxed">
            Some of these are real. Some are fake.
            <br />
            Can you tell the difference?
          </p>
          <button
            onClick={startGame}
            className="bg-claude-accent text-white font-semibold px-8 py-3 rounded-lg text-lg hover:bg-claude-accent-hover transition-colors cursor-pointer font-mono"
          >
            Start Game
          </button>
          <p className="text-claude-muted text-sm mt-4 font-mono">
            {ROUNDS_PER_GAME} rounds
          </p>
        </div>
      </div>
    );
  }

  // ── Playing ───────────────────────────────────────────────────────────────
  if (phase === "playing") {
    const round = rounds[currentRound];
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-4">
        <div className="w-full max-w-md">
          {/* Progress bar */}
          <div className="mb-2 flex items-center justify-between text-sm font-mono text-claude-muted">
            <span>
              {currentRound + 1}/{ROUNDS_PER_GAME}
            </span>
            <span>
              {score}/{results.length} correct
            </span>
          </div>
          <div className="w-full h-1.5 bg-claude-border rounded-full mb-8 overflow-hidden">
            <div
              className="h-full bg-claude-accent rounded-full transition-all duration-300"
              style={{
                width: `${((currentRound + (feedback ? 1 : 0)) / ROUNDS_PER_GAME) * 100}%`,
              }}
            />
          </div>

          {/* Terminal card with verb */}
          <div
            className={`mb-8 transition-transform ${
              feedback === "wrong" ? "animate-shake" : ""
            }`}
          >
            <div className="bg-claude-terminal-bg rounded-t-lg px-4 py-2 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
              <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
              <span className="w-3 h-3 rounded-full bg-[#28C840]" />
              <span className="flex-1 text-center text-claude-terminal-dim font-mono text-xs">
                claude
              </span>
            </div>
            <div className="bg-claude-terminal-bg rounded-b-lg px-6 py-10 border-t border-claude-terminal-border text-center h-[120px] flex items-center justify-center">
              {feedback === null ? (
                <div className="animate-slide-up" key={currentRound}>
                  <p className="font-mono text-claude-terminal-fg text-2xl">
                    <span className="text-claude-accent">{round.verb}</span>
                    <SpinnerDots />
                  </p>
                </div>
              ) : feedback === "correct" ? (
                <div className="animate-slide-up">
                  <p className="font-mono text-[#28C840] text-xl font-bold">
                    Correct!
                  </p>
                  <p className="font-mono text-claude-terminal-dim text-sm mt-1">
                    {round.isReal
                      ? "That's a real spinner verb"
                      : "Good catch - that's fake"}
                  </p>
                </div>
              ) : (
                <div className="animate-slide-up">
                  <p className="font-mono text-[#FF5F57] text-xl font-bold">
                    Nope!
                  </p>
                  <p className="font-mono text-claude-terminal-dim text-sm mt-1">
                    {round.isReal
                      ? "That's actually a real one"
                      : "That one was fake"}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Answer buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => handleAnswer(true)}
              disabled={feedback !== null}
              className="flex-1 py-4 rounded-lg font-mono font-semibold text-lg transition-all cursor-pointer
                bg-claude-surface text-claude-fg border-2 border-claude-border
                hover:border-claude-accent hover:bg-claude-accent/5
                disabled:opacity-40 disabled:cursor-default disabled:hover:border-claude-border disabled:hover:bg-claude-surface"
            >
              Real Verb
            </button>
            <button
              onClick={() => handleAnswer(false)}
              disabled={feedback !== null}
              className="flex-1 py-4 rounded-lg font-mono font-semibold text-lg transition-all cursor-pointer
                bg-claude-surface text-claude-fg border-2 border-claude-border
                hover:border-claude-red hover:bg-claude-red/5
                disabled:opacity-40 disabled:cursor-default disabled:hover:border-claude-border disabled:hover:bg-claude-surface"
            >
              Fake
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Loading (Claw'd tallying) ─────────────────────────────────────────────
  if (phase === "loading") {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-4">
        <div className="flex flex-col items-center gap-6">
          <div className="clawd-bounce">
            <Clawd className="w-28 h-auto" />
          </div>
          <div className="text-center">
            <p className="font-mono text-claude-fg text-lg font-semibold">
              Tallying your results
              <SpinnerDots />
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ── Results ───────────────────────────────────────────────────────────────
  // Bell curve percentile: most players score ~9/15, so higher = rarer
  const PERCENTILE_MAP: Record<number, number> = {
    15: 1, 14: 3, 13: 7, 12: 12, 11: 22, 10: 35, 9: 50,
    8: 63, 7: 75, 6: 84, 5: 91, 4: 95, 3: 98, 2: 99, 1: 99, 0: 99,
  };
  const percentile = PERCENTILE_MAP[score] ?? 99;

  const remark =
    percentile <= 1
      ? "You wrote the spinner verbs, didn't you?"
      : percentile <= 3
        ? "Anthropic is Pondering your application"
        : percentile <= 7
          ? "Senior Verb Engineer, Anthropic"
          : percentile <= 15
            ? "You'd pass the Anthropic intern vibe check"
            : percentile <= 35
              ? "Claude is Discombobulating at your score"
              : percentile <= 55
                ? "Tell me you use Cursor without telling me"
                : percentile <= 80
                  ? "Have you... ever opened a terminal?"
                  : "Claude is Hullaballooing in disappointment";

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Score header */}
        <div className="text-center mb-6">
          <h2 className="text-4xl font-bold font-mono text-claude-fg mb-1">
            {score}/{ROUNDS_PER_GAME}
          </h2>
          <p className="text-claude-muted text-sm font-mono mb-1">
            Better than {100 - percentile}% of players
          </p>
          <p className="text-claude-accent text-base font-semibold font-mono">{remark}</p>
        </div>

        {/* Share button */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={handleShare}
            className="flex-1 bg-black text-white font-semibold py-3 rounded-lg font-mono hover:bg-black/80 transition-colors cursor-pointer flex items-center justify-center gap-2"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            Share on X
          </button>
          <button
            onClick={startGame}
            className="flex-1 bg-claude-surface text-claude-fg font-semibold py-3 rounded-lg font-mono border-2 border-claude-border hover:border-claude-accent transition-colors cursor-pointer"
          >
            Play Again
          </button>
        </div>

        {/* Results list */}
        <div className="bg-claude-terminal-bg rounded-lg overflow-hidden">
          <div className="px-4 py-2 flex items-center gap-2 border-b border-claude-terminal-border">
            <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
            <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
            <span className="w-3 h-3 rounded-full bg-[#28C840]" />
            <span className="flex-1 text-center text-claude-terminal-dim font-mono text-xs">
              results
            </span>
          </div>
          <div className="divide-y divide-claude-terminal-border">
            {results.map((r, i) => (
              <div
                key={i}
                className="px-4 py-3 flex items-center justify-between font-mono text-sm"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className={r.correct ? "text-[#28C840]" : "text-[#FF5F57]"}>
                    {r.correct ? "\u2713" : "\u2717"}
                  </span>
                  <span className="text-claude-terminal-fg truncate">
                    {r.verb}
                  </span>
                </div>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full shrink-0 ml-2 ${
                    r.isReal
                      ? "bg-[#28C840]/15 text-[#28C840]"
                      : "bg-[#FF5F57]/15 text-[#FF5F57]"
                  }`}
                >
                  {r.isReal ? "real" : "fake"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
