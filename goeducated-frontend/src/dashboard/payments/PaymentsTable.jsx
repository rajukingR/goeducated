import React from "react";
import { DynamicTable } from "../dynamic-table/DynamicTable";

const PaymentsTable = () => {
  // Table column definitions
  const columns = [
    { header: "Payment ID", accessor: "paymentId" },
    { header: "Student ID", accessor: "studentId" },
    { header: "Student Name", accessor: "studentName" },
    { header: "Amount", accessor: "amount" },
    { header: "Payment Date", accessor: "paymentDate" },
    { header: "Status", accessor: "status" },
    { header: "Payment Method", accessor: "paymentMethod" },
  ];

  // 5 Dummy data records with nested transaction details
  const payments = [
    {
      paymentId: "PAY001",
      studentId: "STU001",
      studentName: "Alice Johnson",
      amount: "$1,500.00",
      paymentDate: "2024-12-01",
      status: "Completed",
      paymentMethod: "Credit Card",
      transactions: [
        { item: "Tuition Fee", amount: "$1,200.00", date: "2024-12-01" },
        { item: "Technology Fee", amount: "$150.00", date: "2024-12-01" },
        { item: "Library Fee", amount: "$150.00", date: "2024-12-01" },
      ],
    },
    {
      paymentId: "PAY002",
      studentId: "STU002",
      studentName: "Brian Smith",
      amount: "$1,250.00",
      paymentDate: "2024-12-02",
      status: "Completed",
      paymentMethod: "Bank Transfer",
      transactions: [
        { item: "Tuition Fee", amount: "$1,000.00", date: "2024-12-02" },
        { item: "Lab Fee", amount: "$250.00", date: "2024-12-02" },
      ],
    },
    {
      paymentId: "PAY003",
      studentId: "STU003",
      studentName: "Carol Davis",
      amount: "$2,000.00",
      paymentDate: "2024-12-03",
      status: "Pending",
      paymentMethod: "Credit Card",
      transactions: [
        { item: "Tuition Fee", amount: "$1,500.00", date: "2024-12-03" },
        { item: "Graduation Fee", amount: "$300.00", date: "2024-12-03" },
        { item: "Certificate Fee", amount: "$200.00", date: "2024-12-03" },
      ],
    },
    {
      paymentId: "PAY004",
      studentId: "STU004",
      studentName: "David Wilson",
      amount: "$1,750.00",
      paymentDate: "2024-12-04",
      status: "Completed",
      paymentMethod: "PayPal",
      transactions: [
        { item: "Tuition Fee", amount: "$1,500.00", date: "2024-12-04" },
        { item: "Design Kit", amount: "$250.00", date: "2024-12-04" },
      ],
    },
    {
      paymentId: "PAY005",
      studentId: "STU005",
      studentName: "Emma Brown",
      amount: "$900.00",
      paymentDate: "2024-12-05",
      status: "Failed",
      paymentMethod: "Credit Card",
      transactions: [
        { item: "Tuition Fee", amount: "$900.00", date: "2024-12-05" },
      ],
    },
  ];

  // Handler for Add Button
  const handleAddPayment = () => {
    alert("Add new payment feature coming soon!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "10px" }}>Payments Management</h2>
      <DynamicTable
        columns={columns}
        data={payments}
        nestedKey="transactions"
        onAdd={handleAddPayment}
      />
    </div>
  );
};

export default PaymentsTable;