import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { SidebarProvider } from './context/SidebarContext';

// Auth Pages
import { Login } from './pages/registration/Login';
import { Registration } from './pages/registration/Registration';

// Teacher Pages
import { TeacherPortal } from './pages/teacher/TeacherPortal';

// Admin Pages
import { AdminDashboardPage } from './features/admin/pages/AdminDashboardPage/AdminDashboardPage';
import { AdminStudentsPage } from './features/admin/pages/AdminStudentsPage/AdminStudentsPage';
import { AdminTeachersPage } from './features/admin/pages/AdminTeachersPage/AdminTeachersPage';
import { AdminRegistrationPage } from './features/admin/pages/AdminRegistrationPage/AdminRegistrationPage';
import { AdminAcademicsPage } from './features/admin/pages/AdminAcademicsPage/AdminAcademicsPage';
import { AdminNoticeboardPage } from './features/admin/pages/AdminNoticeboardPage/AdminNoticeboardPage';
import { AdminMessagesPage } from './features/admin/pages/AdminMessagesPage/AdminMessagesPage';
import { AdminReportsPage } from './features/admin/pages/AdminReportsPage/AdminReportsPage';
import { AdminSettingsPage } from './features/admin/pages/AdminSettingsPage/AdminSettingsPage';

// Public Pages
import { LandingPage } from './pages/public/LandingPage';
import { AboutPage } from './features/public/pages/AboutPage/AboutPage';
import { AcademicsPage } from './features/public/pages/AcademicsPage/AcademicsPage';
import { SmartClassroomsPage } from './features/public/pages/SmartClassroomsPage/SmartClassroomsPage';
import { ScienceLabsPage } from './features/public/pages/ScienceLabsPage/ScienceLabsPage';
import { LibraryPage } from './features/public/pages/LibraryPage/LibraryPage';
import { ComputerLabsPage } from './features/public/pages/ComputerLabsPage/ComputerLabsPage';
import { SportsArtsPage } from './features/public/pages/SportsArtsPage/SportsArtsPage';
import { NewsPage } from './features/public/pages/NewsPage/NewsPage';
import { ContactPage } from './features/public/pages/ContactPage/ContactPage';
import { DeveloperTeamPage } from './features/public/pages/DeveloperTeamPage/DeveloperTeamPage';

// Student Pages
import { StudentDashboard } from './features/student/pages/StudentDashboard/StudentDashboard';
import { StudentProfilePage } from './features/student/pages/StudentProfilePage/StudentProfilePage';
import { StudentAssignmentsPage } from './features/student/pages/StudentAssignmentsPage/StudentAssignmentPage';
import { StudentAttendancePage } from './features/student/pages/StudentAttendancePage/StudentAttendancePage';
import { StudentTimetablePage } from './features/student/pages/StudentTimetablePage/StudentTimetablePage';
import { StudentMessagesPage } from './features/student/pages/StudentMessagePage/StudentMessagePage';
import { StudentAnnouncementsPage } from './features/student/pages/StudentAnnouncementsPage/StudentAnnouncementPage';
import { StudentAcademicRecordsPage } from './features/student/pages/StudentAcademicRecordsPage/StudentAcademicRecordsPage';
import { StudentStudyMaterialsPage } from './features/student/pages/StudentStudyMaterialsPage/StudentStudyMaterialsPage';
import { UnderConstructionPage } from './features/student/pages/UnderConstructionPage/UnderConstructionPage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <SidebarProvider>
      <ScrollToTop />

      <Routes>
        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Registration />} />

        {/* Teacher Portal */}
        <Route path="/teacher/dashboard" element={<TeacherPortal />} />

        {/* Admin Portal */}
        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
        <Route path="/admin/students" element={<AdminStudentsPage />} />
        <Route path="/admin/teachers" element={<AdminTeachersPage />} />
        <Route path="/admin/registration" element={<AdminRegistrationPage />} />
        <Route path="/admin/academics" element={<AdminAcademicsPage />} />
        <Route path="/admin/noticeboard" element={<AdminNoticeboardPage />} />
        <Route path="/admin/messages" element={<AdminMessagesPage />} />
        <Route path="/admin/reports" element={<AdminReportsPage />} />
        <Route path="/admin/settings" element={<AdminSettingsPage />} />

        {/* Public */}
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/academics" element={<AcademicsPage />} />
        <Route path="/academics/facilities/smart-classrooms" element={<SmartClassroomsPage />} />
        <Route path="/academics/facilities/science-labs" element={<ScienceLabsPage />} />
        <Route path="/academics/facilities/library" element={<LibraryPage />} />
        <Route path="/academics/facilities/computer-labs" element={<ComputerLabsPage />} />
        <Route path="/academics/facilities/sports-arts" element={<SportsArtsPage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/developers" element={<DeveloperTeamPage />} />

        {/* Student Portal */}
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/student/profile" element={<StudentProfilePage />} />
        <Route path="/student/assignments" element={<StudentAssignmentsPage />} />
        <Route path="/student/attendance" element={<StudentAttendancePage />} />
        <Route path="/student/academic-records" element={<StudentAcademicRecordsPage />} />
        <Route path="/student/timetable" element={<StudentTimetablePage />} />
        <Route path="/student/messages" element={<StudentMessagesPage />} />
        <Route path="/student/announcements" element={<StudentAnnouncementsPage />} />
        <Route path="/student/study-materials" element={<StudentStudyMaterialsPage />} />
        <Route path="/student/library" element={<UnderConstructionPage title="Library" />} />
        <Route path="/student/clubs" element={<UnderConstructionPage title="Clubs & Activities" />} />
        <Route path="/student/settings" element={<UnderConstructionPage title="Settings" />} />
        <Route path="/student/fee-payment" element={<UnderConstructionPage title="Fee Payment" />} />
        <Route path="/student/exam-schedule" element={<UnderConstructionPage title="Exam Schedule" />} />
        <Route path="/student/transport" element={<UnderConstructionPage title="Transport" />} />
        <Route path="/student/help-desk" element={<UnderConstructionPage title="Help Desk" />} />

        {/* Default */}
        <Route path="/" element={<Navigate to="/landing" replace />} />
        <Route path="*" element={<Navigate to="/landing" replace />} />
      </Routes>
    </SidebarProvider>
  );
}

export default App;
