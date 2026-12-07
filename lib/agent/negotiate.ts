type AcceptPart = { type: string; q: number; order: number };

function parseAccept(header: string): AcceptPart[] {
  return header
    .split(",")
    .map((part, order) => {
      const [rawType, ...params] = part.trim().split(";");
      let q = 1;
      for (const param of params) {
        const [key, value] = param.trim().split("=");
        if (key?.trim().toLowerCase() === "q") {
          const parsed = Number(value);
          if (!Number.isNaN(parsed)) q = parsed;
        }
      }
      return { type: rawType.trim().toLowerCase(), q, order };
    })
    .filter((part) => part.type.length > 0 && part.q > 0);
}

function quality(parts: AcceptPart[], target: string): number {
  const exact = parts.filter((part) => part.type === target);
  if (exact.length > 0) return Math.max(...exact.map((part) => part.q));
  const major = target.slice(0, target.indexOf("/"));
  const wild = parts.filter((part) => part.type === `${major}/*`);
  if (wild.length > 0) return Math.max(...wild.map((part) => part.q));
  const star = parts.filter((part) => part.type === "*/*");
  if (star.length > 0) return Math.max(...star.map((part) => part.q));
  return 0;
}

/** True when text/markdown outranks text/html, or ties and is listed first. */
export function prefersMarkdown(accept: string | null): boolean {
  if (!accept) return false;
  const parts = parseAccept(accept);
  const markdown = quality(parts, "text/markdown");
  const html = quality(parts, "text/html");
  if (markdown === 0 || markdown < html) return false;
  if (markdown > html) return true;
  const markdownOrder = parts.find((part) => part.type === "text/markdown")?.order;
  if (markdownOrder === undefined) return false;
  const htmlOrder = parts.find((part) => part.type === "text/html")?.order;
  if (htmlOrder === undefined) return true;
  return markdownOrder < htmlOrder;
}
