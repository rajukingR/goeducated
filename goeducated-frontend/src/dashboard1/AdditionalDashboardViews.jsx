// AdditionalDashboardViews.jsx - Extended views for Student Dashboard
import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, FileText, Download, Upload, Send,
  Filter, Star, MessageCircle, DollarSign, CreditCard, Receipt,
  Clock, CheckCircle, XCircle, AlertCircle, Search, Eye, Trash
} from 'lucide-react';

// ============================================
// ASSIGNMENTS VIEW
// ============================================
export const AssignmentsView = ({ assignments, onSubmit }) => {
  const [filter, setFilter] = useState('all');
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  const filteredAssignments = assignments.filter(a => {
    if (filter === 'all') return true;
    if (filter === 'pending') return a.status === 'pending';
    if (filter === 'submitted') return a.status === 'submitted';
    if (filter === 'graded') return a.status === 'graded';
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Assignments</h2>
        <div className="flex gap-3">
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 border rounded-lg"
          >
            <option value="all">All Assignments</option>
            <option value="pending">Pending</option>
            <option value="submitted">Submitted</option>
            <option value="graded">Graded</option>
          </select>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-sm">Total</p>
          <p className="text-3xl font-bold">{assignments.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-sm">Pending</p>
          <p className="text-3xl font-bold text-yellow-600">
            {assignments.filter(a => a.status === 'pending').length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-sm">Submitted</p>
          <p className="text-3xl font-bold text-blue-600">
            {assignments.filter(a => a.status === 'submitted').length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-gray-600 text-sm">Graded</p>
          <p className="text-3xl font-bold text-green-600">
            {assignments.filter(a => a.status === 'graded').length}
          </p>
        </div>
      </div>

      {/* Assignments List */}
      <div className="bg-white rounded-lg shadow">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Assignment</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Course</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Score</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredAssignments.map(assignment => (
                <tr key={assignment._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium">{assignment.title}</p>
                      <p className="text-sm text-gray-500">{assignment.timeRemaining}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">{assignment.courseName}</td>
                  <td className="px-6 py-4 text-sm">
                    {new Date(assignment.dueDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      assignment.status === 'graded' ? 'bg-green-100 text-green-700' :
                      assignment.status === 'submitted' ? 'bg-blue-100 text-blue-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {assignment.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium">
                    {assignment.score ? `${assignment.score}/${assignment.maxScore}` : '-'}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedAssignment(assignment)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                      >
                        <Eye size={18} />
                      </button>
                      {assignment.status === 'pending' && (
                        <button className="p-2 text-green-600 hover:bg-green-50 rounded">
                          <Upload size={18} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Assignment Detail Modal */}
      {selectedAssignment && (
        <AssignmentDetailModal 
          assignment={selectedAssignment} 
          onClose={() => setSelectedAssignment(null)}
          onSubmit={onSubmit}
        />
      )}
    </div>
  );
};

const AssignmentDetailModal = ({ assignment, onClose, onSubmit }) => (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
      <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold">{assignment.title}</h2>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">×</button>
      </div>
      
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Course</p>
            <p className="font-medium">{assignment.courseName}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Due Date</p>
            <p className="font-medium">{new Date(assignment.dueDate).toLocaleDateString()}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Max Score</p>
            <p className="font-medium">{assignment.maxScore} points</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Status</p>
            <p className="font-medium capitalize">{assignment.status}</p>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Description</h3>
          <p className="text-gray-700">{assignment.description}</p>
        </div>

        {assignment.status === 'pending' && (
          <div>
            <h3 className="font-semibold mb-2">Submit Assignment</h3>
            <textarea 
              className="w-full border rounded-lg p-3 mb-3" 
              rows="6"
              placeholder="Enter your submission here..."
            />
            <div className="flex gap-3">
              <button className="px-4 py-2 border rounded-lg hover:bg-gray-50">
                <Upload className="inline mr-2" size={16} />
                Attach Files
              </button>
              <button 
                onClick={() => onSubmit(assignment._id)}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Submit Assignment
              </button>
            </div>
          </div>
        )}

        {assignment.status === 'graded' && assignment.feedback && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h3 className="font-semibold mb-2">Instructor Feedback</h3>
            <p className="text-gray-700">{assignment.feedback}</p>
            <p className="mt-2 font-bold text-green-700">
              Score: {assignment.score}/{assignment.maxScore}
            </p>
          </div>
        )}
      </div>
    </div>
  </div>
);

// ============================================
// GRADES VIEW
// ============================================
export const GradesView = ({ courses }) => {
  const [selectedCourse, setSelectedCourse] = useState(null);

  const calculateOverallGPA = () => {
    const gradedCourses = courses.filter(c => c.grade);
    if (gradedCourses.length === 0) return '0.00';
    const total = gradedCourses.reduce((sum, c) => sum + parseFloat(c.grade), 0);
    return (total / gradedCourses.length).toFixed(2);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Grades & Performance</h2>
        <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50">
          <Download size={18} />
          Download Transcript
        </button>
      </div>

      {/* GPA Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg shadow-lg p-6">
          <p className="text-blue-100 mb-2">Overall GPA</p>
          <p className="text-5xl font-bold">{calculateOverallGPA()}</p>
          <p className="text-blue-100 mt-2">Out of 4.0</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 mb-2">Credits Completed</p>
          <p className="text-4xl font-bold">45</p>
          <p className="text-gray-500 mt-2">Total Credits</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 mb-2">Class Rank</p>
          <p className="text-4xl font-bold">12</p>
          <p className="text-gray-500 mt-2">Out of 150 students</p>
        </div>
      </div>

      {/* Semester Grades */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h3 className="text-xl font-bold">Course Grades</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Course</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Instructor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Credits</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Grade</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">GPA Points</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {courses.map(course => (
                <tr key={course._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium">{course.title}</td>
                  <td className="px-6 py-4 text-sm">{course.instructor}</td>
                  <td className="px-6 py-4 text-sm">3</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium">
                      {course.grade || 'In Progress'}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium">{course.grade || '-'}</td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => setSelectedCourse(course)}
                      className="text-blue-600 hover:underline text-sm"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold mb-4">Grade Distribution</h3>
          <div className="space-y-3">
            {['A', 'B+', 'B', 'C+', 'C'].map((grade, idx) => (
              <div key={grade}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{grade}</span>
                  <span>{[5, 8, 4, 2, 1][idx]} courses</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${[85, 65, 45, 25, 15][idx]}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold mb-4">Semester Progress</h3>
          <div className="space-y-4">
            {['Fall 2024', 'Spring 2024', 'Fall 2023'].map((sem, idx) => (
              <div key={sem} className="border-l-4 border-blue-600 pl-4">
                <p className="font-medium">{sem}</p>
                <p className="text-2xl font-bold text-blue-600">{[3.8, 3.6, 3.5][idx]}</p>
                <p className="text-sm text-gray-600">GPA</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================
// MESSAGES VIEW
// ============================================
export const MessagesView = () => {
  const [conversations, setConversations] = useState([
    { id: 1, name: 'Dr. John Smith', role: 'Instructor', lastMessage: 'Your assignment has been graded', time: '2 hours ago', unread: 2 },
    { id: 2, name: 'Sarah Johnson', role: 'Student', lastMessage: 'Can we work on the project together?', time: '5 hours ago', unread: 0 },
    { id: 3, name: 'Academic Advisor', role: 'Admin', lastMessage: 'Please schedule your advising appointment', time: '1 day ago', unread: 1 },
  ]);
  
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messageText, setMessageText] = useState('');

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Messages</h2>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="grid grid-cols-12 h-[600px]">
          {/* Conversations List */}
          <div className="col-span-4 border-r">
            <div className="p-4 border-b">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search messages..."
                  className="w-full pl-10 pr-4 py-2 border rounded-lg"
                />
              </div>
            </div>
            <div className="overflow-y-auto h-[520px]">
              {conversations.map(conv => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv)}
                  className={`w-full text-left p-4 border-b hover:bg-gray-50 ${
                    selectedConversation?.id === conv.id ? 'bg-blue-50' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium">{conv.name}</p>
                    {conv.unread > 0 && (
                      <span className="w-5 h-5 bg-blue-600 text-white rounded-full text-xs flex items-center justify-center">
                        {conv.unread}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 truncate">{conv.lastMessage}</p>
                  <p className="text-xs text-gray-400 mt-1">{conv.time}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Message Thread */}
          <div className="col-span-8 flex flex-col">
            {selectedConversation ? (
              <>
                <div className="p-4 border-b">
                  <p className="font-bold">{selectedConversation.name}</p>
                  <p className="text-sm text-gray-600">{selectedConversation.role}</p>
                </div>
                <div className="flex-1 p-4 overflow-y-auto space-y-4">
                  <div className="flex justify-start">
                    <div className="max-w-xs bg-gray-100 rounded-lg p-3">
                      <p className="text-sm">Hello! How can I help you today?</p>
                      <p className="text-xs text-gray-500 mt-1">10:30 AM</p>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="max-w-xs bg-blue-600 text-white rounded-lg p-3">
                      <p className="text-sm">I have a question about the assignment</p>
                      <p className="text-xs text-blue-100 mt-1">10:32 AM</p>
                    </div>
                  </div>
                </div>
                <div className="p-4 border-t">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      placeholder="Type your message..."
                      className="flex-1 px-4 py-2 border rounded-lg"
                    />
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                      <Send size={18} />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-gray-400">
                <p>Select a conversation to start messaging</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================
// SCHEDULE/CALENDAR VIEW
// ============================================
export const ScheduleView = () => {
  const events = [
    { id: 1, title: 'Data Science Lecture', time: '09:00 AM', duration: '1h', color: 'bg-blue-500' },
    { id: 2, title: 'Assignment Due: Web Dev', time: '11:59 PM', duration: '', color: 'bg-red-500' },
    { id: 3, title: 'Study Group Meeting', time: '02:00 PM', duration: '2h', color: 'bg-green-500' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Schedule & Calendar</h2>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Add Event
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold">November 2025</h3>
            <div className="flex gap-2">
              <button className="px-3 py-1 border rounded">Prev</button>
              <button className="px-3 py-1 border rounded">Next</button>
            </div>
          </div>
          
          <div className="grid grid-cols-7 gap-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center font-medium text-gray-600 py-2">{day}</div>
            ))}
            {Array.from({ length: 35 }, (_, i) => (
              <div key={i} className="aspect-square border rounded-lg p-2 hover:bg-gray-50 cursor-pointer">
                <p className="text-sm font-medium">{i + 1}</p>
                {i === 5 && <div className="w-2 h-2 bg-blue-500 rounded-full mt-1" />}
              </div>
            ))}
          </div>
        </div>

        {/* Today's Events */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-bold mb-4">Today's Schedule</h3>
          <div className="space-y-3">
            {events.map(event => (
              <div key={event.id} className={`${event.color} text-white rounded-lg p-3`}>
                <p className="font-medium">{event.title}</p>
                <p className="text-sm mt-1">{event.time} {event.duration && `• ${event.duration}`}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================
// RESOURCES VIEW
// ============================================
export const ResourcesView = () => {
  const resources = [
    { id: 1, name: 'Lecture Notes - Week 5', type: 'PDF', size: '2.4 MB', course: 'Data Science', date: '2 days ago' },
    { id: 2, name: 'Tutorial Video: Python Basics', type: 'Video', size: '145 MB', course: 'Programming', date: '5 days ago' },
    { id: 3, name: 'Assignment Template', type: 'DOCX', size: '156 KB', course: 'English', date: '1 week ago' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Learning Resources</h2>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search resources..."
              className="pl-10 pr-4 py-2 border rounded-lg"
            />
          </div>
          <select className="px-4 py-2 border rounded-lg">
            <option>All Courses</option>
            <option>Data Science</option>
            <option>Programming</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Resource</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Course</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Size</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Uploaded</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {resources.map(resource => (
                <tr key={resource.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium">{resource.name}</td>
                  <td className="px-6 py-4 text-sm">{resource.course}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                      {resource.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">{resource.size}</td>
                  <td className="px-6 py-4 text-sm">{resource.date}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                        <Eye size={18} />
                      </button>
                      <button className="p-2 text-green-600 hover:bg-green-50 rounded">
                        <Download size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ============================================
// PAYMENTS VIEW
// ============================================
export const PaymentsView = ({ payments }) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Payments & Billing</h2>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Make Payment
        </button>
      </div>

      {/* Payment Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-600">Total Paid</p>
            <DollarSign className="text-green-500" size={24} />
          </div>
          <p className="text-3xl font-bold">$2,450</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-600">Pending</p>
            <Clock className="text-yellow-500" size={24} />
          </div>
          <p className="text-3xl font-bold">$350</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-gray-600">Next Due</p>
            <AlertCircle className="text-red-500" size={24} />
          </div>
          <p className="text-3xl font-bold">$500</p>
          <p className="text-sm text-gray-500 mt-1">Dec 15, 2025</p>
        </div>
      </div>

      {/* Payment History */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h3 className="text-xl font-bold">Payment History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Payment ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {payments.map(payment => (
                <tr key={payment.paymentId} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-mono text-sm">{payment.paymentId}</td>
                  <td className="px-6 py-4">
                    <p className="font-medium">{payment.courseName || payment.type}</p>
                  </td>
                  <td className="px-6 py-4 font-bold">${payment.amount}</td>
                  <td className="px-6 py-4 text-sm">
                    {new Date(payment.paymentDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      payment.status === 'completed' ? 'bg-green-100 text-green-700' :
                      payment.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {payment.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-blue-600 hover:underline text-sm flex items-center gap-1">
                      <Receipt size={16} />
                      Invoice
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// Export all views
export default {
  AssignmentsView,
  GradesView,
  MessagesView,
  ScheduleView,
  ResourcesView,
  PaymentsView
};
