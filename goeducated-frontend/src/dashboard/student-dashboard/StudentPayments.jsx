import React, { useEffect, useState, useCallback } from "react";

const styles = {
    container: { padding: 16, fontFamily: "Inter, Roboto, Arial, sans-serif" },
    header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
    controls: { display: "flex", gap: 8, alignItems: "center" },
    table: { width: "100%", borderCollapse: "collapse" },
    th: { textAlign: "left", borderBottom: "1px solid #e0e0e0", padding: "8px 6px", fontSize: 13, color: "#333" },
    td: { padding: "10px 6px", borderBottom: "1px solid #f2f2f2", fontSize: 14 },
    empty: { padding: 20, color: "#666" },
    btn: { 
        padding: "8px 12px", 
        borderRadius: 6, 
        border: "1px solid #ccc", 
        background: "#fff", 
        cursor: "pointer",
        fontSize: 12,
        fontWeight: "500",
        transition: "all 0.2s ease"
    },
    primaryBtn: { 
        background: "#0366d6", 
        color: "#fff", 
        border: "none",
        padding: "8px 16px"
    },
    successBtn: {
        background: "#10b981",
        color: "#fff",
        border: "none"
    },
    statusBadge: { padding: "4px 8px", borderRadius: 12, fontSize: 12, display: "inline-block" },
    actionCell: { display: "flex", gap: "8px", alignItems: "center" }
};

