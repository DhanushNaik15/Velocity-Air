import api from './api';

const login = async (username, password) => {
    const response = await api.post('/auth/login', { username, password });
    
    // Check if the server returned a raw string (the token)
    if (typeof response.data === 'string') {
        const token = response.data;
        
        // Manually build the user object that React is expecting
        const userObj = {
            username: username,
            token: token,
            // HACK: We are temporarily hardcoding the roles array 
            // so you can access the admin panel to test your deployment.
            roles: username.includes("Admin") ? ["ROLE_ADMIN"] : ["ROLE_USER"]
        };
        
        localStorage.setItem("user", JSON.stringify(userObj));
        return userObj;
    }
    
    return response.data;
};
const register = async (username, password) => {
    return api.post('/auth/register', { username, password });
};

const logout = () => {
    // FIX: Remove the exact key we created in the login function
    localStorage.removeItem('user');
};

const getCurrentUser = () => {
    // FIX: Read the 'user' key and convert it back from a JSON string into a usable JavaScript object
    const userStr = localStorage.getItem('user');
    if (userStr) {
        return JSON.parse(userStr); 
    }
    return null;
};

const authService = {
    login,
    register,
    logout,
    getCurrentUser
};

export default authService;