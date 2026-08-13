import React from 'react';
import { Navigate } from 'react-router-dom';

const AdminRoute = ({ children }) => {
    const checkIsAdmin = () => {
        try {
            const userData = JSON.parse(localStorage.getItem('user'));
            return userData && userData.roles && userData.roles.includes('ROLE_ADMIN');
        } catch (error) {
            return false;
        }
    };

    // If they are NOT an admin, instantly redirect them to the home page
    if (!checkIsAdmin()) {
        return <Navigate to="/" replace />;
    }

    // If they ARE an admin, allow the component to render normally
    return children;
};

export default AdminRoute;