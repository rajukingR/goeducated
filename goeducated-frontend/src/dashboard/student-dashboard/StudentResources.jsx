import React, { useEffect, useState, useMemo } from "react";

/**
 * StudentResources.jsx
 *
 * Lightweight student resources list for a dashboard.
 * - Fetches from an API endpoint (optional) or falls back to local mock data
 * - Search, filter by type, mark resources completed (persisted to localStorage)
 * - View details and download/open resources
 *
 * Usage:
 * <StudentResources fetchUrl="/api/student/resources" />
 *
 * The component is intentionally dependency-free (uses fetch).
 */

const RESOURCE_STORAGE_KEY = "studentResourcesCompleted_v1";

const defaultMocks = [
    {
        id: "r1",
        title: "Intro to React",
        description: "Short guide covering fundamentals of React components and hooks.",
        type: "article",
        href: "https://reactjs.org/docs/getting-started.html",
        meta: { length: "10 min", format: "web" },
    },
    {
        id: "r2",
        title: "JavaScript Promises",
        description: "PDF notes on promises, async/await, and common patterns.",
        type: "pdf",
        href: "/assets/docs/js-promises.pdf",
        meta: { length: "6 pages", format: "pdf" },
    },
    {
        id: "r3",
        title: "CSS Grid Crash Course",
        description: "20-minute video walkthrough of building layouts with CSS Grid.",
        type: "video",
        href: "https://www.youtube.com/watch?v=jV8B24rSN5o",
        meta: { length: "20 min", provider: "YouTube" },
    },
    {
        id: "r4",
        title: "Testing React Apps",
        description: "Link to a practical tutorial on testing React components with jest + RTL.",
        type: "link",
        href: "https://kentcdodds.com/blog/introducing-react-testing-library",
        meta: { length: "read", format: "web" },
    },
];

function humanType(type) {
    switch (type) {
        case "pdf":
            return "PDF";
        case "video":
            return "Video";
        case "article":
            return "Article";
        case "link":
            return "Link";
        default:
            return type;
    }
}

