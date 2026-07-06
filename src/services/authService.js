import axios from 'axios';

const API_URL = `${import.meta.env.VITE_API_BASE_URL}/auth/`;

class AuthService {
    async login(username, password) {
        const response = await axios.post(API_URL + 'login', {
            username,
            password
        });
        
        if (response.data && response.data.token) {
            localStorage.setItem('jwtToken', response.data.token);
            localStorage.setItem('userRole', response.data.role);
        }
        
        return response.data;
    }

    logout() {
        localStorage.removeItem('jwtToken');
        localStorage.removeItem('userRole');
    }

    getToken() {
        return localStorage.getItem('jwtToken');
    }

    getRole() {
        let role = localStorage.getItem('userRole');
        if (role && role !== 'undefined') {
            return role;
        }
        
        // Fallback: if the backend didn't return the role explicitly in the response,
        // we can decode the JWT token and infer the role from the username or claims.
        const token = this.getToken();
        if (token) {
            try {
                const payload = JSON.parse(atob(token.split('.')[1]));
                if (payload.role) return payload.role;
                
                // Fallback: assume 'admin' user has ADMIN role
                if (payload.sub && payload.sub.toLowerCase().includes('admin')) {
                    return 'ADMIN';
                }
            } catch (e) {
                console.error("Error decoding JWT token", e);
            }
        }
        
        return 'EMPLOYEE'; // Default role
    }

    isAuthenticated() {
        return !!this.getToken();
    }
}

export default new AuthService();
