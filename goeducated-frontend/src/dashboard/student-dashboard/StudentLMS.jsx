import React, { useEffect, useState, useCallback } from "react";
import PropTypes from "prop-types";

/**
 * StudentLMS.jsx
 *
 * Lightweight student LMS dashboard component.
 * - Fetches courses, modules, and assignments from configurable endpoints.
 * - Shows course progress, upcoming assignments, and module viewer.
 *
 * Usage:
 * <StudentLMS apiBase="/api" studentId="123" />
 *
 * This component is self-contained and uses fetch. Replace endpoints as needed.
 */

const styles = {
    container: { fontFamily: "Arial, sans-serif", padding: 20, maxWidth: 1000, margin: "0 auto" },
    header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
    title: { fontSize: 22, fontWeight: 600 },
    grid: { display: "grid", gridTemplateColumns: "1fr 360px", gap: 16 },
    card: { background: "#fff", border: "1px solid #e6e6e6", borderRadius: 8, padding: 12 },
    list: { listStyle: "none", padding: 0, margin: 0 },
    listItem: { padding: 10, borderBottom: "1px solid #f1f1f1", display: "flex", justifyContent: "space-between", alignItems: "center" },
    progressBarWrap: { height: 10, background: "#f1f1f1", borderRadius: 6, overflow: "hidden", width: "60%", marginLeft: 12 },
    progressBar: (p) => ({ height: "100%", width: `${p}%`, background: p > 66 ? "#4caf50" : p > 33 ? "#ffb300" : "#f44336" }),
    smallMuted: { color: "#777", fontSize: 12 },
    button: { border: "none", background: "#1976d2", color: "#fff", padding: "6px 10px", borderRadius: 6, cursor: "pointer" },
    linkButton: { background: "transparent", border: "none", color: "#1976d2", cursor: "pointer" },
    moduleViewer: { marginTop: 12 },
    assignmentDue: { color: "#d32f2f", fontWeight: 600 },
    emptyState: { color: "#666", padding: 12, textAlign: "center" }
};

function useApiFetcher(apiBase) {
    const fetchJson = useCallback(
        async (path) => {
            const res = await fetch(`${apiBase}${path}`);
            if (!res.ok) {
                const text = await res.text();
                throw new Error(text || res.statusText);
            }
            return res.json();
        },
        [apiBase]
    );
    return fetchJson;
}

