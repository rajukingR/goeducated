import React from "react";
import { DynamicTable } from "../dynamic-table/DynamicTable";

const CoursesTable = () => {
  // Table column definitions
  const columns = [
    { header: "Course ID", accessor: "courseId" },
    { header: "Course Name", accessor: "courseName" },
    { header: "Instructor", accessor: "instructor" },
    { header: "Duration", accessor: "duration" },
    { header: "Category", accessor: "category" },
  ];

  // 5 Dummy data records with nested modules/topics
  const courses = [
    {
      courseId: "C001",
      courseName: "React Basics",
      instructor: "John Doe",
      duration: "4 Weeks",
      category: "Web Development",
      modules: [
        { module: "Introduction", lessons: 5 },
        { module: "Components", lessons: 7 },
        { module: "Hooks", lessons: 6 },
      ],
    },
    {
      courseId: "C002",
      courseName: "Node.js Mastery",
      instructor: "Jane Smith",
      duration: "6 Weeks",
      category: "Backend Development",
      modules: [
        { module: "Setup", lessons: 4 },
        { module: "API Building", lessons: 8 },
        { module: "Authentication", lessons: 5 },
      ],
    },
    {
      courseId: "C003",
      courseName: "Python for Data Science",
      instructor: "Alex Johnson",
      duration: "8 Weeks",
      category: "Data Science",
      modules: [
        { module: "Basics", lessons: 6 },
        { module: "Pandas", lessons: 7 },
        { module: "NumPy", lessons: 5 },
      ],
    },
    {
      courseId: "C004",
      courseName: "UI/UX Design Fundamentals",
      instructor: "Sarah Lee",
      duration: "5 Weeks",
      category: "Design",
      modules: [
        { module: "User Research", lessons: 4 },
        { module: "Wireframing", lessons: 6 },
        { module: "Prototyping", lessons: 5 },
      ],
    },
    {
      courseId: "C005",
      courseName: "Digital Marketing Essentials",
      instructor: "David Kim",
      duration: "3 Weeks",
      category: "Marketing",
      modules: [
        { module: "SEO", lessons: 4 },
        { module: "Social Media", lessons: 6 },
        { module: "Content Strategy", lessons: 5 },
      ],
    },
  ];

  // Handler for Add Button
  const handleAddCourse = () => {
    alert("Add new course feature coming soon!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "10px" }}>Courses Management</h2>
      <DynamicTable
        columns={columns}
        data={courses}
        nestedKey="modules"
        onAdd={handleAddCourse}
      />
    </div>
  );
};

export default CoursesTable;
