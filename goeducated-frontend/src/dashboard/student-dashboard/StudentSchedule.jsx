import React, { useState, useEffect } from 'react';
import { studentApi } from '../services/studentApi';

const StudentSchedule = () => {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSchedule();
  }, []);

  const fetchSchedule = async () => {
    try {
      const response = await studentApi.getSchedule();
      if (response.success) {
        setSchedule(response.data);
      }
    } catch (error) {
      console.error('Error fetching schedule:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Schedule</h2>
      <div className="bg-white rounded-lg shadow p-6">
        {/* Schedule implementation */}
        {schedule.map(item => (
          <div key={item._id} className="border-b pb-4 mb-4 last:border-b-0">
            <h3 className="font-bold">{item.title}</h3>
            <p className="text-gray-600">{item.time}</p>
            <p className="text-sm text-gray-500">{item.location}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentSchedule;