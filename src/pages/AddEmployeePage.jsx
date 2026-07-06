import React, { useState } from 'react';
import {
    Container,
    Typography,
    Box,
    Paper,
    Button,
    Snackbar,
    Alert,
    Fade,
    Zoom,
    useTheme
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';

import { createEmployee } from '../services/employeeService';
import EmployeeForm from '../components/EmployeeForm';

const AddEmployeePage = () => {
    const navigate = useNavigate();
    const theme = useTheme();
    const [loading, setLoading] = useState(false);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
    const [apiError, setApiError] = useState('');
    const [errors, setErrors] = useState({});

    const handleSubmit = async (formData) => {
        setApiError('');
        setErrors({});

        try {
            setLoading(true);
            const now = new Date();
            const localIso = new Date(now.getTime() - (now.getTimezoneOffset() * 60000)).toISOString().slice(0, -1);
            
            const employeePayload = { 
                ...formData, 
                salary: Number(formData.salary),
                createdAt: localIso,
                updatedAt: null
            };
            await createEmployee(employeePayload);
            setSnackbar({ open: true, message: 'Employee created successfully', severity: 'success' });
            
            setTimeout(() => {
                navigate('/');
            }, 1500);
        } catch (err) {
            console.error('Error creating employee:', err);
            if (err.response) {
                if (err.response.status === 400 && typeof err.response.data === 'object') {
                    setErrors(err.response.data.details || err.response.data);
                    setSnackbar({ open: true, message: 'Validation failed. Please check the form.', severity: 'error' });
                } else {
                    const errorMessage = err.response.data?.message || 'Failed to create employee.';
                    setApiError(errorMessage);
                    setSnackbar({ open: true, message: errorMessage, severity: 'error' });
                }
            } else {
                setApiError('Network error. Please try again.');
                setSnackbar({ open: true, message: 'Network error.', severity: 'error' });
            }
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setApiError('');
        setErrors({});
    };

    const handleCloseSnackbar = (event, reason) => {
        if (reason === 'clickaway') return;
        setSnackbar({ ...snackbar, open: false });
    };

    return (
        <Fade in={true} timeout={800}>
            <Box sx={{ minHeight: '100vh', pt: 4, pb: 10, background: theme.palette.mode === 'light' ? 'linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)' : theme.palette.background.default }}>
                <Container maxWidth="md">
                    {/* Header Section */}
                    <Box mb={5} display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={3}>
                        <Box display="flex" alignItems="center" gap={2}>
                            <Box sx={{ 
                                p: 1.5, 
                                borderRadius: 3, 
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                color: 'white',
                                display: 'flex',
                                boxShadow: '0 10px 20px rgba(118, 75, 162, 0.2)'
                            }}>
                                <PersonAddAlt1Icon fontSize="large" />
                            </Box>
                            <Box>
                                <Typography variant="h3" component="h1" fontWeight="900" sx={{
                                    background: 'linear-gradient(135deg, #2b5876 0%, #4e4376 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent'
                                }}>
                                    New Employee
                                </Typography>
                                <Typography variant="subtitle1" color="text.secondary" fontWeight="500">
                                    Join the team! Enter the details below.
                                </Typography>
                            </Box>
                        </Box>
                        <Button 
                            variant="outlined" 
                            startIcon={<ArrowBackIcon />}
                            onClick={() => navigate('/')}
                            sx={{ 
                                textTransform: 'none', 
                                borderRadius: '12px',
                                px: 3,
                                py: 1,
                                borderColor: 'rgba(0,0,0,0.1)',
                                color: 'text.primary',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    borderColor: 'primary.main',
                                    backgroundColor: 'rgba(25, 118, 210, 0.04)',
                                    transform: 'translateY(-2px)'
                                }
                            }}
                        >
                            Back to Directory
                        </Button>
                    </Box>

                    {apiError && (
                        <Zoom in={true}>
                            <Alert severity="error" sx={{ mb: 4, borderRadius: 3, boxShadow: '0 4px 12px rgba(211,47,47,0.1)' }}>
                                {apiError}
                            </Alert>
                        </Zoom>
                    )}

                    <Paper elevation={0} sx={{ 
                        p: { xs: 3, md: 5 }, 
                        borderRadius: 5, 
                        border: theme.palette.mode === 'light' ? '1px solid rgba(255,255,255,0.8)' : '1px solid rgba(255,255,255,0.1)',
                        background: theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 0.85)' : theme.palette.background.paper,
                        backdropFilter: 'blur(20px)',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.04)' 
                    }}>
                        <EmployeeForm
                            onSubmit={handleSubmit}
                            loading={loading}
                            isEdit={false}
                            externalErrors={errors}
                            onSecondaryAction={handleReset}
                        />
                    </Paper>

                    <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={handleCloseSnackbar} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
                        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%', borderRadius: 2, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                            {snackbar.message}
                        </Alert>
                    </Snackbar>
                </Container>
            </Box>
        </Fade>
    );
};

export default AddEmployeePage;