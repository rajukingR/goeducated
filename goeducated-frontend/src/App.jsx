import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loadUserFromLocalStorage } from "./store/app-home/registrationSlice";
import ProtectedRoute from "./components/protected-route/ProtectedRoute"; // import it

import { useWow } from "./lib/hooks/useWow";
import { HomeOne } from "./pages/home/HomeOne";
import { CoursesGridView } from "./pages/course/CoursesGridView";
import { CoursesListView } from "./pages/course/CoursesListView";
import { CoursesGridSidebar } from "./pages/course/CoursesGridSidebar";
import { CoursesDetails } from "./pages/course/CoursesDetails";
import { About } from "./pages/about/About";
import { Error } from "./pages/error/Error";
import { Event } from "./pages/event/Event";
import { EventDetails } from "./pages/event/EventDetails";
import { StudentRegistrations } from "./pages/auth/StudentRegistrations";
import { InstructorRegistrations } from "./pages/auth/InstructorRegistrations";
import { Signup } from "./pages/auth/Signup";
import { Signin } from "./pages/auth/Signin";
import { Faq } from "./pages/faq/Faq";
import { Cart } from "./pages/cart/Cart";
import { Checkout } from "./pages/checkout/Checkout";
import { Blog } from "./pages/blogs/Blog";
import { BlogWithSidebar } from "./pages/blogs/BlogWithSidebar";
import { BlogDetails } from "./pages/blogs/BlogDetails";
import { Contact } from "./pages/contact/Contact";
import { CoursesByCategoryGridView } from "./pages/course/CoursesByCategoryGridView";
import { CoursesByCategoryListView } from "./pages/course/CoursesByCategoryListView";
import { CoursesBySubCategoryGridView } from "./pages/course/CoursesBySubCategoryGridView";
import { CoursesBySubCategoryListView } from "./pages/course/CoursesBySubCategoryListView";
import { PrivacyPolicy } from "./pages/policypages/PrivacyPolicy";
import { RefundPolicy } from "./pages/policypages/RefundPolicy";
import { ShippingPolicy } from "./pages/policypages/ShippingPolicy";
import { TermsAndConditions } from "./pages/policypages/TermsAndConditions";
import { EnquiryForm } from "./components/courses/EnquiryForm";
import { StudentEnrollmentForm } from "./components/courses/StudentEnrollmentForm";
import { DashboardLayout } from "./dashboard/DashboardLayout";
import CoursesTable from "./dashboard/courses/CoursesTable";
import EnquiryTable from "./dashboard/enquiries/EnquiryTable";
import StudentEnrollmentTable from "./dashboard/student-enrollments/StudentEnrollmentTable";
import StudentProfile from "./dashboard/student-dashboard/student-profile/StudentProfile";
import StudentCourses from "./dashboard/student-dashboard/StudentCourses";
import StudentProgress from "./dashboard/student-dashboard/StudentProgress";
import StudentAssignments from "./dashboard/student-dashboard/StudentAssignments";
import StudentSchedule from "./dashboard/student-dashboard/StudentSchedule";
import StudentGrades from "./dashboard/student-dashboard/StudentGrades";
import Notifications from "./dashboard/notifications/Notifications";
import StudentResources from "./dashboard/student-dashboard/StudentResources";
import StudentMessages from "./dashboard/student-dashboard/StudentMessages";
import StudentPayments from "./dashboard/student-dashboard/StudentPayments";
import StudentLMS from "./dashboard/student-dashboard/StudentLMS";
import StudentSettings from "./dashboard/student-dashboard/StudentSettings";
import PaymentsTable from "./dashboard/payments/PaymentsTable";
import StudentsTable from "./dashboard/students/StudentsTable";
import StudentDashboard from "./dashboard1/StudentDashboard";
import { StudentLogin } from "./pages/auth/StudentLogin";
import AccountsDashboard from "./dashboard-account/AccountsDashboard";
import PaymentGateway from "./dashboard-account/PaymentGateway";

function App() {
  useWow();
  const { pathname } = useLocation();
  const dispatch = useDispatch();

  // ✅ On app load, restore user session if token exists
  useEffect(() => {
    dispatch(loadUserFromLocalStorage());
  }, [dispatch]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <Routes>
      <Route path="/" element={<HomeOne />} />
      <Route path="/all-courses-grid" element={<CoursesGridView />} />
      <Route
        path="/courses-by-category-g/:category"
        element={<CoursesByCategoryGridView />}
      />
      <Route
        path="/courses-by-category-l/:category"
        element={<CoursesByCategoryListView />}
      />
      <Route
        path="/courses-by-subcategory-g/:subcategory"
        element={<CoursesBySubCategoryGridView />}
      />
      <Route
        path="/courses-by-subcategory-l/:subcategory"
        element={<CoursesBySubCategoryListView />}
      />
      <Route path="/all-courses-list" element={<CoursesListView />} />
      <Route
        path="/courses-grid-with-sidebar"
        element={<CoursesGridSidebar />}
      />
      <Route path="/course-details/:id" element={<CoursesDetails />} />
      <Route path="/about" element={<About />} />
      <Route path="/event" element={<Event />} />
      <Route path="/event-details" element={<EventDetails />} />
      <Route path="/students-registrations" element={<StudentRegistrations />} />
      <Route path="/student-enrollment" element={<StudentEnrollmentForm />} />
      <Route
        path="/instructor-registrations"
        element={<InstructorRegistrations />}
      />
      <Route path="/signup" element={<Signup />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/faqs" element={<Faq />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog-with-sidebar" element={<BlogWithSidebar />} />
      <Route path="/blog-details" element={<BlogDetails />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/enquiry" element={<EnquiryForm />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/refund-policy" element={<RefundPolicy />} />
      <Route path="/shipping-policy" element={<ShippingPolicy />} />
      <Route path="/terms-&-conditions" element={<TermsAndConditions />} />

      {/* ✅ Dashboard (Protected Route Layout) */}
      <Route path="/student-login" element={<StudentLogin />} />

      <Route
        path="/accounts-dashboard"
        element={
          <ProtectedRoute>
            <AccountsDashboard />
          </ProtectedRoute>
        }
      > 
      </Route>

      <Route
        path="/payment-gateway"
        element={
          <ProtectedRoute>
            <PaymentGateway />
          </ProtectedRoute>
        }
      > 
      </Route>

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <StudentDashboard />
          </ProtectedRoute>
        }
      >

        <Route path="enquiries" element={<EnquiryTable />} />
        <Route path="student-enrollment" element={<StudentEnrollmentTable />} />
        <Route path="profile" element={<StudentProfile />} />
        <Route path="courses" element={<StudentEnrollmentTable />} />
        <Route path="admin-courses" element={<CoursesTable />} />
        <Route path="progress" element={<StudentProgress />} />
        <Route path="assignments" element={<StudentAssignments />} />
        <Route path="schedule" element={<StudentSchedule />} />
        <Route path="grades" element={<StudentGrades />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="resources" element={<StudentResources />} />
        <Route path="messages" element={<StudentMessages />} />
        <Route path="payments" element={<StudentPayments />} />
        <Route path="admin-payments" element={<PaymentsTable />} />
        <Route path="students" element={<StudentsTable />} />
        <Route path="lms" element={<StudentLMS />} />
        <Route path="settings" element={<StudentSettings />} />
      </Route>

      <Route path="*" element={<Error />} />
    </Routes>
  );
}

export default App;
