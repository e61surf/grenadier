"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";

export function DiagramFrame({
  children,
  label,
  kind = "svg",
  tapToZoom = true,
}: {
  children: ReactNode;
  label: string;
  kind?: "svg" | "text";
  tapToZoom?: boolean;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [narrow, setNarrow] = useState(false);
  const [textScale, setTextScale] = useState(1);
  const [textHeight, setTextHeight] = useState<number | undefined>(undefined);
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const titleId = useId();

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const measure = () => {
      const width = frame.clientWidth;
      if (kind === "svg") {
        setNarrow(width < 900);
        return;
      }
      const inner = innerRef.current;
      if (!inner) return;
      inner.style.transform = "none";
      const target = inner.querySelector("pre") ?? inner;
      const natural = target.scrollWidth;
      const scale = natural > width && natural > 0 ? Math.round((width / natural) * 1000) / 1000 : 1;
      setTextScale(scale);
      setTextHeight(Math.ceil(target.scrollHeight * scale));
      setNarrow(scale < 0.92 || width < 520);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [kind]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const openLightbox = () => {
    setZoom(1);
    setOpen(true);
  };

  const textStyle: CSSProperties | undefined =
    kind === "text"
      ? {
          transform: `scale(${textScale})`,
          transformOrigin: "top left",
          width: textScale < 1 ? `${100 / textScale}%` : "100%",
        }
      : undefined;

  return (
    <div ref={frameRef} className={`diagram-frame diagram-frame-${kind}`}>
      <div
        className="diagram-frame-canvas"
        style={kind === "text" ? { height: textHeight } : undefined}
        data-tap={narrow && tapToZoom ? "true" : "false"}
        onClick={() => {
          if (narrow && tapToZoom) openLightbox();
        }}
        onKeyDown={(event) => {
          if (narrow && tapToZoom && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            openLightbox();
          }
        }}
        role={narrow && tapToZoom ? "button" : undefined}
        tabIndex={narrow && tapToZoom ? 0 : undefined}
        aria-label={narrow && tapToZoom ? `Enlarge ${label}` : undefined}
      >
        <div ref={innerRef} style={textStyle}>
          {children}
        </div>
      </div>
      {narrow && (
        <button
          type="button"
          className="diagram-zoom-btn"
          onClick={(event) => {
            event.stopPropagation();
            openLightbox();
          }}
        >
          Enlarge diagram
        </button>
      )}
      {open && (
        <div
          className="diagram-lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          style={{ ["--diagram-zoom" as string]: String(zoom) }}
        >
          <div className="diagram-lightbox-bar">
            <span id={titleId}>{label}</span>
            <div className="diagram-lightbox-actions">
              <button type="button" className="btn-ghost" onClick={() => setZoom((value) => Math.max(1, Math.round((value - 0.25) * 100) / 100))}>
                Zoom out
              </button>
              <button type="button" className="btn-ghost" onClick={() => setZoom((value) => Math.min(3, Math.round((value + 0.25) * 100) / 100))}>
                Zoom in
              </button>
              <button type="button" className="btn-ghost" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>
          </div>
          <div className="diagram-lightbox-stage">
            <div className="diagram-lightbox-scale" style={{ width: kind === "svg" ? 880 * zoom : "max-content" }}>
              {children}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
