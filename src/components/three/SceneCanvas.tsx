"use client";
import { useEffect, useRef, useState, type MutableRefObject, type ReactNode } from "react";
import type { SceneController, SceneMode } from "./progressScene";

/**
 * Loads the WebGL scene lazily (separate chunk, after first paint), pauses it
 * offscreen / in background tabs, honours prefers-reduced-motion, offers a
 * user pause control, and falls back to a static SVG when WebGL is missing.
 * The canvas is decorative: aria-hidden, never focusable.
 */
export function SceneCanvas({ mode, progress, fallback, label }: {
  mode: SceneMode;
  progress?: MutableRefObject<number>;
  fallback: ReactNode;
  label: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctl = useRef<SceneController | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">("loading");
  const [paused, setPaused] = useState(false);
  const [optIn, setOptIn] = useState(false);       // user asked for 3D on a constrained device
  const [deferred, setDeferred] = useState(false); // constrained device: static by default

  useEffect(() => {
    const canvas = canvasRef.current, el = wrap.current;
    if (!canvas || !el) return;
    let disposed = false;
    const cleanups: (() => void)[] = [];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = (() => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } })();
    if (!gl) { setStatus("fallback"); return; }
    // Phones, low-memory devices and Save-Data users get the static illustration
    // unless they explicitly load the 3D scene.
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    const constrained = window.matchMedia("(max-width: 759px)").matches || !!nav.connection?.saveData || (nav.deviceMemory ?? 8) <= 4;
    if (constrained && !optIn) { setDeferred(true); setStatus("fallback"); return; }

    const start = async () => {
      const { createProgressScene } = await import("./progressScene");
      if (disposed) return;
      const small = window.innerWidth < 760;
      const lowCpu = (navigator.hardwareConcurrency || 8) <= 4;
      try {
        const c = await createProgressScene(canvas, { mode, quality: small || lowCpu ? "low" : "high" });
        if (disposed) { c.dispose(); return; }
        ctl.current = c;
      } catch {
        setStatus("fallback"); return;
      }
      const c = ctl.current!;
      if (reduced) { c.setPaused(true); setPaused(true); }
      setStatus("ready");

      const ro = new ResizeObserver(() => c.resize()); ro.observe(canvas);
      let visible = true;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; c.setActive(visible && !document.hidden); });
      io.observe(el);
      const onVis = () => c.setActive(visible && !document.hidden);
      document.addEventListener("visibilitychange", onVis);
      const onPointer = (e: PointerEvent) => { if (e.pointerType === "mouse") c.setPointer((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1)); };
      if (!reduced) window.addEventListener("pointermove", onPointer, { passive: true });
      let raf = 0;
      const sync = () => { if (progress) c.setProgress(progress.current); raf = requestAnimationFrame(sync); };
      if (progress) sync();
      cleanups.push(() => { ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", onVis); window.removeEventListener("pointermove", onPointer); cancelAnimationFrame(raf); });
    };
    // Start only after the page has loaded and the main thread is idle, so the
    // business content and its interactivity never wait for WebGL.
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const kick = () => (idle ? idle(() => void start(), { timeout: 1500 }) : setTimeout(() => void start(), 200));
    if (optIn || document.readyState === "complete") kick();
    else { window.addEventListener("load", kick, { once: true }); cleanups.push(() => window.removeEventListener("load", kick)); }

    return () => { disposed = true; cleanups.forEach((f) => f()); ctl.current?.dispose(); ctl.current = null; };
  }, [mode, progress, optIn]);

  const toggle = () => { const v = !paused; setPaused(v); ctl.current?.setPaused(v); };

  return (
    <div ref={wrap} className="scene-layer" data-status={status}>
      {status !== "ready" && <div className="scene-fallback" aria-hidden>{fallback}</div>}
      <canvas ref={canvasRef} aria-hidden tabIndex={-1} style={{ opacity: status === "ready" ? 1 : 0, transition: "opacity 900ms ease" }} />
      <p className="visually-hidden">{label}</p>
      {deferred && !optIn && (
        <button type="button" className="scene-toggle scene-load" onClick={() => { setDeferred(false); setStatus("loading"); setOptIn(true); }}>
          Load 3D visualization
        </button>
      )}
      {status === "ready" && (
        <div className="scene-status">
          <span className="tag-illustrative">Illustrative visualization</span>
          <button type="button" className="scene-toggle" onClick={toggle} aria-pressed={paused}>
            {paused ? "Play motion" : "Pause motion"}
          </button>
        </div>
      )}
    </div>
  );
}
