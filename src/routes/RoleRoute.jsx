import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ROUTES } from '../constants/routes';

export const RoleRoute = ({ allowedRoles = [] }) => {
  const { role, isLoading } = useAuth();

  if (isLoading) {
    return null;
  }

  return allowedRoles.includes(role) ? <Outlet /> : <Navigate to={ROUTES.PUBLIC.HOME} replace />;
};