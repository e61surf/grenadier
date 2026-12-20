import { readFileSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import Link from "next/link";
import { DiagramFrame } from "@/components/portal/diagram-frame";
import { towProFigure, type TowProFigure } from "@/lib/portal/tow-pro";

function originalSvgMarkup(src: string): string {
  const relative = src.replace(/^\//, "");
  return readFileSync(join(process.cwd(), "public", relative), "utf8").replace(/^<\?xml[^>]*>\s*/u, "");
}

function OriginalFigure({ item }: { item: TowProFigure }) {
  return (
    <figure className="photo guide-figure">
      <DiagramFrame label={item.alt}>
        <div className="inline-svg" dangerouslySetInnerHTML={{ __html: originalSvgMarkup(item.src) }} />
      </DiagramFrame>
      <figcaption>
        <span className="photo-num">Figure {item.n}</span> {item.caption}{" "}
        <span className="figure-credit">{item.credit}</span>
      </figcaption>
    </figure>
  );
}

function CommunityFigure({ item }: { item: TowProFigure }) {
  const href = item.href ?? item.src;
  return (
    <figure className="photo guide-figure">
      <Link href={href} className="photo-frame sheet-preview" aria-label={`Open figure ${item.n} in the wiring viewer`}>
        <Image
          src={item.src}
          alt={item.alt}
          width={item.width ?? 1122}
          height={item.height ?? 1587}
          sizes="(max-width: 1024px) 100vw, 720px"
          unoptimized
        />
      </Link>
      <figcaption>
        <span className="photo-num">Figure {item.n}</span> {item.caption}{" "}
        <span className="figure-credit">{item.credit}</span>
      </figcaption>
    </figure>
  );
}

export function TowProFigureGrid({ numbers }: { numbers: number[] }) {
  if (numbers.length === 0) return null;
  return (
    <div className="photo-grid guide-figure-grid">
      {numbers.map((n) => {
        const item = towProFigure(n);
        return item.kind === "community" ? <CommunityFigure key={item.n} item={item} /> : <OriginalFigure key={item.n} item={item} />;
      })}
    </div>
  );
}
