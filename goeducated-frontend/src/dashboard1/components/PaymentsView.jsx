import React, { useState, useEffect } from 'react';
import { CreditCard, Download, Receipt, Clock, CheckCircle, XCircle } from 'lucide-react';

const baseURL = import.meta.env.VITE_B_END;

const PaymentsView = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');

  const getToken = () => localStorage.getItem('usertoken');

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    const token = getToken();
    if (!token) return;

    try {
      const response = await fetch(`${baseURL}/student/payments`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      const data = await response.json();
      if (data.success) setPayments(data.data);
    } catch (error) {
      console.error('Error fetching payments:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle size={16} className="success" />;
      case 'failed': return <XCircle size={16} className="error" />;
      case 'pending': return <Clock size={16} className="warning" />;
      default: return <Clock size={16} />;
    }
  };

  const filteredPayments = payments.filter(payment => 
    activeFilter === 'All' || payment.status === activeFilter.toLowerCase()
  );

  const totalSpent = payments
    .filter(p => p.status === 'completed')
    .reduce((sum, payment) => sum + parseFloat(payment.amount), 0);

  if (loading) {
    return (
      <div className="sd-loading">
        <div className="sd-spinner" />
        <p>Loading payment history...</p>
      </div>
    );
  }

  return (
    <div className="sd-section">
      <div className="sd-header-row">
        <h2>Payment History</h2>
        <button className="sd-btn sd-btn-primary">
          <Download size={16} />
          Export Statement
        </button>
      </div>

      <div className="sd-grid">
        <div className="sd-card">
          <div className="sd-row">
            <div><h3>Total Spent</h3></div>
            <div><CreditCard size={20} /></div>
          </div>
          <div className="sd-gpa">₹{totalSpent.toLocaleString()}</div>
        </div>

        <div className="sd-card">
          <div className="sd-row">
            <div><h3>Completed Payments</h3></div>
            <div><CheckCircle size={20} /></div>
          </div>
          <div className="sd-gpa">{payments.filter(p => p.status === 'completed').length}</div>
        </div>

        <div className="sd-card">
          <div className="sd-row">
            <div><h3>Pending Payments</h3></div>
            <div><Clock size={20} /></div>
          </div>
          <div className="sd-gpa">{payments.filter(p => p.status === 'pending').length}</div>
        </div>
      </div>

      <div className="sd-tabs">
        {['All', 'Completed', 'Pending', 'Failed'].map(filter => (
          <button
            key={filter}
            className={`sd-tab ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="sd-card">
        <div className="sd-payments-table">
          <div className="sd-table-header">
            <div>Transaction ID</div>
            <div>Course</div>
            <div>Amount</div>
            <div>Date</div>
            <div>Status</div>
            <div>Action</div>
          </div>
          <div className="sd-table-body">
            {filteredPayments.map(payment => (
              <div key={payment._id} className="sd-table-row">
                <div className="sd-transaction-id">
                  #{payment.transactionId}
                </div>
                <div className="sd-payment-course">
                  <div className="sd-payment-course-name">{payment.courseName}</div>
                  <div className="muted">{payment.courseCode}</div>
                </div>
                <div className="sd-payment-amount">₹{payment.amount}</div>
                <div>{new Date(payment.date).toLocaleDateString()}</div>
                <div>
                  <span className={`sd-payment-status ${payment.status}`}>
                    {getStatusIcon(payment.status)}
                    {payment.status}
                  </span>
                </div>
                <div>
                  <button className="sd-link">
                    <Receipt size={14} />
                    Receipt
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {filteredPayments.length === 0 && (
        <div className="sd-empty-state">
          <CreditCard size={48} />
          <p>No payments found</p>
        </div>
      )}
    </div>
  );
};

export default PaymentsView;