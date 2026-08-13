import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../services/auth.service'; // Adjust path if needed

const Navbar = () => {
    const navigate = useNavigate();
    const user = authService.getCurrentUser();

    const handleLogout = () => {
        authService.logout();
        navigate('/login');
    };

    // Safely check if the logged-in user has the Admin role
    const checkIsAdmin = () => {
        try {
            const userData = JSON.parse(localStorage.getItem('user'));
            return userData && userData.roles && userData.roles.includes('ROLE_ADMIN');
        } catch (error) {
            return false;
        }
    };

    const isAdmin = checkIsAdmin();

    return (
        <nav className="navbar">
            <h2 style={{ margin: 0 }}>Velocity Air</h2>
            <div>
                <Link to="/" style={{ color: 'white', marginRight: '15px', textDecoration: 'none' }}>Home</Link>
                {user ? (
                    <>
                        {/* ONLY renders if isAdmin is true */}
                        {isAdmin && (
                            <Link to="/admin" style={{ color: 'white', marginRight: '15px', textDecoration: 'none' }}>Admin</Link>
                        )}
                        <Link to="/my-bookings" style={{ color: 'white', marginRight: '15px', textDecoration: 'none' }}>My Bookings</Link>
                        
                        <span style={{ marginRight: '15px' }}>Welcome, {typeof user === 'string' ? user : user.username}</span>
                        <button onClick={handleLogout} style={{ cursor: 'pointer' }}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" style={{ color: 'white', marginRight: '15px', textDecoration: 'none' }}>Login</Link>
                        <Link to="/register" style={{ color: 'white', textDecoration: 'none' }}>Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;