import React, { useEffect, useState } from "react";
import axios from "axios";
import { DynamicTable } from "../dynamic-table/DynamicTable";
import { useSelector } from "react-redux";

const baseURL = import.meta.env.VITE_B_END;

// Razorpay configuration for INR
const RAZORPAY_CONFIG = {
  key: "rzp_live_RcpK13iSWyg3h5",
  currency: "INR",
  name: "GoEducated University",
  description: "Education Fee Payment",
  theme: {
    color: "#0366d6"
  }
};

const StudentEnrollmentTable = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingPayment, setProcessingPayment] = useState(null);
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);
  const { user } = useSelector((state) => state.register);

  // ✅ Check if logged-in user is Admin
  const isAdmin = user?.roleName === "Admin";

  // ✅ Load Razorpay script dynamically
  const loadRazorpayScript = () => {
    return new Promise((resolve, reject) => {
      if (window.Razorpay) {
        setRazorpayLoaded(true);
        resolve(true);
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';

      script.onload = () => {
        console.log('🟢 Razorpay script loaded successfully');
        setRazorpayLoaded(true);
        resolve(true);
      };

      script.onerror = () => {
        console.error('🔴 Failed to load Razorpay script');
        reject(new Error('Failed to load Razorpay'));
      };

      document.body.appendChild(script);
    });
  };

  // ✅ Preload Razorpay script on component mount
  useEffect(() => {
    const preloadRazorpay = async () => {
      try {
        await loadRazorpayScript();
        console.log('Razorpay preloaded successfully');
      } catch (error) {
        console.warn('Razorpay preloading failed:', error);
      }
    };

    preloadRazorpay();
  }, []);

  // ✅ Format currency
  const formatCurrency = (amount, currency = "INR") => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  };

  // ✅ POST API call to update payment status in backend - FOR BOTH SUCCESS AND FAILURE
  const updatePaymentStatus = async (enrollmentId, paymentData) => {
    try {
      const token = localStorage.getItem("usertoken");
      const response = await axios.post(
        `${baseURL}/student-enrollment/${enrollmentId}/payment`,
        paymentData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
        }
      );
      console.log('🟢 Payment status updated in backend:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error updating payment status:', error);
      throw error;
    }
  };

  // ✅ Handle Pay Now with Razorpay - WITH FAILURE HANDLING
  const handlePayment = async (enrollmentData) => {
    console.log('🟡 Payment initiated for:', enrollmentData);
    
    if (!enrollmentData) {
      alert('No enrollment data found');
      return;
    }

    const enrollmentId = enrollmentData._id;
    const feeAmount = parseFloat(enrollmentData.feeAmount);

    if (!feeAmount || feeAmount <= 0) {
      alert('Invalid fee amount');
      return;
    }

    setProcessingPayment(enrollmentId);

    try {
      // Ensure Razorpay is loaded
      if (!window.Razorpay) {
        console.log('🟡 Loading Razorpay script...');
        await loadRazorpayScript();
        await new Promise(resolve => setTimeout(resolve, 1000));
      }

      if (typeof window.Razorpay !== 'function') {
        throw new Error('Razorpay checkout is not available. Please refresh the page and try again.');
      }

      // Convert amount to paise
      const amountInPaise = Math.round(feeAmount * 100);
      console.log('🟡 Payment amount:', feeAmount, '->', amountInPaise, 'paise');

      // Razorpay options
      const options = {
        key: RAZORPAY_CONFIG.key,
        amount: amountInPaise,
        currency: RAZORPAY_CONFIG.currency,
        name: RAZORPAY_CONFIG.name,
        description: `${enrollmentData.interestedCourse} - Course Fee`,
        
        // ✅ Payment success handler
        handler: async function (response) {
          console.log('🟢 Payment successful:', response);
          
          try {
            const paymentData = {
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              amount: feeAmount,
              status: "Paid",
              paymentStatus: "paid",
              course: enrollmentData.interestedCourse,
              paymentDate: new Date().toISOString(),
              message: "Payment completed successfully"
            };

            // ✅ POST API call for SUCCESS
            await updatePaymentStatus(enrollmentId, paymentData);
            alert(`✅ Payment Successful!\nPayment ID: ${response.razorpay_payment_id}\nAmount: ₹${feeAmount}`);
            
            // Refresh the enrollments list
            fetchEnrollments();
            
          } catch (error) {
            console.error('Error updating payment:', error);
            alert('✅ Payment successful but failed to update record. Please contact support.');
          }
          
          setProcessingPayment(null);
        },
        
        // ✅ Pre-fill user data
        prefill: {
          name: enrollmentData.fullName || "Student",
          email: enrollmentData.email || "student@example.com",
          contact: enrollmentData.phone || "+919876543210"
        },
        
        theme: RAZORPAY_CONFIG.theme,
        
        modal: {
          ondismiss: async function () {
            console.log("🟡 Payment modal closed by user");
            
            try {
              const paymentData = {
                razorpay_payment_id: null,
                razorpay_order_id: null,
                razorpay_signature: null,
                amount: feeAmount,
                status: "Cancelled",
                paymentStatus: "cancelled",
                course: enrollmentData.interestedCourse,
                paymentDate: new Date().toISOString(),
                message: "User closed payment modal without completing payment"
              };

              // ✅ POST API call for CANCELLED
              await updatePaymentStatus(enrollmentId, paymentData);
              console.log('🟡 Payment cancellation recorded in backend');
              alert('⚠️ Payment was cancelled. Record saved to backend.');
              
            } catch (error) {
              console.error('Error recording cancelled payment:', error);
              alert('⚠️ Payment cancelled but failed to save record.');
            }
            
            setProcessingPayment(null);
          }
        }
      };

      console.log('🟡 Opening Razorpay checkout...');
      
      // Create and open Razorpay
      const razorpay = new window.Razorpay(options);
      
      // ✅ Handle payment failures - WITH POST API CALL
      razorpay.on('payment.failed', async function (response) {
        console.error('🔴 Payment failed:', response.error);
        
        try {
          const paymentData = {
            razorpay_payment_id: response.error.metadata?.payment_id || null,
            razorpay_order_id: response.error.metadata?.order_id || null,
            razorpay_signature: null,
            amount: feeAmount,
            status: "Failed",
            paymentStatus: "failed",
            course: enrollmentData.interestedCourse,
            paymentDate: new Date().toISOString(),
            message: response.error.description || "Payment failed due to technical issues",
            error_reason: response.error.reason,
            error_code: response.error.code,
            error_description: response.error.description
          };

          // ✅ POST API call for FAILURE
          await updatePaymentStatus(enrollmentId, paymentData);
          alert(`❌ Payment Failed!\nReason: ${response.error.description}\nRecord saved to backend.`);
          
        } catch (error) {
          console.error('Error recording failed payment:', error);
          alert(`❌ Payment Failed!\nReason: ${response.error.description}\nBut failed to save record.`);
        }
        
        setProcessingPayment(null);
      });

      // Open the payment modal
      razorpay.open();
      console.log('🟢 Razorpay modal opened successfully');
      
    } catch (error) {
      console.error('🔴 Payment initialization error:', error);
      
      try {
        const paymentData = {
          razorpay_payment_id: null,
          razorpay_order_id: null,
          razorpay_signature: null,
          amount: feeAmount,
          status: "Error",
          paymentStatus: "error",
          course: enrollmentData.interestedCourse,
          paymentDate: new Date().toISOString(),
          message: `Payment initialization failed: ${error.message}`
        };

        // ✅ POST API call for INITIALIZATION ERROR
        await updatePaymentStatus(enrollmentId, paymentData);
        alert(`❌ Payment Error: ${error.message}\nRecord saved to backend.`);
        
      } catch (apiError) {
        console.error('Error recording initialization error:', apiError);
        alert(`❌ Payment Error: ${error.message}`);
      }
      
      setProcessingPayment(null);
    }
  };

  // ✅ Handle Status Update (Admin only)
  const handleStatusUpdate = async (id, newStatus) => {
    try {
      const token = localStorage.getItem("usertoken");
      await axios.put(
        `${baseURL}/student-enrollment/${id}`,
        { status: newStatus },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      fetchEnrollments();
      alert(`Status updated to ${newStatus}`);
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Failed to update status.");
    }
  };

  // ✅ Base Columns
  const columns = [
    { header: "Application ID", accessor: "applicationId" },
    { header: "Full Name", accessor: "fullName" },
    { header: "Email", accessor: "email" },
    { header: "Phone", accessor: "phone" },
    { header: "Interested Course", accessor: "interestedCourse" },
    { header: "Course Duration", accessor: "courseDuration" },
    { header: "Preferred Batch", accessor: "preferredBatch" },
    { header: "Learning Mode", accessor: "learningMode" },
    {
      header: "Fee Amount",
      accessor: "feeAmount",
      cell: (value, row) => formatCurrency(value, "INR")
    },
    {
      header: "Enrollment Status",
      accessor: "status",
      cell: (value, row) => {
        const statusColor =
          value === "Pending" ? "orange" :
            value === "Approved" ? "green" :
              value === "Rejected" ? "red" :
                value === "Paid" ? "blue" : "black";

        return (
          <span style={{ color: statusColor, fontWeight: "bold" }}>
            {value}
          </span>
        );
      }
    },
  ];

  // ✅ Add Action Column
  columns.push({ 
    header: "Action", 
    accessor: "action",
    cell: (value, row) => value
  });

  // ✅ Fetch Enrollment Data
  const fetchEnrollments = async () => {
    try {
      const token = localStorage.getItem("usertoken");
      const response = await axios.get(`${baseURL}/student-enrollment`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const formattedData = response.data.map((item) => {
        const rowData = { 
          ...item,
          fullName: item.fullName || 'N/A',
          email: item.email || 'N/A', 
          phone: item.phone || 'N/A',
          feeAmount: item.feeAmount || 0,
          status: item.status || 'Pending'
        };

        // ✅ Admin View — Approve/Reject Buttons
        if (isAdmin) {
          rowData.action = (
            <div style={{ display: "flex", gap: "8px" }}>
              <button
                onClick={() => handleStatusUpdate(item._id, "Approved")}
                style={{
                  backgroundColor: "green",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  padding: "5px 10px",
                  cursor: "pointer",
                }}
                disabled={item.status === "Approved" || item.status === "Paid"}
              >
                Approve
              </button>
              <button
                onClick={() => handleStatusUpdate(item._id, "Rejected")}
                style={{
                  backgroundColor: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  padding: "5px 10px",
                  cursor: "pointer",
                }}
                disabled={item.status === "Rejected" || item.status === "Paid"}
              >
                Reject
              </button>
            </div>
          );
        } else {
          // ✅ Non-Admin View — Show "Pay Now" button if Approved and not already Paid
          const canPay = item.status === "Approved" && item.paymentStatus !== "paid";
          
          rowData.action = canPay ? (
            <button
              onClick={() => {
                console.log('🟡 Pay Now clicked for:', item._id, item.applicationId);
                handlePayment(item);
              }}
              disabled={processingPayment === item._id}
              style={{
                backgroundColor: processingPayment === item._id ? "#6c757d" : "#007bff",
                color: "white",
                border: "none",
                borderRadius: "5px",
                padding: "5px 10px",
                cursor: processingPayment === item._id ? "not-allowed" : "pointer",
              }}
            >
              {processingPayment === item._id ? "Processing..." : "Pay Now"}
            </button>
          ) : item.status === "Paid" || item.paymentStatus === "paid" ? (
            <span style={{ color: "blue", fontWeight: "bold" }}>Paid ✅</span>
          ) : (
            <span style={{ color: "#777" }}>—</span>
          );
        }

        return rowData;
      });

      setEnrollments(formattedData);
    } catch (error) {
      console.error("Error fetching student enrollments:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, [isAdmin]);

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "10px" }}>Enrollments</h2>
      
    

      {loading ? (
        <p>Loading student Enrollments...</p>
      ) : (
        <DynamicTable columns={columns} data={enrollments} />
      )}
    </div>
  );
};

export default StudentEnrollmentTable;