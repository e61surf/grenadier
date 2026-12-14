"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { REFERENCES } from "@/lib/portal/references";
import { WiringCredit } from "@/components/portal/wiring-credit";

const CATEGORIES = [
  ["ALL", "All"],
  ["CAN_UDS", "CAN, OBD-II, UDS"],
  ["TOWING", "Towing"],
  ["TOOLS_HW", "Hardware and repos"],
] as const;

function domain(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function ReferencesBrowser() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number][0]>("ALL");
  const [query, setQuery] = useState("");

  const rows = useMemo(() => {
    const needle = query.toLowerCase().trim();
    return REFERENCES.filter((item) => {
      const categoryMatch = category === "ALL" || item.cat === category;
      const text = !needle || item.title.toLowerCase().includes(needle) || item.url.toLowerCase().includes(needle);
      return categoryMatch && text;
    });
  }, [category, query]);

  return (
    <section id="tab-references" className="tab-panel doc">
      <header className="doc-head">
        <h1>Sources</h1>
        <p className="lede">
          The community, supplier, and standards sources behind this reference. Claims that rest on thin evidence are marked where they appear.
        </p>
      </header>

      <section id="credits" className="doc-section">
        <h2>Credits and licenses</h2>
        <div className="prose">
          <p>
            Code in this repository is <a href="https://github.com/e61surf/grenadier/blob/master/LICENSE">MIT</a>. Original writing, research notes, and the site&apos;s own diagrams are{" "}
            <a href="https://github.com/e61surf/grenadier/blob/master/LICENSE-CONTENT">CC BY 4.0</a>. Third-party material stays with its authors. Suggested attribution for original content: Grenadier Technical Reference by David Filbey (Filbey &amp; Associates / e61 Labs), licensed under CC BY 4.0.
          </p>
        </div>
        <WiringCredit />
        <p className="inline-links">
          <Link href="/wiring">Wiring sheets</Link>
        </p>
      </section>

      <section className="doc-section">
        <div className="registry-tools">
          <div className="seg" role="group" aria-label="Category">
            {CATEGORIES.map(([key, label]) => (
              <button key={key} type="button" aria-pressed={category === key} onClick={() => setCategory(key)}>
                {label}
              </button>
            ))}
          </div>
          <input
            id="refSearchInput"
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search sources"
            aria-label="Search sources"
          />
        </div>
        <p className="muted small">
          {rows.length} of {REFERENCES.length} sources
        </p>
        <ul id="referencesGrid" className="link-list">
          {rows.map((item) => (
            <li key={item.id}>
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                {item.title}
                <span>{domain(item.url)}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