function formatCurrency(amount, currency = "INR") {
    try {
        return new Intl.NumberFormat('en-IN', { 
            style: 'currency', 
            currency: currency,
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    } catch {
        return `${currency} ${amount}`;
    }
}

function formatDate(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('en-IN') + " " + d.toLocaleTimeString('en-IN', { hour: "2-digit", minute: "2-digit" });
}

// 5 Dummy data records for payments - All amounts in Indian Rupees
const dummyPayments = [
    {
        id: "PAY001",
        date: "2024-12-15T10:30:00Z",
        description: "Spring 2024 Tuition Fee",
        amount: 125000,
        currency: "INR",
        status: "paid",
        receiptUrl: "/receipts/pay001.pdf",
        studentId: "STU001"
    },
    {
        id: "PAY002",
        date: "2024-12-10T14:20:00Z",
        description: "Technology and Lab Fees",
        amount: 25000,
        currency: "INR",
        status: "paid",
        receiptUrl: "/receipts/pay002.pdf",
        studentId: "STU001"
    },
    {
        id: "PAY003",
        date: "2024-12-05T09:15:00Z",
        description: "Library Membership Fee",
        amount: 5,
        currency: "INR",
        status: "pending",
        receiptUrl: null,
        studentId: "STU001"
    },
    {
        id: "PAY004",
        date: "2024-11-28T16:45:00Z",
        description: "Course Materials - Web Development",
        amount: 15000,
        currency: "INR",
        status: "pending",
        receiptUrl: null,
        studentId: "STU001"
    },
    {
        id: "PAY005",
        date: "2024-11-20T11:00:00Z",
        description: "Student Activity Fee",
        amount: 3000,
        currency: "INR",
        status: "failed",
        receiptUrl: null,
        studentId: "STU001"
    }
];

// Razorpay configuration for INR
const RAZORPAY_CONFIG = {
    key: "rzp_live_RcpK13iSWyg3h5", // Your LIVE Razorpay Key ID
    currency: "INR",
    name: "GoEducated University",
    description: "Education Fee Payment",
    theme: {
        color: "#0366d6"
    }
};

export default function StudentPayments({ apiUrl = "/api/student/payments", studentId }) {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [statusFilter, setStatusFilter] = useState("all");
    const [refreshFlag, setRefreshFlag] = useState(0);
    const [processingPayment, setProcessingPayment] = useState(null);

    const fetchPayments = useCallback(async (signal) => {
        setLoading(true);
        setError(null);
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            let filteredData = [...dummyPayments];
            
            if (studentId != null && studentId !== "") {
                filteredData = filteredData.filter(payment => 
                    payment.studentId === String(studentId)
                );
            }
            
            setPayments(filteredData);
        } catch (err) {
            if (err.name !== "AbortError") setError(err.message || "Failed to load payments");
        } finally {
            setLoading(false);
        }
    }, [apiUrl, studentId]);

    useEffect(() => {
        const ctrl = new AbortController();
        fetchPayments(ctrl.signal);
        return () => ctrl.abort();
    }, [fetchPayments, refreshFlag]);

    // Load Razorpay script dynamically
    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            if (window.Razorpay) {
                resolve(true);
                return;
            }

            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    // Handle Pay Now with Razorpay - Direct payment without order creation
    const handlePayNow = async (paymentId) => {
        const payment = payments.find(p => p.id === paymentId);
        if (!payment) return;

        setProcessingPayment(paymentId);

        try {
            // Load Razorpay script
            const scriptLoaded = await loadRazorpayScript();
            if (!scriptLoaded) {
                throw new Error('Failed to load payment gateway');
            }

            // Direct payment options - no order_id needed
            const options = {
                key: RAZORPAY_CONFIG.key,
                amount: Math.round(payment.amount * 100), // Amount in paise
                currency: payment.currency || "INR",
                name: RAZORPAY_CONFIG.name,
                description: `${payment.description} - ${RAZORPAY_CONFIG.description}`,
                handler: function (response) {
                    // Payment successful
                    console.log('Payment successful:', response);
                    setPayments(prevPayments => 
                        prevPayments.map(p => 
                            p.id === paymentId 
                                ? { 
                                    ...p, 
                                    status: "paid", 
                                    receiptUrl: `/receipts/${paymentId}.pdf`,
                                    razorpayPaymentId: response.razorpay_payment_id,
                                    razorpayOrderId: response.razorpay_order_id,
                                    razorpaySignature: response.razorpay_signature
                                }
                                : p
                        )
                    );
                    alert(`✅ Payment Successful!\n\nPayment ID: ${response.razorpay_payment_id}\nOrder ID: ${response.razorpay_order_id}\nAmount: ${formatCurrency(payment.amount, payment.currency)}`);
                },
                prefill: {
                    name: "Student Name",
                    email: "student@example.com",
                    contact: "+919876543210"
                },
                notes: {
                    description: payment.description,
                    studentId: payment.studentId,
                    paymentId: paymentId
                },
                theme: RAZORPAY_CONFIG.theme,
                modal: {
                    ondismiss: function() {
                        setProcessingPayment(null);
                        console.log('Payment modal closed');
                    }
                }
            };

            // Open Razorpay checkout
            const razorpay = new window.Razorpay(options);
            razorpay.open();

        } catch (error) {
            console.error('Payment error:', error);
            alert(`❌ Payment Failed: ${error.message}\n\nPlease try again or contact support.`);
        } finally {
            setProcessingPayment(null);
        }
    };

    // Handle Download Receipt
    const handleDownloadReceipt = (paymentId) => {
        const payment = payments.find(p => p.id === paymentId);
        if (payment && payment.receiptUrl) {
            const receiptContent = `
                RECEIPT - GoEducated University
                ================================
                
                Receipt No: ${paymentId}
                Date: ${formatDate(payment.date)}
                Student ID: ${payment.studentId}
                
                Description: ${payment.description}
                Amount: ${formatCurrency(payment.amount, payment.currency)}
                Status: ${payment.status.toUpperCase()}
                
                ${payment.razorpayPaymentId ? `Razorpay Payment ID: ${payment.razorpayPaymentId}` : ''}
                ${payment.razorpayOrderId ? `Razorpay Order ID: ${payment.razorpayOrderId}` : ''}
                ${payment.razorpaySignature ? `Signature: ${payment.razorpaySignature}` : ''}
                
                Thank you for your payment!
                ================================
            `;
            
            const blob = new Blob([receiptContent], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `receipt_${paymentId}.txt`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            alert(`📄 Receipt downloaded for: ${payment.description}`);
        }
    };

    // Handle Retry Failed Payment
    const handleRetryPayment = (paymentId) => {
        const payment = payments.find(p => p.id === paymentId);
        if (payment) {
            setPayments(prevPayments => 
                prevPayments.map(p => 
                    p.id === paymentId 
                        ? { ...p, status: "pending" }
                        : p
                )
            );
            alert(`🔄 Payment status reset to PENDING for: ${payment.description}\n\nClick "Pay Now" to proceed with payment.`);
        }
    };

    const filtered = payments.filter((p) => {
        if (statusFilter === "all") return true;
        return String(p.status).toLowerCase() === statusFilter.toLowerCase();
    });

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div>
                    <h3 style={{ margin: 0 }}>Payments</h3>
                    <div style={{ fontSize: 13, color: "#666" }}>Recent transactions and receipts</div>
                </div>

                <div style={styles.controls}>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        style={{ padding: "8px 10px", borderRadius: 6, border: "1px solid #ccc" }}
                    >
                        <option value="all">All statuses</option>
                        <option value="paid">Paid</option>
                        <option value="pending">Pending</option>
                        <option value="failed">Failed</option>
                    </select>

                    <button
                        onClick={() => setRefreshFlag((s) => s + 1)}
                        style={{ ...styles.btn }}
                        title="Refresh"
                        aria-label="Refresh payments"
                    >
                        Refresh
                    </button>
                </div>
            </div>

            {loading && <div style={styles.empty}>Loading payments…</div>}
            {error && <div style={{ ...styles.empty, color: "#b00020" }}>Error: {error}</div>}

            {!loading && !error && filtered.length === 0 && (
                <div style={styles.empty}>No payments found.</div>
            )}

            {!loading && !error && filtered.length > 0 && (
                <table style={styles.table}>
                    <thead>
                        <tr>
                            <th style={styles.th}>Date</th>
                            <th style={styles.th}>Description</th>
                            <th style={{ ...styles.th, textAlign: "right" }}>Amount (₹)</th>
                            <th style={styles.th}>Status</th>
                            <th style={styles.th}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((p) => (
                            <tr key={p.id}>
                                <td style={styles.td}>{formatDate(p.date || p.createdAt || p.timestamp || "")}</td>
                                <td style={styles.td}>{p.description || p.item || "Payment"}</td>
                                <td style={{ ...styles.td, textAlign: "right", fontWeight: "600" }}>
                                    {formatCurrency(p.amount ?? 0, p.currency || "INR")}
                                </td>
                                <td style={styles.td}>
                                    <span
                                        style={{
                                            ...styles.statusBadge,
                                            background:
                                                String(p.status).toLowerCase() === "paid"
                                                    ? "#e6f4ea"
                                                    : String(p.status).toLowerCase() === "pending"
                                                    ? "#fff7e6"
                                                    : "#ffecec",
                                            color:
                                                String(p.status).toLowerCase() === "paid"
                                                    ? "#1b7a2f"
                                                    : String(p.status).toLowerCase() === "pending"
                                                    ? "#8a6b00"
                                                    : "#a40000",
                                        }}
                                    >
                                        {String(p.status).charAt(0).toUpperCase() + String(p.status).slice(1)}
                                    </span>
                                </td>
                                <td style={styles.td}>
                                    <div style={styles.actionCell}>
                                        {p.status === "paid" && (
                                            <button
                                                onClick={() => handleDownloadReceipt(p.id)}
                                                style={{ ...styles.btn, ...styles.successBtn }}
                                                title="Download Receipt"
                                            >
                                                📄 Download Receipt
                                            </button>
                                        )}

                                        {p.status === "pending" && (
                                            <button
                                                onClick={() => handlePayNow(p.id)}
                                                disabled={processingPayment === p.id}
                                                style={{ 
                                                    ...styles.btn, 
                                                    ...styles.primaryBtn,
                                                    opacity: processingPayment === p.id ? 0.6 : 1
                                                }}
                                                title="Pay with Razorpay"
                                            >
                                                {processingPayment === p.id ? (
                                                    "Processing..."
                                                ) : (
                                                    <>💳 Pay Now</>
                                                )}
                                            </button>
                                        )}

                                        {p.status === "failed" && (
                                            <button
                                                onClick={() => handleRetryPayment(p.id)}
                                                style={{ ...styles.btn, ...styles.primaryBtn }}
                                                title="Retry Payment"
                                            >
                                                🔄 Retry
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            {/* Razorpay Instructions */}
            <div style={{ 
                marginTop: "20px", 
                padding: "12px", 
                background: "#f8f9fa", 
                borderRadius: "6px", 
                fontSize: "12px",
                color: "#666",
                border: "1px solid #e9ecef"
            }}>
                <strong>💡 Razorpay Payment Gateway</strong>
                <br />
                • Amount sent directly to Razorpay
                <br />
                • No backend API required
                <br />
                • Real-time payment processing
                <br />
                • Currency: Indian Rupees (₹)
            </div>
        </div>
    );
};