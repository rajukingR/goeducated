// PaymentGateway.jsx - Single API for Both Success/Failure with Status
import React, { useState, useEffect } from 'react';
import { CreditCard, Check, AlertCircle, Download, ShoppingCart, Lock, IndianRupee, X, RefreshCw } from 'lucide-react';
import './PaymentGateway.css';

// Razorpay Configuration
const RAZORPAY_CONFIG = {
  key: 'rzp_live_RcpK13iSWyg3h5',
  name: 'GoEducated.com',
  description: 'Course Payment',
  theme: {
    color: '#2563eb'
  }
};

const PaymentGateway = ({ courseId, courseName, coursePrice = 5000, studentId, onSuccess, onFailure }) => {
  const [loading, setLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);

  // Load Razorpay script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => setRazorpayLoaded(true);
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  // Send payment data to API (same API for both success and failure)
  const sendPaymentDataToAPI = async (paymentData) => {
    try {
      const response = await fetch('https://api.goeducated.com/api/payments/update-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('studentToken')}`
        },
        body: JSON.stringify(paymentData)
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  };

  // Handle Direct Razorpay Payment (No Order Creation)
  const handleDirectPayment = async () => {
    if (!razorpayLoaded) {
      alert('Payment gateway is loading. Please try again.');
      return;
    }

    setLoading(true);
    setPaymentStatus(null);

    try {
      // Direct payment options - no order creation needed
      const options = {
        key: RAZORPAY_CONFIG.key,
        amount: Math.round(coursePrice * 100), // Convert to paise
        currency: 'INR',
        name: RAZORPAY_CONFIG.name,
        description: `Payment for ${courseName}`,
        image: '/logo.png',
        
        // Handler for successful payment
        handler: async function (response) {
          console.log('Payment successful:', response);
          await handlePaymentResult('success', response);
        },
        
        // Prefill customer details
        prefill: {
          name: 'Student Name',
          email: 'student@goeducated.com',
          contact: '+919160226040'
        },
        
        // Additional notes
        notes: {
          courseId: courseId,
          courseName: courseName,
          studentId: studentId,
          type: 'course_payment'
        },
        
        // Theme
        theme: RAZORPAY_CONFIG.theme,
        
        // Modal callbacks
        modal: {
          ondismiss: function() {
            handlePaymentResult('cancelled', { reason: 'User cancelled payment' });
          }
        }
      };

      // Add error handling for payment failure
      const razorpay = new window.Razorpay(options);
      
      // Listen for payment failure events
      razorpay.on('payment.failed', function (response) {
        console.error('Payment failed:', response.error);
        handlePaymentResult('failed', response);
      });

      razorpay.open();

    } catch (error) {
      console.error('Payment initialization error:', error);
      handlePaymentResult('error', { 
        error: error.message,
        type: 'initialization_error'
      });
    }
  };

  // Handle payment result (both success and failure)
  const handlePaymentResult = async (status, response) => {
    setLoading(false);

    // Prepare payment data for API
    const paymentData = {
      courseId: courseId,
      courseName: courseName,
      studentId: studentId,
      amount: coursePrice,
      currency: 'INR',
      status: status, // 'success', 'failed', 'cancelled', 'error'
      paymentGateway: 'razorpay',
      timestamp: new Date().toISOString()
    };

    // Add response data based on status
    if (status === 'success') {
      paymentData.razorpayPaymentId = response.razorpay_payment_id;
      paymentData.razorpayOrderId = response.razorpay_order_id;
      paymentData.razorpaySignature = response.razorpay_signature;
    } else if (status === 'failed') {
      paymentData.errorCode = response.error?.code;
      paymentData.errorDescription = response.error?.description;
      paymentData.errorSource = response.error?.source;
      paymentData.errorStep = response.error?.step;
      paymentData.errorReason = response.error?.reason;
    } else if (status === 'cancelled') {
      paymentData.reason = response.reason;
    } else if (status === 'error') {
      paymentData.error = response.error;
      paymentData.errorType = response.type;
    }

    try {
      // Send data to API (same API for all statuses)
      const apiResponse = await sendPaymentDataToAPI(paymentData);
      
      if (apiResponse.success) {
        // Handle UI based on status
        if (status === 'success') {
          setPaymentStatus({ 
            type: 'success', 
            message: 'Payment successful! Course has been added to your dashboard.',
            transactionId: apiResponse.transactionId,
            paymentId: response.razorpay_payment_id,
            orderId: response.razorpay_order_id
          });
          
          // Call success callback
          if (onSuccess) {
            onSuccess({
              ...apiResponse,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpayOrderId: response.razorpay_order_id,
              amount: coursePrice,
              courseId: courseId,
              studentId: studentId
            });
          }
        } else {
          // Handle failure cases
          const errorMessage = getErrorMessage(status, response);
          setPaymentStatus({ 
            type: 'error', 
            message: errorMessage,
            errorType: status,
            errorDetails: response
          });
          
          // Call failure callback
          if (onFailure) {
            onFailure({
              status: status,
              message: errorMessage,
              errorDetails: response,
              courseId: courseId,
              studentId: studentId,
              apiResponse: apiResponse
            });
          }
        }
      } else {
        // API returned error
        const errorMessage = apiResponse.message || 'Payment processing failed.';
        setPaymentStatus({ 
          type: 'error', 
          message: errorMessage,
          errorType: 'api_error',
          errorDetails: apiResponse
        });
        
        if (onFailure) {
          onFailure({
            status: 'api_error',
            message: errorMessage,
            errorDetails: apiResponse,
            courseId: courseId,
            studentId: studentId
          });
        }
      }
    } catch (error) {
      console.error('API call failed:', error);
      const errorMessage = getErrorMessage(status, response);
      setPaymentStatus({ 
        type: 'error', 
        message: errorMessage,
        errorType: 'network_error',
        errorDetails: error
      });
      
      if (onFailure) {
        onFailure({
          status: 'network_error',
          message: errorMessage,
          errorDetails: error,
          courseId: courseId,
          studentId: studentId
        });
      }
    }
  };

  // Get detailed error message
  const getErrorMessage = (status, response) => {
    switch (status) {
      case 'cancelled':
        return 'Payment was cancelled. You can try again anytime.';
      case 'failed':
        return response.error?.description || 'Payment failed. Please check your payment details and try again.';
      case 'error':
        return response.error || 'Payment processing error occurred.';
      default:
        return 'An unexpected error occurred.';
    }
  };

  // Ripple effect for buttons
  const createRipple = (event) => {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add('ripple');

    const ripple = button.getElementsByClassName('ripple')[0];
    if (ripple) {
      ripple.remove();
    }

    button.appendChild(circle);
  };

  return (
    <div className="payment-gateway">
      <div className="payment-container">
        {/* Course Details Card */}
        <div className="course-details-card">
          <div className="course-details-header">
            <div>
              <h3 className="course-details-title">{courseName}</h3>
              <p className="course-details-subtitle">One-time payment</p>
            </div>
            <div>
              <p className="course-price">₹{coursePrice}</p>
            </div>
          </div>

          <div className="course-features">
            <div className="feature-item">
              <Check className="feature-icon" size={16} />
              <span>Lifetime access to course materials</span>
            </div>
            <div className="feature-item">
              <Check className="feature-icon" size={16} />
              <span>Certificate of completion</span>
            </div>
            <div className="feature-item">
              <Check className="feature-icon" size={16} />
              <span>24/7 student support</span>
            </div>
          </div>
        </div>

        {/* Payment Button - Show when no status or when failed */}
        {(!paymentStatus || paymentStatus.type === 'error') && (
          <button
            onClick={(e) => {
              createRipple(e);
              handleDirectPayment();
            }}
            disabled={loading || !razorpayLoaded}
            className="payment-button"
          >
            {loading ? (
              <>
                <div className="payment-spinner" />
                Processing...
              </>
            ) : (
              <>
                <Lock size={20} />
                Pay ₹{coursePrice} Securely
              </>
            )}
          </button>
        )}

        {/* Success Message */}
        {paymentStatus && paymentStatus.type === 'success' && (
          <div className="status-message status-success">
            <Check className="status-icon" size={24} />
            <div className="status-content">
              <p className="status-title">
                {paymentStatus.message}
              </p>
              {paymentStatus.transactionId && (
                <p className="status-details">
                  <strong>Transaction ID:</strong> {paymentStatus.transactionId}
                </p>
              )}
              {paymentStatus.paymentId && (
                <p className="status-details">
                  <strong>Payment ID:</strong> {paymentStatus.paymentId}
                </p>
              )}
              {paymentStatus.orderId && (
                <p className="status-details">
                  <strong>Order ID:</strong> {paymentStatus.orderId}
                </p>
              )}
              <p className="status-details success-note">
                You will be redirected to your course dashboard shortly...
              </p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {paymentStatus && paymentStatus.type === 'error' && (
          <div className="status-message status-error">
            <X className="status-icon" size={24} />
            <div className="status-content">
              <p className="status-title">
                Payment {paymentStatus.errorType === 'cancelled' ? 'Cancelled' : 'Failed'}
              </p>
              <p className="status-details">
                {paymentStatus.message}
              </p>
              {paymentStatus.errorDetails?.error?.code && (
                <p className="status-details error-code">
                  <strong>Error Code:</strong> {paymentStatus.errorDetails.error.code}
                </p>
              )}
              {paymentStatus.errorDetails?.error?.reason && (
                <p className="status-details">
                  <strong>Reason:</strong> {paymentStatus.errorDetails.error.reason}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Security Badge */}
        <div className="security-section">
          <div className="security-badge">
            <Lock className="security-icon" size={16} />
            <span>Secured by Razorpay • 256-bit SSL Encryption</span>
          </div>
          <div className="payment-methods">
            <img src="/payment-icons/visa.png" alt="Visa" className="payment-method-icon" />
            <img src="/payment-icons/mastercard.png" alt="Mastercard" className="payment-method-icon" />
            <img src="/payment-icons/rupay.png" alt="RuPay" className="payment-method-icon" />
            <img src="/payment-icons/upi.png" alt="UPI" className="payment-method-icon" />
          </div>
        </div>

        {/* Retry Button - Show only when payment failed */}
        {paymentStatus && paymentStatus.type === 'error' && (
          <button
            onClick={(e) => {
              createRipple(e);
              setPaymentStatus(null);
              handleDirectPayment();
            }}
            className="retry-button"
          >
            <RefreshCw size={16} />
            Try Again
          </button>
        )}

        {/* Contact Support Link for Errors */}
        {paymentStatus && paymentStatus.type === 'error' && (
          <div className="support-section">
            <p className="support-text">
              Need help? <a href="mailto:support@goeducated.com" className="support-link">Contact Support</a>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

// Pay Now Button Component for Payment Lists (Single API)
export const PayNowButton = ({ payment, onPaymentSuccess, onPaymentFailure, processingPayment }) => {
  const [loading, setLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => setRazorpayLoaded(true);
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  // Send payment data to API
  const sendPaymentDataToAPI = async (paymentData) => {
    try {
      const response = await fetch('https://api.goeducated.com/api/payments/update-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('studentToken')}`
        },
        body: JSON.stringify(paymentData)
      });

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  };

  const handleDirectPayment = async () => {
    if (!razorpayLoaded) {
      alert('Payment gateway is loading. Please try again.');
      return;
    }

    setLoading(true);
    setPaymentStatus(null);

    try {
      const options = {
        key: RAZORPAY_CONFIG.key,
        amount: Math.round(payment.amount * 100),
        currency: payment.currency || "INR",
        name: RAZORPAY_CONFIG.name,
        description: payment.description,
        image: '/logo.png',
        handler: async function (response) {
          console.log('Payment successful:', response);
          await handlePaymentResult('success', response);
        },
        prefill: {
          name: "Student Name",
          email: "student@example.com",
          contact: "+919876543210"
        },
        notes: {
          description: payment.description,
          studentId: payment.studentId,
          paymentId: payment.id,
          type: 'direct_payment'
        },
        theme: {
          color: '#10b981'
        },
        modal: {
          ondismiss: function() {
            handlePaymentResult('cancelled', { reason: 'User cancelled payment' });
          }
        }
      };

      const razorpay = new window.Razorpay(options);
      
      razorpay.on('payment.failed', function (response) {
        console.error('Payment failed:', response.error);
        handlePaymentResult('failed', response);
      });

      razorpay.open();

    } catch (error) {
      console.error('Payment error:', error);
      handlePaymentResult('error', { 
        error: error.message,
        type: 'initialization_error'
      });
    }
  };

  const handlePaymentResult = async (status, response) => {
    setLoading(false);

    // Prepare payment data for API
    const paymentData = {
      paymentId: payment.id,
      description: payment.description,
      studentId: payment.studentId,
      amount: payment.amount,
      currency: payment.currency || 'INR',
      status: status, // 'success', 'failed', 'cancelled', 'error'
      paymentGateway: 'razorpay',
      timestamp: new Date().toISOString()
    };

    // Add response data based on status
    if (status === 'success') {
      paymentData.razorpayPaymentId = response.razorpay_payment_id;
      paymentData.razorpayOrderId = response.razorpay_order_id;
      paymentData.razorpaySignature = response.razorpay_signature;
    } else if (status === 'failed') {
      paymentData.errorCode = response.error?.code;
      paymentData.errorDescription = response.error?.description;
      paymentData.errorReason = response.error?.reason;
    }

    try {
      // Send data to API
      const apiResponse = await sendPaymentDataToAPI(paymentData);
      
      if (apiResponse.success) {
        if (status === 'success') {
          setPaymentStatus({
            type: 'success',
            message: `Payment of ₹${payment.amount} completed successfully!`,
            paymentId: response.razorpay_payment_id
          });
          
          if (onPaymentSuccess) {
            onPaymentSuccess(payment.id, response, 'success', apiResponse);
          }
        } else {
          const errorMessage = getPayNowErrorMessage(status, response);
          setPaymentStatus({ 
            type: 'error', 
            message: errorMessage,
            errorType: status
          });
          
          if (onPaymentFailure) {
            onPaymentFailure(payment.id, {
              status: status,
              message: errorMessage,
              errorDetails: response,
              apiResponse: apiResponse
            });
          }
        }
      }
    } catch (error) {
      console.error('API call failed:', error);
      const errorMessage = getPayNowErrorMessage(status, response);
      setPaymentStatus({ 
        type: 'error', 
        message: errorMessage,
        errorType: 'network_error'
      });
      
      if (onPaymentFailure) {
        onPaymentFailure(payment.id, {
          status: 'network_error',
          message: errorMessage,
          errorDetails: error
        });
      }
    }
  };

  const getPayNowErrorMessage = (status, response) => {
    switch (status) {
      case 'cancelled':
        return 'Payment cancelled';
      case 'failed':
        return response.error?.description || 'Payment failed';
      default:
        return 'Payment error occurred';
    }
  };

  const createRipple = (event) => {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add('ripple');

    const ripple = button.getElementsByClassName('ripple')[0];
    if (ripple) {
      ripple.remove();
    }

    button.appendChild(circle);
  };

  return (
    <div className="pay-now-button-container">
      <button
        onClick={(e) => {
          createRipple(e);
          handleDirectPayment();
        }}
        disabled={loading || processingPayment === payment.id}
        className="pay-now-button"
      >
        {loading || processingPayment === payment.id ? (
          <>
            <div className="button-spinner" />
            Processing...
          </>
        ) : (
          <>
            <IndianRupee size={16} />
            Pay Now
          </>
        )}
      </button>
      
      {/* Status indicator for PayNowButton */}
      {paymentStatus && (
        <div className={`paynow-status ${paymentStatus.type === 'success' ? 'paynow-success' : 'paynow-error'}`}>
          {paymentStatus.type === 'success' ? '✓ Paid' : '✗ Failed'}
        </div>
      )}
    </div>
  );
};

// Course Purchase Component
export const CoursePurchase = ({ course, student }) => {
  const [showPayment, setShowPayment] = useState(false);
  const [purchased, setPurchased] = useState(false);
  const [paymentError, setPaymentError] = useState(null);

  const handlePurchaseSuccess = (data) => {
    setPurchased(true);
    setPaymentError(null);
    setTimeout(() => {
      window.location.href = '/dashboard/courses';
    }, 3000);
  };

  const handlePurchaseFailure = (error) => {
    setPaymentError(error);
    console.error('Purchase failed:', error);
  };

  const createRipple = (event) => {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add('ripple');

    const ripple = button.getElementsByClassName('ripple')[0];
    if (ripple) {
      ripple.remove();
    }

    button.appendChild(circle);
  };

  if (purchased) {
    return (
      <div className="success-screen">
        <Check className="success-icon" />
        <h2 className="success-title">Purchase Successful!</h2>
        <p className="success-message">
          {course.title} has been added to your courses.
        </p>
        <p className="success-note">Redirecting to your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="payment-gateway">
      <div className="payment-container">
        {!showPayment ? (
          <div className="course-details-card">
            <div className="course-details-header">
              <div>
                <h3 className="course-details-title">{course.title}</h3>
                <p className="course-details-subtitle">{course.description}</p>
              </div>
              <div>
                <p className="course-price">₹{course.price}</p>
              </div>
            </div>

            <div className="course-features">
              <div className="feature-item">
                <Check className="feature-icon" size={16} />
                <span>Instructor: {course.instructor}</span>
              </div>
              <div className="feature-item">
                <Check className="feature-icon" size={16} />
                <span>Duration: {course.duration}</span>
              </div>
              <div className="feature-item">
                <Check className="feature-icon" size={16} />
                <span>Level: {course.level}</span>
              </div>
            </div>

            {paymentError && (
              <div className="status-message status-error">
                <AlertCircle className="status-icon" size={20} />
                <div className="status-content">
                  <p className="status-title">Previous Payment Failed</p>
                  <p className="status-details">{paymentError.message}</p>
                </div>
              </div>
            )}

            <button
              onClick={(e) => {
                createRipple(e);
                setShowPayment(true);
              }}
              className="payment-button"
            >
              <ShoppingCart size={20} />
              Proceed to Payment
            </button>
          </div>
        ) : (
          <div>
            <button
              onClick={() => setShowPayment(false)}
              className="retry-button"
              style={{ marginBottom: '1rem', background: '#6b7280' }}
            >
              ← Back to Course Details
            </button>
            <PaymentGateway
              courseId={course._id}
              courseName={course.title}
              coursePrice={course.price}
              studentId={student._id}
              onSuccess={handlePurchaseSuccess}
              onFailure={handlePurchaseFailure}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentGateway;