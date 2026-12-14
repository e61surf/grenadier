"use client";

import { useEffect, useRef, useState } from "react";

type View = { scale: number; x: number; y: number };

const MIN_SCALE = 0.08;
const MAX_SCALE = 8;

function clampScale(scale: number) {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale));
}

export function WiringStage({
  src,
  title,
  width,
  height,
}: {
  src: string;
  title: string;
  width: number;
  height: number;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const viewRef = useRef<View>({ scale: 1, x: 0, y: 0 });
  const [view, setView] = useState<View>({ scale: 1, x: 0, y: 0 });
  const [failed, setFailed] = useState(false);

  const commit = (next: View) => {
    viewRef.current = next;
    setView(next);
  };

  const fit = () => {
    const el = frame.current;
    if (!el || width < 1 || height < 1) return;
    const scale = clampScale(Math.min((el.clientWidth - 24) / width, (el.clientHeight - 24) / height));
    commit({
      scale,
      x: (el.clientWidth - width * scale) / 2,
      y: (el.clientHeight - height * scale) / 2,
    });
  };

  const zoomAbout = (nextScale: number, px: number, py: number) => {
    const current = viewRef.current;
    const scale = clampScale(nextScale);
    const ratio = scale / current.scale;
    commit({
      scale,
      x: px - (px - current.x) * ratio,
      y: py - (py - current.y) * ratio,
    });
  };

  const zoomCenter = (factor: number) => {
    const el = frame.current;
    if (!el) return;
    zoomAbout(viewRef.current.scale * factor, el.clientWidth / 2, el.clientHeight / 2);
  };

  useEffect(() => {
    let frameId = 0;
    const run = () => {
      const el = frame.current;
      if (!el || el.clientWidth < 40) {
        frameId = requestAnimationFrame(run);
        return;
      }
      const scale = clampScale(Math.min((el.clientWidth - 24) / width, (el.clientHeight - 24) / height));
      const next = {
        scale,
        x: (el.clientWidth - width * scale) / 2,
        y: (el.clientHeight - height * scale) / 2,
      };
      viewRef.current = next;
      setView(next);
    };
    run();
    return () => cancelAnimationFrame(frameId);
  }, [width, height, src]);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = el.getBoundingClientRect();
      const current = viewRef.current;
      const scale = clampScale(current.scale * (event.deltaY < 0 ? 1.12 : 1 / 1.12));
      const ratio = scale / current.scale;
      const px = event.clientX - rect.left;
      const py = event.clientY - rect.top;
      const next = { scale, x: px - (px - current.x) * ratio, y: py - (py - current.y) * ratio };
      viewRef.current = next;
      setView(next);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const drag = useRef<{ id: number; x: number; y: number; ox: number; oy: number } | null>(null);

  return (
    <div className="wiring-viewer">
      <div className="wiring-toolbar">
        <button type="button" className="btn-ghost" onClick={() => zoomCenter(1 / 1.25)}>
          Zoom out
        </button>
        <button type="button" className="btn-ghost" onClick={() => zoomCenter(1.25)}>
          Zoom in
        </button>
        <button type="button" className="btn-ghost" onClick={fit}>
          Fit
        </button>
        <button
          type="button"
          className="btn-ghost"
          onClick={() => {
            const el = frame.current;
            if (!el) return;
            commit({ scale: 1, x: (el.clientWidth - width) / 2, y: 16 });
          }}
        >
          100%
        </button>
        <span className="muted small">{Math.round(view.scale * 100)}%</span>
      </div>
      <div
        ref={frame}
        className="wiring-stage diagram-frame"
        tabIndex={0}
        role="application"
        aria-label={`${title}. Drag to pan, scroll to zoom.`}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          const current = viewRef.current;
          drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, ox: current.x, oy: current.y };
        }}
        onPointerMove={(event) => {
          const active = drag.current;
          if (!active || active.id !== event.pointerId) return;
          commit({
            scale: viewRef.current.scale,
            x: active.ox + event.clientX - active.x,
            y: active.oy + event.clientY - active.y,
          });
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onKeyDown={(event) => {
          const step = 48;
          if (event.key === "+" || event.key === "=") {
            event.preventDefault();
            zoomCenter(1.25);
          } else if (event.key === "-" || event.key === "_") {
            event.preventDefault();
            zoomCenter(1 / 1.25);
          } else if (event.key === "0") {
            event.preventDefault();
            fit();
          } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            commit({ ...viewRef.current, x: viewRef.current.x + step });
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            commit({ ...viewRef.current, x: viewRef.current.x - step });
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            commit({ ...viewRef.current, y: viewRef.current.y + step });
          } else if (event.key === "ArrowDown") {
            event.preventDefault();
            commit({ ...viewRef.current, y: viewRef.current.y - step });
          }
        }}
      >
        {failed ? (
          <p className="wiring-stage-error">This sheet did not load. Use the upstream link above to open the file.</p>
        ) : (
          // The sheet is the page content, so it loads with the view. The index does not request SVG bytes.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={title}
            draggable={false}
            style={{
              width: Math.max(1, width * view.scale),
              height: Math.max(1, height * view.scale),
              transform: `translate(${view.x}px, ${view.y}px)`,
            }}
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </div>
  );
}
