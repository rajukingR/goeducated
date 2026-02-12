import React, { useEffect, useState } from "react";

/**
 * StudentMessages.jsx
 * Simple student messages panel for dashboard
 *
 * - Fetches messages from /api/student/messages (GET)
 * - Marks messages read via /api/student/messages/:id/read (POST)
 * - Deletes messages via /api/student/messages/:id (DELETE)
 * - Sends reply via /api/student/messages/:id/reply (POST)
 *
 * The endpoints are example placeholders — adapt to your backend.
 */

export default function StudentMessages() {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selected, setSelected] = useState(null);
    const [search, setSearch] = useState("");
    const [replyText, setReplyText] = useState("");
    const [sending, setSending] = useState(false);

    useEffect(() => {
        fetchMessages();
    }, []);

    async function fetchMessages() {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch("/api/student/messages");
            if (!res.ok) throw new Error(`Failed to load (${res.status})`);
            const data = await res.json();
            // expect array of { id, from, subject, body, createdAt, unread }
            setMessages(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(err.message || "Failed to fetch messages");
            // fallback mock data so UI still works during development
            setMessages([
                {
                    id: "1",
                    from: "Instructor A",
                    subject: "Welcome to the course",
                    body: "Hi! Welcome. Please read the syllabus.",
                    createdAt: new Date().toISOString(),
                    unread: true,
                },
                {
                    id: "2",
                    from: "Support",
                    subject: "Account notice",
                    body: "Your account has been updated.",
                    createdAt: new Date().toISOString(),
                    unread: false,
                },
            ]);
        } finally {
            setLoading(false);
        }
    }

    function filteredMessages() {
        const q = search.trim().toLowerCase();
        if (!q) return messages;
        return messages.filter(
            (m) =>
                (m.subject || "").toLowerCase().includes(q) ||
                (m.from || "").toLowerCase().includes(q) ||
                (m.body || "").toLowerCase().includes(q)
        );
    }

    async function markAsRead(id) {
        // optimistic update
        setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, unread: false } : m)));
        try {
            await fetch(`/api/student/messages/${encodeURIComponent(id)}/read`, { method: "POST" });
        } catch {
            // ignore error; could rollback if needed
        }
    }

    async function deleteMessage(id) {
        if (!window.confirm("Delete this message?")) return;
        // optimistic remove
        const prev = messages;
        setMessages((p) => p.filter((m) => m.id !== id));
        if (selected && selected.id === id) setSelected(null);
        try {
            const res = await fetch(`/api/student/messages/${encodeURIComponent(id)}`, { method: "DELETE" });
            if (!res.ok) throw new Error();
        } catch {
            // rollback on error
            setMessages(prev);
            alert("Failed to delete message");
        }
    }

    async function sendReply(toId) {
        if (!replyText.trim()) return;
        setSending(true);
        try {
            const res = await fetch(`/api/student/messages/${encodeURIComponent(toId)}/reply`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ body: replyText }),
            });
            if (!res.ok) throw new Error("Failed to send");
            setReplyText("");
            alert("Reply sent");
        } catch (err) {
            alert(err.message || "Failed to send reply");
        } finally {
            setSending(false);
        }
    }

    return (
        <div style={{ display: "flex", gap: 20, padding: 16, fontFamily: "Arial, sans-serif" }}>
            <div style={{ width: 360, borderRight: "1px solid #eee", paddingRight: 12 }}>
                <div style={{ marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
                    <h3 style={{ margin: 0, fontSize: 18 }}>Messages</h3>
                    <button onClick={fetchMessages} style={{ marginLeft: "auto" }} title="Refresh">
                        Refresh
                    </button>
                </div>

                <input
                    placeholder="Search messages..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{
                        width: "100%",
                        padding: "8px 10px",
                        marginBottom: 12,
                        boxSizing: "border-box",
                        borderRadius: 4,
                        border: "1px solid #ccc",
                    }}
                />

                {loading && <div>Loading…</div>}
                {error && <div style={{ color: "crimson", marginBottom: 8 }}>{error}</div>}

                <div style={{ maxHeight: 520, overflow: "auto" }}>
                    {filteredMessages().length === 0 && !loading && <div>No messages</div>}
                    {filteredMessages().map((m) => (
                        <div
                            key={m.id}
                            onClick={() => {
                                setSelected(m);
                                if (m.unread) markAsRead(m.id);
                            }}
                            style={{
                                padding: 10,
                                borderBottom: "1px solid #f0f0f0",
                                background: selected && selected.id === m.id ? "#f9f9ff" : "#fff",
                                cursor: "pointer",
                                display: "flex",
                                gap: 8,
                                alignItems: "flex-start",
                            }}
                        >
                            <div
                                style={{
                                    width: 10,
                                    height: 10,
                                    borderRadius: 10,
                                    marginTop: 6,
                                    background: m.unread ? "#0078d4" : "#ddd",
                                    flex: "0 0 10px",
                                }}
                            />
                            <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: m.unread ? 600 : 500, fontSize: 14 }}>{m.subject}</div>
                                <div style={{ color: "#666", fontSize: 12 }}>{m.from} · {new Date(m.createdAt).toLocaleString()}</div>
                                <div style={{ color: "#333", fontSize: 13, marginTop: 6, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                    {m.body}
                                </div>
                            </div>
                            <div style={{ marginLeft: 8 }}>
                                <button onClick={(e) => { e.stopPropagation(); deleteMessage(m.id); }} title="Delete" style={{ background: "transparent", border: "none", color: "#c33", cursor: "pointer" }}>
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div style={{ flex: 1 }}>
                {!selected && (
                    <div style={{ color: "#666" }}>
                        Select a message to view details.
                    </div>
                )}

                {selected && (
                    <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                            <div>
                                <div style={{ fontSize: 18, fontWeight: 600 }}>{selected.subject}</div>
                                <div style={{ color: "#666", fontSize: 13 }}>{selected.from} · {new Date(selected.createdAt).toLocaleString()}</div>
                            </div>
                            <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                                {selected.unread && (
                                    <button onClick={() => markAsRead(selected.id)} style={{ padding: "6px 10px" }}>
                                        Mark read
                                    </button>
                                )}
                                <button onClick={() => deleteMessage(selected.id)} style={{ padding: "6px 10px", background: "#fee", border: "1px solid #f5c" }}>
                                    Delete
                                </button>
                            </div>
                        </div>

                        <div style={{ whiteSpace: "pre-wrap", padding: 12, border: "1px solid #eee", borderRadius: 6, background: "#fff" }}>
                            {selected.body}
                        </div>

                        <div style={{ marginTop: 16 }}>
                            <h4 style={{ marginBottom: 8 }}>Reply</h4>
                            <textarea
                                value={replyText}
                                onChange={(e) => setReplyText(e.target.value)}
                                rows={5}
                                style={{ width: "100%", padding: 8, boxSizing: "border-box", borderRadius: 4, border: "1px solid #ccc" }}
                            />
                            <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
                                <button disabled={sending || !replyText.trim()} onClick={() => sendReply(selected.id)}>
                                    {sending ? "Sending…" : "Send Reply"}
                                </button>
                                <button onClick={() => setReplyText("")} style={{ background: "#f5f5f5" }}>Clear</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}