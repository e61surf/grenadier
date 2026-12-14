"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { NAV_SECTIONS } from "@/lib/portal/sections";
import { searchPortal } from "@/lib/portal/search";

const ToastContext = createContext<(message: string) => void>(() => {});

export function useToast() {
  return useContext(ToastContext);
}

function useSearchShortcut(): "⌘" | "Ctrl" | null {
  const [label, setLabel] = useState<"⌘" | "Ctrl" | null>(null);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const coarse = window.matchMedia("(pointer: coarse)");
    const apply = () => {
      if (!wide.matches || coarse.matches) {
        setLabel(null);
        return;
      }
      const ua = navigator.userAgent || "";
      const platform = navigator.platform || "";
      const mac = /Mac|iPhone|iPad|iPod/.test(platform) || /Mac OS|iPhone|iPad/.test(ua);
      setLabel(mac ? "⌘" : "Ctrl");
    };
    apply();
    wide.addEventListener("change", apply);
    coarse.addEventListener("change", apply);
    return () => {
      wide.removeEventListener("change", apply);
      coarse.removeEventListener("change", apply);
    };
  }, []);

  return label;
}

export function PortalChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const shortcut = useSearchShortcut();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const results = useMemo(() => (searchOpen ? searchPortal(query) : []), [query, searchOpen]);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2200);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    const input = document.getElementById("modalSearchInput");
    if (input instanceof HTMLInputElement) input.focus();
  }, [searchOpen]);

  return (
    <ToastContext.Provider value={notify}>
      <div className="min-h-screen flex flex-col">
        <a className="skip-link" href="#content">Skip to content</a>
        <header className="site-header">
          <div className="shell header-bar">
            <Link href="/" className="brand">
              <span className="brand-name">Grenadier Reference</span>
            </Link>
            <nav className="primary-nav" aria-label="Sections">
              {NAV_SECTIONS.map((section) => {
                const active = section.match.some(
                  (href) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)),
                );
                return (
                  <Link
                    key={section.href}
                    href={section.href}
                    className={active ? "nav-tab tab-btn-active" : "nav-tab"}
                    aria-current={active ? "page" : undefined}
                  >
                    {section.label}
                  </Link>
                );
              })}
            </nav>
            <button
              type="button"
              className="search-launch"
              aria-label={shortcut ? `Search (${shortcut} K)` : "Search"}
              title={shortcut ? `Search (${shortcut} K)` : "Search"}
              aria-haspopup="dialog"
              aria-expanded={searchOpen}
              aria-keyshortcuts={shortcut === "⌘" ? "Meta+K" : shortcut === "Ctrl" ? "Control+K" : undefined}
              onClick={() => setSearchOpen(true)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </button>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="shell site-footer-bar">
            <p className="site-footer-note">
              An independent reference by Filbey &amp; Associates / e61 Labs. Not affiliated with INEOS Automotive. Code MIT · Original content CC BY 4.0 · Third-party material belongs to its authors, see{" "}
              <Link href="/references#credits">credits</Link>.
            </p>
          </div>
        </footer>
      </div>

      <div
        id="quickSearchModal"
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        aria-hidden={searchOpen ? undefined : true}
        className={searchOpen ? "search-modal overlay-scrim" : "search-modal overlay-scrim hidden"}
      >
        <div className="overlay-panel search-panel">
          <div className="search-panel-bar">
            <span className="overlay-label">Search</span>
            <input
              id="modalSearchInput"
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Type an ECU (0x0681, TRM, DME), DID (0xF190, 0xF101), or wire color (BLU/ORG)"
              className="search-panel-input"
            />
            <button type="button" className="btn-ghost search-dismiss" onClick={() => setSearchOpen(false)}>ESC</button>
          </div>
          <div className="search-results">
            {results.map((item) => (
              <button
                key={`${item.type}-${item.title}`}
                type="button"
                className="search-result"
                onClick={() => {
                  setSearchOpen(false);
                  const href = item.href;
                  const hashAt = href.indexOf("#");
                  if (hashAt > 0 && window.location.pathname === href.slice(0, hashAt)) {
                    window.location.hash = href.slice(hashAt);
                    return;
                  }
                  router.push(href);
                }}
              >
                <div>
                  <div className="search-result-title">{item.title}</div>
                  <div className="search-result-sub">{item.sub}</div>
                </div>
                <span className="overlay-chip">{item.type}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={toast ? "toast-banner" : "toast-banner hidden"} role="status">
        {toast}
      </div>
    </ToastContext.Provider>
  );
}