export default function StudentResources({ fetchUrl }) {
    const [resources, setResources] = useState([]);
    const [loading, setLoading] = useState(Boolean(fetchUrl));
    const [error, setError] = useState(null);

    const [query, setQuery] = useState("");
    const [filter, setFilter] = useState("all");
    const [completed, setCompleted] = useState(() => {
        try {
            const raw = localStorage.getItem(RESOURCE_STORAGE_KEY);
            return raw ? JSON.parse(raw) : {};
        } catch {
            return {};
        }
    });
    const [selected, setSelected] = useState(null);

    useEffect(() => {
        if (!fetchUrl) {
            // use mock data
            setResources(defaultMocks);
            setLoading(false);
            return;
        }

        let mounted = true;
        setLoading(true);
        fetch(fetchUrl)
            .then((res) => {
                if (!res.ok) throw new Error(`Failed to load resources (${res.status})`);
                return res.json();
            })
            .then((data) => {
                if (!mounted) return;
                // expect array of resources
                setResources(Array.isArray(data) ? data : defaultMocks);
                setError(null);
            })
            .catch((err) => {
                if (!mounted) return;
                setError(err.message || "Failed to load");
                setResources(defaultMocks);
            })
            .finally(() => mounted && setLoading(false));

        return () => {
            mounted = false;
        };
    }, [fetchUrl]);

    useEffect(() => {
        try {
            localStorage.setItem(RESOURCE_STORAGE_KEY, JSON.stringify(completed));
        } catch {
            // ignore storage errors
        }
    }, [completed]);

    const types = useMemo(() => {
        const set = new Set(resources.map((r) => r.type));
        return ["all", ...Array.from(set)];
    }, [resources]);

    const visible = useMemo(() => {
        return resources.filter((r) => {
            const matchesFilter = filter === "all" ? true : r.type === filter;
            const q = query.trim().toLowerCase();
            const matchesQuery =
                !q ||
                r.title.toLowerCase().includes(q) ||
                (r.description && r.description.toLowerCase().includes(q));
            return matchesFilter && matchesQuery;
        });
    }, [resources, filter, query]);

    function toggleCompleted(id) {
        setCompleted((prev) => {
            const next = { ...prev };
            if (next[id]) delete next[id];
            else next[id] = Date.now();
            return next;
        });
    }

    function handleDownload(r) {
        // open in new tab for external links; for same-origin PDFs allow download
        if (!r.href) return;
        const isSameOrigin = (() => {
            try {
                const url = new URL(r.href, window.location.href);
                return url.origin === window.location.origin;
            } catch {
                return false;
            }
        })();

        if (isSameOrigin && r.href.endsWith(".pdf")) {
            // programmatic download
            const a = document.createElement("a");
            a.href = r.href;
            a.download = r.title || "";
            document.body.appendChild(a);
            a.click();
            a.remove();
        } else {
            window.open(r.href, "_blank", "noopener");
        }
    }

    if (loading) {
        return <div>Loading resources…</div>;
    }

    if (error) {
        // still render resources (fallback) but show error
    }

    return (
        <div style={{ maxWidth: 980, margin: "0 auto", padding: 12 }}>
            <header style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12 }}>
                <h2 style={{ margin: 0, fontSize: 20 }}>Resources</h2>
                <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                    <input
                        aria-label="Search resources"
                        placeholder="Search title or description..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        style={{ padding: "6px 8px", minWidth: 220 }}
                    />
                    <select
                        aria-label="Filter by type"
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        style={{ padding: "6px 8px" }}
                    >
                        {types.map((t) => (
                            <option key={t} value={t}>
                                {t === "all" ? "All" : humanType(t)}
                            </option>
                        ))}
                    </select>
                </div>
            </header>

            {error && (
                <div style={{ color: "crimson", marginBottom: 8 }}>
                    Could not fetch resources: {error} — showing fallback data.
                </div>
            )}

            <div style={{ display: "grid", gap: 10 }}>
                {visible.length === 0 && <div>No resources found.</div>}

                {visible.map((r) => {
                    const isDone = Boolean(completed[r.id]);
                    return (
                        <article
                            key={r.id}
                            style={{
                                border: "1px solid #e1e4e8",
                                padding: 12,
                                borderRadius: 6,
                                display: "flex",
                                gap: 12,
                                alignItems: "flex-start",
                                background: isDone ? "#f6ffed" : "white",
                            }}
                        >
                            <div style={{ flex: "0 0 60px", textAlign: "center" }}>
                                <div
                                    style={{
                                        width: 48,
                                        height: 48,
                                        borderRadius: 6,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        background: "#fafafa",
                                        border: "1px solid #eee",
                                        fontSize: 12,
                                        color: "#333",
                                    }}
                                >
                                    {humanType(r.type)}
                                </div>
                                <button
                                    aria-pressed={isDone}
                                    onClick={() => toggleCompleted(r.id)}
                                    style={{
                                        marginTop: 8,
                                        fontSize: 12,
                                        padding: "6px 8px",
                                        cursor: "pointer",
                                    }}
                                >
                                    {isDone ? "Completed" : "Mark done"}
                                </button>
                            </div>

                            <div style={{ flex: 1 }}>
                                <h3 style={{ margin: "0 0 6px 0", fontSize: 16 }}>{r.title}</h3>
                                {r.description && (
                                    <p style={{ margin: "0 0 8px 0", color: "#444" }}>{r.description}</p>
                                )}

                                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                                    <button
                                        onClick={() => handleDownload(r)}
                                        style={{
                                            padding: "6px 10px",
                                            cursor: "pointer",
                                            background: "#0366d6",
                                            color: "white",
                                            border: "none",
                                            borderRadius: 4,
                                        }}
                                    >
                                        Open
                                    </button>
                                    <button
                                        onClick={() => setSelected(r)}
                                        style={{
                                            padding: "6px 10px",
                                            cursor: "pointer",
                                            background: "#f1f3f5",
                                            border: "1px solid #e1e4e8",
                                            borderRadius: 4,
                                        }}
                                    >
                                        Details
                                    </button>
                                    {r.meta && (
                                        <span style={{ color: "#666", alignSelf: "center" }}>
                                            {r.meta.length && <>{r.meta.length} • </>}
                                            {r.meta.format || r.meta.provider}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div style={{ flex: "0 0 90px", textAlign: "right", color: "#666", fontSize: 13 }}>
                                <div>{new Date(r.createdAt || Date.now()).toLocaleDateString()}</div>
                                <div style={{ marginTop: 8 }}>
                                    {isDone ? "✓ Completed" : "Not started"}
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>

            {selected && (
                <div
                    role="dialog"
                    aria-modal="true"
                    style={{
                        position: "fixed",
                        inset: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "rgba(0,0,0,0.35)",
                        zIndex: 9999,
                        padding: 24,
                    }}
                    onClick={() => setSelected(null)}
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            width: "min(860px, 96%)",
                            background: "white",
                            borderRadius: 8,
                            padding: 18,
                            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                        }}
                    >
                        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                            <h3 style={{ margin: 0 }}>{selected.title}</h3>
                            <div style={{ display: "flex", gap: 8 }}>
                                <button
                                    onClick={() => {
                                        toggleCompleted(selected.id);
                                        setSelected(null);
                                    }}
                                    style={{
                                        padding: "6px 10px",
                                        cursor: "pointer",
                                        background: "#28a745",
                                        color: "white",
                                        border: "none",
                                        borderRadius: 4,
                                    }}
                                >
                                    Mark done
                                </button>
                                <button
                                    onClick={() => setSelected(null)}
                                    style={{
                                        padding: "6px 10px",
                                        cursor: "pointer",
                                        background: "#f1f3f5",
                                        border: "1px solid #e1e4e8",
                                        borderRadius: 4,
                                    }}
                                >
                                    Close
                                </button>
                            </div>
                        </header>

                        <section style={{ marginTop: 12, color: "#333" }}>
                            <p>{selected.description}</p>
                            {selected.href && (
                                <p>
                                    Link:{" "}
                                    <a href={selected.href} target="_blank" rel="noopener noreferrer">
                                        {selected.href}
                                    </a>
                                </p>
                            )}
                            {selected.meta && (
                                <dl style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                                    {selected.meta.length && (
                                        <div>
                                            <dt style={{ fontWeight: 600 }}>Length</dt>
                                            <dd style={{ margin: 0 }}>{selected.meta.length}</dd>
                                        </div>
                                    )}
                                    {selected.meta.format && (
                                        <div>
                                            <dt style={{ fontWeight: 600 }}>Format</dt>
                                            <dd style={{ margin: 0 }}>{selected.meta.format}</dd>
                                        </div>
                                    )}
                                    {selected.meta.provider && (
                                        <div>
                                            <dt style={{ fontWeight: 600 }}>Provider</dt>
                                            <dd style={{ margin: 0 }}>{selected.meta.provider}</dd>
                                        </div>
                                    )}
                                </dl>
                            )}
                        </section>
                    </div>
                </div>
            )}
        </div>
    );
}