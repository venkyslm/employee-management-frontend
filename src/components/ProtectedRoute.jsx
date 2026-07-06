import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import authService from '../services/authService';

const ProtectedRoute = () => {
    // If not authenticated, redirect to login page
    if (!authService.isAuthenticated()) {
        return <Navigate to="/login" replace />;
    }

    // Otherwise, allow access to the protected route (child components)
    return <Outlet />;
};

export default ProtectedRoute;
