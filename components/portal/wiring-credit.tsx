import { WIRING_CATALOG, shortSha, type WiringSheet } from "@/lib/portal/wiring";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function WiringCredit({ sheet }: { sheet?: WiringSheet }) {
  const catalog = WIRING_CATALOG;
  return (
    <aside className="wiring-credit" aria-label="Attribution">
      <p>
        Community drawing by{" "}
        {catalog.authors.map((author, index) => (
          <span key={`${author.name}-${author.email}`}>
            {index > 0 ? ", " : null}
            {author.name === "koshari-dev" ? (
              <a href="https://github.com/koshari-dev" {...ext}>
                koshari-dev (holto)
              </a>
            ) : (
              author.name
            )}
          </span>
        ))}
        . Published in{" "}
        <a href={catalog.treeUrl} {...ext}>
          {catalog.repo}
        </a>{" "}
        at <span className="mono">{shortSha()}</span>
        {sheet ? (
          <>
            . This file:{" "}
            <a href={sheet.upstreamUrl} {...ext}>
              {sheet.upstreamPath}
            </a>
          </>
        ) : null}
        .
      </p>
      <p>
        The workshop sheets are community work derived from INEOS workshop material. This site does not license them:
        they are outside the MIT grant and the CC BY 4.0 grant, and they remain the property of their authors.
      </p>
      <p className="inline-links">
        <a href={catalog.repoUrl} {...ext}>
          Upstream repository
        </a>
        <a href={catalog.viewerUrl} {...ext}>
          Upstream viewer
        </a>
        {sheet ? (
          <a href={sheet.upstreamUrl} {...ext}>
            View upstream
          </a>
        ) : (
          <a href={catalog.forumUrl} {...ext}>
            Forum thread
          </a>
        )}
      </p>
    </aside>
  );
}
