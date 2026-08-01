import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ROUTES } from "./constants/routes";
import LandingPage from "./pages/public/LandingPage";
import Registration from "./pages/registration/Registration";
import Login from "./pages/registration/Login";
import TeacherPortal from "./pages/teacher/TeacherPortal";

function App() {
  return (
    <div className="app-container">
      <Routes>
        {/* Render LandingPage when URL is http://localhost:5173/ */}
        <Route path={ROUTES.PUBLIC.HOME} element={<LandingPage />} />

        {/* Render Registration page when URL is http://localhost:5173/register */}
        <Route path={ROUTES.PUBLIC.REGISTRATION} element={<Registration />} />
        <Route path={ROUTES.AUTH.LOGIN} element={<Login />} />

        {/* Teacher portal */}
        <Route path={ROUTES.TEACHER.DASHBOARD} element={<TeacherPortal />} />

        {/* Fallback for undefined routes */}
        <Route path="*" element={<Navigate to={ROUTES.PUBLIC.HOME} replace />} />
      </Routes>
    </div>
  );
}

export default App;
