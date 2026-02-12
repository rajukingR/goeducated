import React, { useState, useEffect } from 'react';
import { studentApi } from '../services/studentApi';

const StudentAssignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      const response = await studentApi.getAssignments();
      if (response.success) {
        setAssignments(response.data);
      }
    } catch (error) {
      console.error('Error fetching assignments:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Assignments</h2>
      <div className="bg-white rounded-lg shadow p-6">
        {/* Assignment list implementation */}
        {assignments.map(assignment => (
          <div key={assignment._id} className="border-b pb-4 mb-4 last:border-b-0">
            <h3 className="font-bold text-lg">{assignment.title}</h3>
            <p className="text-gray-600">{assignment.courseName}</p>
            <p className="text-sm text-gray-500">Due: {new Date(assignment.dueDate).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentAssignments;