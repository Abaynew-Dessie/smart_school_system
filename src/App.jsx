import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

// Auth Pages
import { Login } from './pages/registration/Login';
import { Registration } from './pages/registration/Registration';

// Teacher Pages
import { TeacherPortal } from './pages/teacher/TeacherPortal';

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

// Student Pages
import { StudentDashboard } from './features/student/pages/StudentDashboard/StudentDashboard';
import { StudentProfilePage } from './features/student/pages/StudentProfilePage/StudentProfilePage';
import { StudentAssignmentsPage } from './features/student/pages/StudentAssignmentsPage/StudentAssignmentPage';
import { StudentAttendancePage } from './features/student/pages/StudentAttendancePage/StudentAttendancePage';
import { StudentGradesPage } from './features/student/pages/StudentGradesPage/StudentGradesPage';
import { StudentTimetablePage } from './features/student/pages/StudentTimetablePage/StudentTimetablePage';
import { StudentMessagesPage } from './features/student/pages/StudentMessagePage/StudentMessagePage';
import { StudentAnnouncementsPage } from './features/student/pages/StudentAnnouncementsPage/StudentAnnouncementPage';
import { StudentAcademicRecordsPage } from './features/student/pages/StudentAcademicRecordsPage/StudentAcademicRecordsPage';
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
    <>
      <ScrollToTop />

      <Routes>
        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Registration />} />

        {/* Teacher Portal */}
        <Route path="/teacher/dashboard" element={<TeacherPortal />} />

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

        {/* Student Portal */}
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/student/profile" element={<StudentProfilePage />} />
        <Route path="/student/assignments" element={<StudentAssignmentsPage />} />
        <Route path="/student/attendance" element={<StudentAttendancePage />} />
        <Route path="/student/grades" element={<StudentGradesPage />} />
        <Route path="/student/academic-records" element={<StudentAcademicRecordsPage />} />
        <Route path="/student/timetable" element={<StudentTimetablePage />} />
        <Route path="/student/messages" element={<StudentMessagesPage />} />
        <Route path="/student/announcements" element={<StudentAnnouncementsPage />} />
        <Route path="/student/library" element={<UnderConstructionPage title="Library" />} />
        <Route path="/student/clubs" element={<UnderConstructionPage title="Clubs & Activities" />} />
        <Route path="/student/settings" element={<UnderConstructionPage title="Settings" />} />

        {/* Default */}
        <Route path="/" element={<Navigate to="/landing" replace />} />
        <Route path="*" element={<Navigate to="/landing" replace />} />
      </Routes>
    </>
  );
}

export default App;
