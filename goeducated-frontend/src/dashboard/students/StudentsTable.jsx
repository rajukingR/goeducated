import React from "react";
import { DynamicTable } from "../dynamic-table/DynamicTable";

const StudentsTable = () => {
  // Table column definitions
  const columns = [
    { header: "Student ID", accessor: "studentId" },
    { header: "Full Name", accessor: "fullName" },
    { header: "Email", accessor: "email" },
    { header: "Phone", accessor: "phone" },
    { header: "Enrollment Date", accessor: "enrollmentDate" },
    { header: "Status", accessor: "status" },
  ];

  // 5 Dummy data records with nested courses/enrollments
  const students = [
    {
      studentId: "STU001",
      fullName: "Alice Johnson",
      email: "alice.johnson@student.edu",
      phone: "+1 (555) 123-4567",
      enrollmentDate: "2024-01-15",
      status: "Active",
      courses: [
        { course: "React Basics", progress: "85%", grade: "A-" },
        { course: "Web Development", progress: "92%", grade: "A" },
        { course: "Database Design", progress: "78%", grade: "B+" },
      ],
    },
    {
      studentId: "STU002",
      fullName: "Brian Smith",
      email: "brian.smith@student.edu",
      phone: "+1 (555) 234-5678",
      enrollmentDate: "2024-02-01",
      status: "Active",
      courses: [
        { course: "Node.js Mastery", progress: "65%", grade: "B" },
        { course: "API Development", progress: "70%", grade: "B-" },
        { course: "Cloud Computing", progress: "45%", grade: "C+" },
      ],
    },
    {
      studentId: "STU003",
      fullName: "Carol Davis",
      email: "carol.davis@student.edu",
      phone: "+1 (555) 345-6789",
      enrollmentDate: "2023-11-20",
      status: "Graduated",
      courses: [
        { course: "Data Science", progress: "100%", grade: "A" },
        { course: "Machine Learning", progress: "100%", grade: "A-" },
        { course: "Python Programming", progress: "100%", grade: "A" },
      ],
    },
    {
      studentId: "STU004",
      fullName: "David Wilson",
      email: "david.wilson@student.edu",
      phone: "+1 (555) 456-7890",
      enrollmentDate: "2024-03-10",
      status: "Active",
      courses: [
        { course: "UI/UX Design", progress: "88%", grade: "A-" },
        { course: "Graphic Design", progress: "95%", grade: "A" },
        { course: "Design Principles", progress: "82%", grade: "B+" },
      ],
    },
    {
      studentId: "STU005",
      fullName: "Emma Brown",
      email: "emma.brown@student.edu",
      phone: "+1 (555) 567-8901",
      enrollmentDate: "2024-01-05",
      status: "On Leave",
      courses: [
        { course: "Digital Marketing", progress: "50%", grade: "Incomplete" },
        { course: "SEO Optimization", progress: "30%", grade: "Incomplete" },
        { course: "Social Media", progress: "75%", grade: "B" },
      ],
    },
  ];

  // Handler for Add Button
  const handleAddStudent = () => {
    alert("Add new student feature coming soon!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "10px" }}>Students Management</h2>
      <DynamicTable
        columns={columns}
        data={students}
        nestedKey="courses"
        onAdd={handleAddStudent}
      />
    </div>
  );
};

export default StudentsTable;