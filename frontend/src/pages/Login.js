import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/auth.service';
import api from '../services/api';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
	

	const handleLogin = async (e) => {
	    e.preventDefault();
	    try {
	        const response = await api.post('/auth/login', { username, password });
	        
	        // ADD THIS LINE:
	        console.log("Full Backend Response:", response.data); 
	        
	        // Check if the property name is actually 'token'
	        // If it is 'accessToken' or 'jwt', change 'token' below to match!
	        localStorage.setItem('token', response.data.token); 
	        
	        window.location.href = "/"; 
	    } catch (error) {
	        console.error("Login failed", error);
	        alert("Invalid credentials");
	    }
	};
    return (
        <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
            <h2>Login</h2>
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required style={{ padding: '10px' }} />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ padding: '10px' }} />
                <button type="submit" style={{ padding: '10px', background: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}>Login</button>
            </form>
        </div>
    );
};

export default Login;