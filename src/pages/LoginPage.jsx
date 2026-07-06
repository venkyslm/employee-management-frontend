import React, { useState } from 'react';
import {
    Typography, TextField, Button, Box, Paper, Alert, CircularProgress,
    InputAdornment, IconButton, Avatar
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import PersonOutlined from '@mui/icons-material/PersonOutlined';
import LockOutlined from '@mui/icons-material/LockOutlined';
import LoginOutlined from '@mui/icons-material/LoginOutlined';
import BusinessIcon from '@mui/icons-material/Business';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';

const LoginPage = () => {
    const navigate = useNavigate();
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCredentials(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!credentials.username.trim() || !credentials.password.trim()) {
            setError('Username and password are required');
            return;
        }

        try {
            setLoading(true);
            setError('');
            await authService.login(credentials.username, credentials.password);

            // Redirect to home page upon successful login
            navigate('/');
        } catch (err) {
            console.error("Login Error:", err);
            setError('Invalid username or password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh' }}>
            {/* Left Branding Section */}
            <Box
                sx={{
                    width: { xs: '0%', md: '60%', lg: '65%' },
                    display: { xs: 'none', md: 'flex' },
                    flexDirection: 'column',
                    justifyContent: 'center',
                    position: 'relative',
                    backgroundImage: 'url(https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2070&auto=format&fit=crop)',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    p: { md: 6, lg: 10 },
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        bottom: 0,
                        left: 0,
                        backgroundColor: 'rgba(15, 23, 42, 0.75)', // Darker corporate slate overlay
                        zIndex: 1
                    }
                }}
            >
                <Box sx={{ position: 'relative', zIndex: 2, color: 'white', maxWidth: 700 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                        <BusinessIcon sx={{ fontSize: 44, mr: 2, color: '#60a5fa' }} />
                        <Typography variant="h6" fontWeight="bold" letterSpacing={2} sx={{ color: '#e2e8f0' }}>
                            EMS PORTAL
                        </Typography>
                    </Box>
                    <Typography 
                        variant="h2" 
                        fontWeight="800" 
                        gutterBottom 
                        sx={{ 
                            textShadow: '0 4px 20px rgba(0,0,0,0.5)',
                            lineHeight: 1.15,
                            mb: 3,
                            fontSize: { md: '3.5rem', lg: '4rem' }
                        }}
                    >
                        Elevate Your Workforce
                    </Typography>
                    <Typography 
                        variant="h6" 
                        sx={{ 
                            opacity: 0.9, 
                            textShadow: '0 2px 10px rgba(0,0,0,0.4)',
                            fontWeight: 400,
                            lineHeight: 1.6,
                            maxWidth: 550
                        }}
                    >
                        A comprehensive employee management system designed for modern enterprise. Streamline human resources operations, empower your team, and drive organizational success from a single secure platform.
                    </Typography>
                </Box>
            </Box>

            {/* Right Login Section */}
            <Box
                sx={{
                    width: { xs: '100%', md: '40%', lg: '35%' },
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: 'background.default',
                    backgroundImage: (theme) => theme.palette.mode === 'dark' ? 'none' : 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                    p: { xs: 2, sm: 4, md: 6 }
                }}
            >
                {/* Login Card */}
                <Paper
                    elevation={0} // Using custom box shadow for enterprise look
                    sx={{
                        width: '100%',
                        maxWidth: 420,
                        borderRadius: '24px',
                        p: { xs: 4, sm: 5 },
                        boxShadow: (theme) => theme.palette.mode === 'dark' 
                            ? '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 10px 30px -15px rgba(0, 0, 0, 0.5)'
                            : '0 25px 50px -12px rgba(0, 0, 0, 0.15), 0 10px 30px -15px rgba(0, 0, 0, 0.1)',
                        bgcolor: 'background.paper',
                        display: 'flex',
                        flexDirection: 'column'
                    }}
                >
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 4 }}>
                        <Avatar 
                            sx={{ 
                                width: 64, 
                                height: 64, 
                                bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(37, 99, 235, 0.2)' : '#eff6ff', 
                                color: (theme) => theme.palette.mode === 'dark' ? '#60a5fa' : '#2563eb',
                                mb: 2.5,
                                boxShadow: '0 4px 14px 0 rgba(37, 99, 235, 0.15)'
                            }}
                        >
                            <BusinessIcon fontSize="large" />
                        </Avatar>
                        <Typography component="h1" variant="h5" fontWeight="800" color="text.primary" gutterBottom>
                            EMS Portal
                        </Typography>
                        {/* <Typography variant="subtitle1" fontWeight="700" color="text.secondary" gutterBottom>
                            Welcome Back
                        </Typography> */}
                        {/* <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mt: 0.5 }}>
                            Please enter your credentials to access your page.
                        </Typography> */}
                    </Box>

                    {error && (
                        <Alert severity="error" sx={{ mb: 3, borderRadius: '12px' }}>
                            {error}
                        </Alert>
                    )}

                    <Box component="form" onSubmit={handleSubmit} noValidate>
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="username"
                            label="Username"
                            name="username"
                            autoComplete="username"
                            autoFocus
                            value={credentials.username}
                            onChange={handleChange}
                            disabled={loading}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <PersonOutlined color="action" />
                                    </InputAdornment>
                                ),
                                sx: { 
                                    borderRadius: '12px',
                                    bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : '#f8fafc',
                                    transition: 'background-color 0.2s',
                                    '&.Mui-focused': { bgcolor: 'background.paper' }
                                }
                            }}
                            sx={{ mb: 2 }}
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            name="password"
                            label="Password"
                            type={showPassword ? 'text' : 'password'}
                            id="password"
                            autoComplete="current-password"
                            value={credentials.password}
                            onChange={handleChange}
                            disabled={loading}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <LockOutlined color="action" />
                                    </InputAdornment>
                                ),
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            aria-label="toggle password visibility"
                                            onClick={() => setShowPassword(!showPassword)}
                                            edge="end"
                                        >
                                            {showPassword ? <VisibilityOff /> : <Visibility />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                                sx: { 
                                    borderRadius: '12px',
                                    bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : '#f8fafc',
                                    transition: 'background-color 0.2s',
                                    '&.Mui-focused': { bgcolor: 'background.paper' }
                                }
                            }}
                            sx={{ mb: 4 }}
                        />

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            disabled={loading}
                            startIcon={loading ? null : <LoginOutlined />}
                            sx={{
                                py: 1.5,
                                borderRadius: '12px',
                                textTransform: 'none',
                                fontSize: '1.05rem',
                                fontWeight: 700,
                                background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)',
                                boxShadow: '0 8px 20px rgba(37,99,235,0.25)',
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #1d4ed8 0%, #1e3a8a 100%)',
                                    boxShadow: '0 12px 28px rgba(37,99,235,0.35)',
                                    transform: 'translateY(-2px)'
                                },
                                transition: 'all 0.3s ease-in-out',
                                height: '56px'
                            }}
                        >
                            {loading ? <CircularProgress size={26} color="inherit" /> : 'Sign In to App'}
                        </Button>
                    </Box>
                </Paper>
            </Box>
        </Box>
    );
};

export default LoginPage;

