import React, { useState, useEffect } from 'react';
import { studentApi } from '../services/studentApi';

const StudentGrades = () => {
  const [grades, setGrades] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGrades();
  }, []);

  const fetchGrades = async () => {
    try {
      const response = await studentApi.getGrades();
      if (response.success) {
        setGrades(response.data);
      }
    } catch (error) {
      console.error('Error fetching grades:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Grades</h2>
      <div className="bg-white rounded-lg shadow p-6">
        {/* Grades implementation */}
        {grades.map(grade => (
          <div key={grade._id} className="border-b pb-4 mb-4 last:border-b-0">
            <h3 className="font-bold">{grade.courseName}</h3>
            <p className="text-gray-600">Grade: {grade.grade}</p>
            <p className="text-sm text-gray-500">Weight: {grade.weight}%</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentGrades;