"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

/** The canvas is laid out in a fixed 640 × 440 space and scaled to fit. */
const W = 640;
const H = 440;

type NodeId = "trigger" | "agent" | "crm" | "notify" | "reply";
type Status = "idle" | "run" | "done";

const NODES: { id: NodeId; kind: string; title: string; x: number; y: number; ms: string }[] = [
  { id: "trigger", kind: "Webhook", title: "Lead form submitted", x: 96, y: 220, ms: "12 ms" },
  { id: "agent", kind: "AI agent", title: "Qualify and enrich", x: 310, y: 220, ms: "1.8 s" },
  { id: "crm", kind: "CRM", title: "Create record", x: 536, y: 84, ms: "140 ms" },
  { id: "notify", kind: "Chat", title: "Ping the team", x: 536, y: 220, ms: "90 ms" },
  { id: "reply", kind: "Email", title: "Draft a reply", x: 536, y: 356, ms: "310 ms" },
];

const EDGES: [NodeId, NodeId][] = [
  ["trigger", "agent"],
  ["agent", "crm"],
  ["agent", "notify"],
  ["agent", "reply"],
];

const IDLE: Record<NodeId, Status> = { trigger: "idle", agent: "idle", crm: "idle", notify: "idle", reply: "idle" };

function wire(a: { x: number; y: number }, b: { x: number; y: number }) {
  const mx = (a.x + b.x) / 2;
  return `M ${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
}

export function WorkflowCanvas() {
  const boxRef = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const dragging = useRef<{ id: NodeId; dx: number; dy: number } | null>(null);

  const [pos, setPos] = useState(() =>
    Object.fromEntries(NODES.map((n) => [n.id, { x: n.x, y: n.y }])) as Record<NodeId, { x: number; y: number }>,
  );
  const [status, setStatus] = useState(IDLE);
  const [live, setLive] = useState<number[]>([]);
  const [log, setLog] = useState<string[]>([]);
  const [runs, setRuns] = useState(0);
  const [busy, setBusy] = useState(false);

  const run = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    const at = (ms: number, fn: () => void) => timers.current.push(setTimeout(fn, ms));
    const mark = (id: NodeId, s: Status) => setStatus((prev) => ({ ...prev, [id]: s }));
    const say = (line: string) => setLog((prev) => [...prev.slice(-3), line]);

    setStatus(IDLE);
    setLive([]);
    setLog([]);
    setBusy(true);

    at(50, () => mark("trigger", "run"));
    at(550, () => {
      mark("trigger", "done");
      say("webhook received · new enquiry");
      setLive([0]);
    });
    at(1250, () => {
      setLive([]);
      mark("agent", "run");
    });
    at(2600, () => {
      mark("agent", "done");
      say("agent scored the lead · strong fit");
      setLive([1, 2, 3]);
    });
    at(3300, () => {
      setLive([]);
      mark("crm", "run");
      mark("notify", "run");
      mark("reply", "run");
    });
    at(3750, () => {
      mark("notify", "done");
      say("team pinged in chat");
    });
    at(4050, () => {
      mark("crm", "done");
      say("CRM record created");
    });
    at(4450, () => {
      mark("reply", "done");
      say("reply drafted · waiting for approval");
      setRuns((r) => r + 1);
      setBusy(false);
    });
  }, []);

  // Run once on load, then keep it ticking over unless someone is rearranging nodes.
  useEffect(() => {
    const first = setTimeout(run, 900);
    const loop = setInterval(() => {
      if (!dragging.current && !document.hidden) run();
    }, 9000);
    return () => {
      clearTimeout(first);
      clearInterval(loop);
      timers.current.forEach(clearTimeout);
    };
  }, [run]);

  const toCanvas = (e: React.PointerEvent) => {
    const r = boxRef.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H };
  };

  return (
    <div className="relative">
      <div className="rounded-2xl border border-line bg-card shadow-[0_40px_80px_-50px_rgb(20_19_15/0.55)]">
        {/* Title bar */}
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <div className="label flex items-center gap-2 text-mute">
            <span className={`h-2 w-2 rounded-full ${busy ? "bg-signal" : "bg-ok"}`} />
            lead-intake.workflow
          </div>
          <button
            type="button"
            onClick={run}
            className="label rounded-[4px] bg-ink px-3 py-1.5 text-paper transition-colors hover:bg-signal"
          >
            ▶ Run
          </button>
        </div>

        {/* Canvas */}
        <div
          ref={boxRef}
          className="dot-grid relative w-full touch-pan-y select-none overflow-hidden"
          style={{ aspectRatio: `${W} / ${H}` }}
        >
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden>
            {EDGES.map(([from, to], i) => {
              const d = wire(pos[from], pos[to]);
              const on = live.includes(i);
              return (
                <g key={i}>
                  <path
                    d={d}
                    fill="none"
                    className="wire transition-[stroke] duration-300"
                    stroke={on ? "var(--color-signal)" : "rgb(11 11 16 / 0.4)"}
                    strokeWidth={on ? 2.2 : 1.4}
                    strokeLinecap="round"
                  />
                  {on && (
                    <circle r="5" fill="var(--color-signal)">
                      <animateMotion dur="0.7s" repeatCount="indefinite" path={d} />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {NODES.map((n) => {
            const s = status[n.id];
            return (
              <div
                key={n.id}
                role="img"
                aria-label={`${n.kind}: ${n.title}`}
                onPointerDown={(e) => {
                  const p = toCanvas(e);
                  dragging.current = { id: n.id, dx: p.x - pos[n.id].x, dy: p.y - pos[n.id].y };
                  e.currentTarget.setPointerCapture(e.pointerId);
                }}
                onPointerMove={(e) => {
                  const d = dragging.current;
                  if (!d || d.id !== n.id) return;
                  const p = toCanvas(e);
                  setPos((prev) => ({
                    ...prev,
                    [n.id]: {
                      x: Math.min(W - 80, Math.max(80, p.x - d.dx)),
                      y: Math.min(H - 40, Math.max(40, p.y - d.dy)),
                    },
                  }));
                }}
                onPointerUp={() => (dragging.current = null)}
                onPointerCancel={() => (dragging.current = null)}
                className={`absolute w-[27%] -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none rounded-lg border bg-card px-2 py-1.5 transition-[border-color,box-shadow] duration-300 active:cursor-grabbing sm:rounded-xl sm:px-3 sm:py-2.5 ${
                  s === "run"
                    ? "border-signal shadow-[0_0_0_4px_rgb(255_74_28/0.16)]"
                    : s === "done"
                      ? "border-ok/50 shadow-[0_10px_24px_-14px_rgb(14_17_20/0.45)]"
                      : "border-ink/25"
                }`}
                style={{ left: `${(pos[n.id].x / W) * 100}%`, top: `${(pos[n.id].y / H) * 100}%` }}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-[8px] uppercase tracking-widest text-mute sm:text-[10px]">{n.kind}</span>
                  <span className="relative flex h-3 w-3 items-center justify-center">
                    {s === "run" && <span className="h-2.5 w-2.5 animate-spin rounded-full border-[1.5px] border-signal border-t-transparent" />}
                    {s === "done" && (
                      <motion.svg initial={{ scale: 0 }} animate={{ scale: 1 }} width="12" height="12" viewBox="0 0 12 12">
                        <circle cx="6" cy="6" r="6" fill="var(--color-ok)" />
                        <path d="M3.4 6.2 5.2 8l3.4-3.8" stroke="#fff" strokeWidth="1.4" fill="none" strokeLinecap="round" />
                      </motion.svg>
                    )}
                  </span>
                </div>
                <div className="mt-0.5 text-[10px] font-medium leading-tight sm:text-[13px]">{n.title}</div>
                <div className="mt-0.5 hidden font-mono text-[10px] text-mute sm:block">{s === "done" ? n.ms : "—"}</div>
              </div>
            );
          })}
        </div>

        {/* Execution log */}
        <div className="h-[104px] overflow-hidden border-t border-line bg-ink-2 px-4 py-3 font-mono text-[11px] leading-[20px] text-ink/80 sm:text-xs">
          <AnimatePresence initial={false}>
            {log.map((line) => (
              <motion.div key={line} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="truncate">
                <span className="text-ok">✓</span> {line}
              </motion.div>
            ))}
          </AnimatePresence>
          {busy && (
            <div className="text-ink/40">
              running<span className="caret">▍</span>
            </div>
          )}
        </div>
      </div>

      <div className="label mt-3 flex justify-between text-mute">
        <span>Drag the nodes · press run</span>
        <span>
          Runs this visit: <span className="text-ink">{runs}</span>
        </span>
      </div>
    </div>
  );
}
