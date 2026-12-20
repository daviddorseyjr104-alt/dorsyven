"use client";
import { useEffect, useRef, useState } from "react";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import { ArmBlueprint } from "@/components/diagrams/Illustrations";
import { Button } from "@/components/ui/Button";

const PHASES = [
  { until: 0.26, label: "Precision", caption: "A mechanism assembles from its components, engineering as the foundation." },
  { until: 0.62, label: "Automation", caption: "The assembled arm performs a repeatable pick and place task." },
  { until: 0.8, label: "Transfer", caption: "It delivers a 96 well microplate to a laboratory deck." },
  { until: 1.01, label: "Discovery", caption: "Automated liquid handling prepares the work that leads to scientific insight." },
];

/** Signature experience — "The Architecture of Progress".
 *  Native scrolling drives the scene; nothing is hijacked or locked. */
export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [phase, setPhase] = useState(0);
  const [isStatic, setStatic] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { setStatic(true); progress.current = 0.9; setPhase(3); return; }
    let raf = 0;
    const measure = () => {
      raf = 0;
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      progress.current = p;
      const idx = PHASES.findIndex((ph) => p < ph.until);
      setPhase((cur) => (cur === idx ? cur : idx));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure); };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section ref={ref} className="hero" data-static={isStatic} aria-labelledby="hero-title">
      <div className="hero__sticky">
        <SceneCanvas
          mode="home"
          progress={progress}
          fallback={<ArmBlueprint />}
          label="Illustrative animation: a robotic arm assembles, transfers a microplate to a laboratory deck, and a molecular structure forms above the plate."
        />
        <div className="hero__meta container" aria-hidden>
          <span className="mono">The architecture of progress</span>
        </div>
        <ol className="hero__phases" aria-label="Story stages">
          {PHASES.map((p, i) => <li key={p.label} data-active={i === phase} aria-current={i === phase ? "step" : undefined}>{p.label}</li>)}
        </ol>
        <div className="hero__caption" aria-hidden>
          <span className="mono">{String(phase + 1).padStart(2, "0")} · {PHASES[phase].label}</span>
          <p>{PHASES[phase].caption}</p>
        </div>
        <div className="container hero__copy">
          <span className="eyebrow">Dorsyven Industries · Southern California</span>
          <h1 id="hero-title" className="display mt-5">Engineering the next era of <span className="serif">human progress.</span></h1>
          <p className="lead">Dorsyven Industries helps organizations identify, evaluate and source advanced automation technologies across manufacturing and life sciences.</p>
          <div className="btn-row">
            <Button href="/start-project">Start a Project</Button>
            <Button href="/industries" variant="ghost">Explore Our Industries</Button>
          </div>
          {!isStatic && <div className="scroll-cue mono" aria-hidden><i />Scroll to explore</div>}
        </div>
      </div>
    </section>
  );
}
