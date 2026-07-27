import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import { ROLES } from '../constants/roles';
import { ProtectedRoutes } from './ProtectedRoutes';
import { RoleRoute } from './RoleRoute';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Baseline Routes */}
      <Route path={ROUTES.PUBLIC.HOME} element={<div>Public Home Page</div>} />
      <Route path={ROUTES.AUTH.LOGIN} element={<div>Login Page</div>} />

      {/* Authenticated Protected Shell */}
      <Route element={<ProtectedRoutes />}>
        {/* Student Portal Routes */}
        <Route element={<RoleRoute allowedRoles={[ROLES.STUDENT]} />}>
          <Route path={ROUTES.STUDENT.DASHBOARD} element={<div>Student Dashboard</div>} />
        </Route>

        {/* Teacher Portal Routes */}
        <Route element={<RoleRoute allowedRoles={[ROLES.TEACHER]} />}>
          <Route path={ROUTES.TEACHER.DASHBOARD} element={<div>Teacher Dashboard</div>} />
        </Route>

        {/* Admin Portal Routes */}
        <Route element={<RoleRoute allowedRoles={[ROLES.ADMIN]} />}>
          <Route path={ROUTES.ADMIN.DASHBOARD} element={<div>Admin Dashboard</div>} />
        </Route>
      </Route>

      {/* Fallback Route */}
      <Route path="*" element={<Navigate to={ROUTES.PUBLIC.HOME} replace />} />
    </Routes>
  );
};