export default function StudentLMS({ apiBase = "/api", studentId }) {
    const fetchJson = useApiFetcher(apiBase);
    const [courses, setCourses] = useState([]);
    const [assignments, setAssignments] = useState([]);
    const [activeCourse, setActiveCourse] = useState(null);
    const [activeModule, setActiveModule] = useState(null);
    const [modules, setModules] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let mounted = true;
        async function load() {
            try {
                setLoading(true);
                setError(null);
                // Example endpoints: /courses?studentId=..., /assignments?studentId=..., /courses/:id/modules
                const [coursesData, assignmentsData] = await Promise.all([
                    fetchJson(`/courses?studentId=${studentId || ""}`),
                    fetchJson(`/assignments?studentId=${studentId || ""}`)
                ]);
                if (!mounted) return;
                setCourses(Array.isArray(coursesData) ? coursesData : []);
                setAssignments(Array.isArray(assignmentsData) ? assignmentsData : []);

                // Auto-select first course and load its modules
                if (Array.isArray(coursesData) && coursesData[0]) {
                    setActiveCourse(coursesData[0]);
                }
            } catch (err) {
                if (!mounted) return;
                setError(err.message || "Failed to load data");
            } finally {
                if (mounted) setLoading(false);
            }
        }
        load();
        return () => {
            mounted = false;
        };
    }, [fetchJson, studentId]);

    useEffect(() => {
        if (!activeCourse) {
            setModules([]);
            setActiveModule(null);
            return;
        }
        let mounted = true;
        async function loadModules() {
            try {
                const data = await fetchJson(`/courses/${activeCourse.id}/modules?studentId=${studentId || ""}`);
                if (!mounted) return;
                const arr = Array.isArray(data) ? data : [];
                setModules(arr);
                setActiveModule(arr[0] || null);
            } catch (err) {
                // Non-fatal: modules might be empty
                setModules([]);
                setActiveModule(null);
            }
        }
        loadModules();
        return () => {
            mounted = false;
        };
    }, [activeCourse, fetchJson, studentId]);

    const markAssignmentComplete = async (assignmentId) => {
        // optimistic update
        setAssignments((prev) => prev.map((a) => (a.id === assignmentId ? { ...a, completed: true } : a)));
        try {
            await fetchJson(`/assignments/${assignmentId}/complete`);
        } catch {
            // rollback on error
            setAssignments((prev) => prev.map((a) => (a.id === assignmentId ? { ...a, completed: false } : a)));
        }
    };

    const openModule = (module) => {
        setActiveModule(module);
        // optionally record that student opened the module
        if (module && module.id) {
            fetch(`${apiBase}/modules/${module.id}/open`, { method: "POST" }).catch(() => {});
        }
    };

    const upcomingAssignments = assignments
        .filter((a) => !a.completed)
        .sort((a, b) => new Date(a.dueDate || Infinity) - new Date(b.dueDate || Infinity))
        .slice(0, 6);

    if (loading) {
        return (
            <div style={styles.container}>
                <div style={styles.header}>
                    <div style={styles.title}>Learning Dashboard</div>
                    <div style={styles.smallMuted}>Loading…</div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div style={styles.container}>
                <div style={styles.header}>
                    <div style={styles.title}>Learning Dashboard</div>
                    <div style={styles.smallMuted}>Error</div>
                </div>
                <div style={{ ...styles.card, color: "#c62828" }}>{error}</div>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div style={styles.title}>Learning Dashboard</div>
                <div style={styles.smallMuted}>Student ID: {studentId || "—"}</div>
            </div>

            <div style={styles.grid}>
                <div>
                    <div style={{ ...styles.card, marginBottom: 12 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                            <div style={{ fontWeight: 600 }}>Courses</div>
                            <div style={styles.smallMuted}>{courses.length} enrolled</div>
                        </div>
                        <ul style={styles.list}>
                            {courses.length === 0 && <li style={styles.emptyState}>No courses found.</li>}
                            {courses.map((c) => (
                                <li
                                    key={c.id}
                                    style={{
                                        ...styles.listItem,
                                        background: activeCourse && activeCourse.id === c.id ? "#f7fbff" : "transparent"
                                    }}
                                >
                                    <div style={{ display: "flex", alignItems: "center" }}>
                                        <div>
                                            <div style={{ fontWeight: 600 }}>{c.title}</div>
                                            <div style={styles.smallMuted}>{c.instructor || "Instructor"}</div>
                                        </div>
                                        <div style={styles.progressBarWrap}>
                                            <div style={styles.progressBar(Math.round(c.progress || 0))} />
                                        </div>
                                    </div>
                                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                                        <button
                                            style={styles.linkButton}
                                            onClick={() => {
                                                setActiveCourse(c);
                                            }}
                                        >
                                            Open
                                        </button>
                                        <div style={styles.smallMuted}>{Math.round(c.progress || 0)}%</div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div style={styles.card}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                            <div style={{ fontWeight: 600 }}>Modules</div>
                            <div style={styles.smallMuted}>{modules.length}</div>
                        </div>

                        {modules.length === 0 && <div style={styles.emptyState}>Select a course to view modules.</div>}

                        <ul style={styles.list}>
                            {modules.map((m) => (
                                <li key={m.id} style={styles.listItem}>
                                    <div>
                                        <div style={{ fontWeight: 600 }}>{m.title}</div>
                                        <div style={styles.smallMuted}>{m.type || "Lesson"}</div>
                                    </div>
                                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                                        <div style={styles.smallMuted}>{m.duration ? `${m.duration}m` : ""}</div>
                                        <button style={styles.button} onClick={() => openModule(m)}>
                                            View
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>

                        {activeModule && (
                            <div style={styles.moduleViewer}>
                                <div style={{ fontWeight: 700, marginBottom: 6 }}>{activeModule.title}</div>
                                <div style={styles.smallMuted}>{activeModule.description}</div>
                                {activeModule.content && (
                                    <div style={{ marginTop: 10 }}>
                                        {/* Simple rendering: content may be HTML or markdown from API; render as text */}
                                        <div style={{ whiteSpace: "pre-wrap" }}>{activeModule.content}</div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                <div>
                    <div style={{ ...styles.card, marginBottom: 12 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                            <div style={{ fontWeight: 600 }}>Upcoming Assignments</div>
                            <div style={styles.smallMuted}>{assignments.length}</div>
                        </div>
                        <ul style={styles.list}>
                            {upcomingAssignments.length === 0 && <li style={styles.emptyState}>No upcoming assignments.</li>}
                            {upcomingAssignments.map((a) => (
                                <li key={a.id} style={styles.listItem}>
                                    <div>
                                        <div style={{ fontWeight: 600 }}>{a.title}</div>
                                        <div style={styles.smallMuted}>
                                            {a.courseTitle || "Course"} • due {a.dueDate ? new Date(a.dueDate).toLocaleDateString() : "TBD"}
                                        </div>
                                    </div>
                                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                                        {a.dueDate && new Date(a.dueDate) - Date.now() <= 1000 * 60 * 60 * 24 * 3 ? (
                                            <div style={styles.assignmentDue}>Soon</div>
                                        ) : null}
                                        <button
                                            style={styles.button}
                                            onClick={() => {
                                                if (!a.completed) markAssignmentComplete(a.id);
                                            }}
                                            disabled={a.completed}
                                        >
                                            {a.completed ? "Done" : "Complete"}
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div style={styles.card}>
                        <div style={{ fontWeight: 600, marginBottom: 8 }}>Quick Links</div>
                        <div style={styles.smallMuted}>
                            <ul style={{ paddingLeft: 16 }}>
                                <li>
                                    <a href="/profile">Profile</a>
                                </li>
                                <li>
                                    <a href="/calendar">Calendar</a>
                                </li>
                                <li>
                                    <a href="/grades">Grades</a>
                                </li>
                                <li>
                                    <a href="/help">Help & Support</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

StudentLMS.propTypes = {
    apiBase: PropTypes.string,
    studentId: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
};