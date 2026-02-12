import React, { useState, useEffect } from 'react';
import { TrendingUp, Target, Clock, Award } from 'lucide-react';
import { studentApi } from '../services/studentApi';

const StudentProgress = () => {
  const [progressData, setProgressData] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProgressData();
  }, []);

  const fetchProgressData = async () => {
    try {
      const [progressRes, coursesRes] = await Promise.all([
        studentApi.getProgress(),
        studentApi.getCourses()
      ]);

      if (progressRes.success) setProgressData(progressRes.data);
      if (coursesRes.success) setCourses(coursesRes.data);
    } catch (error) {
      console.error('Error fetching progress data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Use the same ProgressView component from your original code
  const ProgressView = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Academic Progress</h2>
      {/* Rest of your ProgressView component */}
      {/* ... */}
    </div>
  );

  if (loading) return <div>Loading...</div>;
  return <ProgressView />;
};

export default StudentProgress;