// AccountsDashboard.jsx - Complete Accounts & Payment Management Dashboard
import React, { useState, useEffect } from 'react';
import {
  DollarSign, TrendingUp, TrendingDown, Users, FileText, Download,
  Calendar, Search, Filter, RefreshCw, Eye, CheckCircle, XCircle,
  Clock, CreditCard, BarChart3, PieChart, ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import './AccountsDashboard.css';

const AccountsDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [transactions, setTransactions] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    status: '',
    searchTerm: '',
    page: 1,
    limit: 50
  });

  // Get admin email from localStorage or authentication
  const adminEmail = localStorage.getItem('adminEmail') || 'accounts@goeducated.com';

  useEffect(() => {
    fetchTransactions();
    fetchStatistics();
  }, [filters]);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams({
        page: filters.page,
        limit: filters.limit,
        ...(filters.status && { status: filters.status }),
        ...(filters.startDate && { startDate: filters.startDate }),
        ...(filters.endDate && { endDate: filters.endDate }),
        ...(filters.searchTerm && { searchTerm: filters.searchTerm })
      });

      const response = await fetch(
        `https://api.goeducated.com/api/admin/payments/transactions?${queryParams}`,
        {
          headers: {
            'X-Admin-Email': adminEmail
          }
        }
      );

      const data = await response.json();
      if (data.success) {
        setTransactions(data.data);
      }
    } catch (error) {
      console.error('Error fetching transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStatistics = async () => {
    try {
      const queryParams = new URLSearchParams({
        ...(filters.startDate && { startDate: filters.startDate }),
        ...(filters.endDate && { endDate: filters.endDate })
      });

      const response = await fetch(
        `https://api.goeducated.com/api/admin/payments/statistics?${queryParams}`,
        {
          headers: {
            'X-Admin-Email': adminEmail
          }
        }
      );

      const data = await response.json();
      if (data.success) {
        setStatistics(data.data);
      }
    } catch (error) {
      console.error('Error fetching statistics:', error);
    }
  };

  const exportTransactions = async (format) => {
    try {
      const response = await fetch(
        'https://api.goeducated.com/api/admin/payments/export',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Admin-Email': adminEmail
          },
          body: JSON.stringify({
            format: format,
            startDate: filters.startDate,
            endDate: filters.endDate,
            status: filters.status
          })
        }
      );

      if (format === 'excel') {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `transactions_${Date.now()}.xlsx`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      }
    } catch (error) {
      console.error('Export error:', error);
      alert('Failed to export transactions');
    }
  };

  // Overview Tab Component
  const OverviewTab = () => (
    <div className="tab-content active">
      {/* Summary Cards */}
      <div className="overview-grid">
        <SummaryCard
          title="Total Revenue"
          value="₹12,45,890"
          change="+12.5%"
          trend="up"
          icon={DollarSign}
          color="bg-green"
        />
        <SummaryCard
          title="Successful Transactions"
          value="1,234"
          change="+8.2%"
          trend="up"
          icon={CheckCircle}
          color="bg-blue"
        />
        <SummaryCard
          title="Failed Transactions"
          value="45"
          change="-3.1%"
          trend="down"
          icon={XCircle}
          color="bg-red"
        />
        <SummaryCard
          title="Pending"
          value="23"
          change="+5%"
          trend="up"
          icon={Clock}
          color="bg-yellow"
        />
      </div>

      {/* Charts */}
      <div className="charts-grid">
        {/* Revenue Trend */}
        <div className="chart-container">
          <h3 className="chart-title">Revenue Trend (Last 30 Days)</h3>
          <div className="revenue-chart">
            {statistics?.dailyTrend?.slice(-30).map((day, idx) => (
              <div key={idx} className="revenue-bar" 
                   style={{ height: `${(day.totalAmount / 10000) * 100}%` }}
                   title={`${day._id}: ₹${day.totalAmount}`}
              />
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="chart-container">
          <h3 className="chart-title">Payment Methods Distribution</h3>
          <div className="payment-methods">
            {statistics?.paymentMethodWise?.map((method) => (
              <div key={method._id} className="method-item">
                <div className="method-header">
                  <span className="text-capitalize">{method._id || 'Unknown'}</span>
                  <span className="font-medium">₹{method.totalAmount.toFixed(2)}</span>
                </div>
                <div className="method-bar-container">
                  <div 
                    className="method-bar"
                    style={{ width: `${(method.count / 100) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Courses by Revenue */}
      <div className="dashboard-card">
        <h3 className="chart-title">Top Performing Courses</h3>
        <div className="overflow-auto">
          <table className="transactions-table">
            <thead>
              <tr>
                <th>Course</th>
                <th>Enrollments</th>
                <th>Revenue</th>
                <th>Growth</th>
              </tr>
            </thead>
            <tbody>
              {statistics?.topCourses?.map((course, idx) => (
                <tr key={idx} className="hover-bg-gray">
                  <td className="font-medium">{course.courseName}</td>
                  <td>{course.count}</td>
                  <td className="font-bold text-green">₹{course.totalRevenue.toFixed(2)}</td>
                  <td>
                    <span className="flex flex-center gap-small text-green">
                      <ArrowUpRight size={16} />
                      12%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // Transactions Tab Component
  const TransactionsTab = () => (
    <div className="tab-content active">
      {/* Filters */}
      <div className="filter-section">
        <div className="filter-grid">
          <div className="input-group">
            <Search className="input-icon" size={18} />
            <input
              type="text"
              placeholder="Search transactions..."
              className="input-field"
              value={filters.searchTerm}
              onChange={(e) => setFilters({ ...filters, searchTerm: e.target.value })}
            />
          </div>

          <input
            type="date"
            className="date-input"
            value={filters.startDate}
            onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
            placeholder="Start Date"
          />

          <input
            type="date"
            className="date-input"
            value={filters.endDate}
            onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
            placeholder="End Date"
          />

          <select
            className="select-input"
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          >
            <option value="">All Status</option>
            <option value="captured">Successful</option>
            <option value="failed">Failed</option>
            <option value="pending">Pending</option>
            <option value="refunded">Refunded</option>
          </select>

          <div className="flex gap-medium">
            <button
              onClick={fetchTransactions}
              className="dashboard-btn btn-primary"
            >
              <RefreshCw size={18} />
              Refresh
            </button>
          </div>
        </div>
      </div>

      {/* Export Buttons */}
      <div className="export-buttons">
        <button
          onClick={() => exportTransactions('excel')}
          className="dashboard-btn btn-success"
        >
          <Download size={18} />
          Export to Excel
        </button>
        <button
          onClick={() => exportTransactions('pdf')}
          className="dashboard-btn btn-danger"
        >
          <Download size={18} />
          Export to PDF
        </button>
      </div>

      {/* Transactions Table */}
      <div className="table-container">
        {loading ? (
          <div className="loading-container">
            <div className="spinner" />
            <p className="loading-text">Loading transactions...</p>
          </div>
        ) : (
          <div className="overflow-auto">
            <table className="transactions-table">
              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Date</th>
                  <th>Student</th>
                  <th>Course</th>
                  <th>Amount</th>
                  <th>GST</th>
                  <th>Method</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((txn) => (
                  <tr key={txn._id} className="hover-bg-gray">
                    <td className="text-xsmall">{txn.transactionId}</td>
                    <td className="text-small">{new Date(txn.createdAt).toLocaleDateString('en-IN')}</td>
                    <td>
                      <div>
                        <p className="font-medium text-small">{txn.studentName}</p>
                        <p className="text-xsmall text-gray">{txn.studentEmail}</p>
                      </div>
                    </td>
                    <td className="text-small max-width-small text-truncate">{txn.courseName}</td>
                    <td className="font-bold text-green">₹{txn.amount}</td>
                    <td className="text-small">₹{txn.gstAmount || 0}</td>
                    <td>
                      <span className="padding-x-small padding-y-small bg-gray-light text-gray-dark border-radius text-xsmall text-capitalize">
                        {txn.paymentMethod || 'N/A'}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge ${
                        txn.status === 'captured' ? 'status-captured' :
                        txn.status === 'failed' ? 'status-failed' :
                        txn.status === 'refunded' ? 'status-refunded' :
                        'status-pending'
                      }`}>
                        {txn.status}
                      </span>
                    </td>
                    <td>
                      <button
                        onClick={() => viewTransactionDetails(txn)}
                        className="text-blue hover:text-blue-dark"
                      >
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      <div className="pagination">
        <p className="pagination-info text-small text-gray">
          Showing {((filters.page - 1) * filters.limit) + 1} to {Math.min(filters.page * filters.limit, 1000)} of 1000
        </p>
        <div className="pagination-controls">
          <button
            onClick={() => setFilters({ ...filters, page: Math.max(1, filters.page - 1) })}
            disabled={filters.page === 1}
            className="dashboard-btn btn-secondary"
          >
            Previous
          </button>
          <button
            onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
            className="dashboard-btn btn-secondary"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );

  // Reports Tab Component
  const ReportsTab = () => (
    <div className="tab-content active">
      <div className="reports-grid">
        {/* Daily Report */}
        <ReportCard
          title="Daily Transaction Report"
          description="Download today's transactions"
          icon={Calendar}
          onDownload={() => generateReport('daily')}
        />

        {/* Weekly Report */}
        <ReportCard
          title="Weekly Transaction Report"
          description="Download this week's transactions"
          icon={Calendar}
          onDownload={() => generateReport('weekly')}
        />

        {/* Monthly Report */}
        <ReportCard
          title="Monthly Transaction Report"
          description="Download this month's transactions"
          icon={Calendar}
          onDownload={() => generateReport('monthly')}
        />

        {/* Custom Report */}
        <ReportCard
          title="Custom Date Range Report"
          description="Select custom date range"
          icon={FileText}
          onDownload={() => generateReport('custom')}
        />
      </div>

      {/* Financial Summary */}
      <div className="dashboard-card">
        <h3 className="chart-title">Financial Summary</h3>
        <div className="financial-summary">
          <div className="summary-item revenue">
            <p className="summary-label">Total Revenue (This Month)</p>
            <p className="summary-amount summary-revenue">₹4,56,780</p>
            <p className="summary-change text-green">+18% from last month</p>
          </div>
          <div className="summary-item gst">
            <p className="summary-label">Total GST Collected</p>
            <p className="summary-amount summary-gst">₹82,220</p>
            <p className="summary-change text-blue">18% of revenue</p>
          </div>
          <div className="summary-item net">
            <p className="summary-label">Net Amount</p>
            <p className="summary-amount summary-net">₹3,74,560</p>
            <p className="summary-change text-purple">After deductions</p>
          </div>
        </div>
      </div>
    </div>
  );

  const viewTransactionDetails = (transaction) => {
    // Implement transaction detail modal
    alert(`Transaction Details: ${transaction.transactionId}`);
  };

  const generateReport = (type) => {
    // Implement report generation
    alert(`Generating ${type} report...`);
  };

  return (
    <div className="accounts-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="header-content">
          <h1 className="header-title">Accounts & Payment Dashboard</h1>
          <p className="header-subtitle">Welcome, {adminEmail}</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="dashboard-nav">
        <div className="nav-container">
          <div className="nav-tabs">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'transactions', label: 'All Transactions', icon: FileText },
              { id: 'reports', label: 'Reports', icon: Download }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
              >
                <tab.icon size={20} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="dashboard-content">
        {activeTab === 'overview' && <OverviewTab />}
        {activeTab === 'transactions' && <TransactionsTab />}
        {activeTab === 'reports' && <ReportsTab />}
      </div>
    </div>
  );
};

// Helper Components
const SummaryCard = ({ title, value, change, trend, icon: Icon, color }) => (
  <div className="summary-card">
    <div className="summary-card-header">
      <div className={`summary-icon-container ${color}`}>
        <Icon size={24} />
      </div>
      <span className={`summary-trend ${trend === 'up' ? 'trend-up' : 'trend-down'}`}>
        {trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
        {change}
      </span>
    </div>
    <p className="summary-title">{title}</p>
    <p className="summary-value">{value}</p>
  </div>
);

const ReportCard = ({ title, description, icon: Icon, onDownload }) => (
  <div className="report-card">
    <div className="report-card-content">
      <div className="report-icon-container">
        <Icon className="report-icon" size={24} />
      </div>
      <div className="report-details">
        <h3 className="report-title">{title}</h3>
        <p className="report-description">{description}</p>
        <button
          onClick={onDownload}
          className="dashboard-btn btn-primary text-small"
        >
          <Download size={16} />
          Download Report
        </button>
      </div>
    </div>
  </div>
);

export default AccountsDashboard;