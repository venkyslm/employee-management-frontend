import React, { useState, useEffect } from 'react';
import {
    Container,
    Typography,
    Box,
    Paper,
    Button,
    Snackbar,
    Alert,
    Skeleton,
    Grid
} from '@mui/material';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

import { getEmployeeById, updateEmployee } from '../services/employeeService';
import EmployeeForm from '../components/EmployeeForm';

const EditEmployeePage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const [loading, setLoading] = useState(false);
    const [pageLoading, setPageLoading] = useState(true);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
    const [apiError, setApiError] = useState('');
    const [notFoundError, setNotFoundError] = useState(false);
    const [errors, setErrors] = useState({});

    const [employeeData, setEmployeeData] = useState(null);

    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                setPageLoading(true);
                const data = await getEmployeeById(id);
                setEmployeeData(data);
                // Artificial delay to show off the skeleton loader
                await new Promise(resolve => setTimeout(resolve, 800));
            } catch (err) {
                console.error('Error fetching employee:', err);
                if (err.response) {
                    if (err.response.status === 404) {
                        setNotFoundError(true);
                    } else if (err.response.status === 500) {
                        setApiError('Something went wrong. Please try again.');
                    } else {
                        const errorMsg = err.response.data?.message || err.message || 'Unknown error';
                        setApiError(`Failed to load employee details (ID: ${id}). Error: ${errorMsg}`);
                        setSnackbar({ open: true, message: 'Failed to fetch employee details.', severity: 'error' });
                    }
                } else {
                    setApiError('Network error. Please try again.');
                }
            } finally {
                setPageLoading(false);
            }
        };

        if (location.state && location.state.employee) {
            setEmployeeData(location.state.employee);
            setPageLoading(false);
        } else if (id) {
            fetchEmployee();
        }
    }, [id, location]);

    const handleSubmit = async (updatedFormData) => {
        setApiError('');
        setErrors({});

        try {
            setLoading(true);
            
            let hasChanges = false;
            
            // Strictly compare current form fields with original employeeData
            for (const key in updatedFormData) {
                let updatedVal = updatedFormData[key];
                let originalVal = employeeData[key];
                
                if (key === 'joiningDate' && originalVal) {
                    originalVal = originalVal.split('T')[0];
                }
                
                // Ensure proper type comparison for salary, and string comparison for everything else
                let val1 = key === 'salary' ? Number(updatedVal) : String(updatedVal || '').trim();
                let val2 = key === 'salary' ? Number(originalVal || 0) : String(originalVal || '').trim();
                
                if (val1 !== val2) {
                    hasChanges = true;
                    break;
                }
            }
            
            const now = new Date();
            const localIso = new Date(now.getTime() - (now.getTimezoneOffset() * 60000)).toISOString().slice(0, -1);

            const payload = {
                ...updatedFormData,
                createdAt: employeeData.createdAt || localIso,
                updatedAt: hasChanges ? localIso : (employeeData.updatedAt || null)
            };
            await updateEmployee(id, payload);
            setSnackbar({ open: true, message: 'Employee updated successfully', severity: 'success' });
            
            // Navigate after brief delay so user sees success message
            setTimeout(() => {
                navigate('/');
            }, 1500);
        } catch (err) {
            console.error('Error updating employee:', err);
            if (err.response) {
                if (err.response.status === 400 && typeof err.response.data === 'object') {
                    const validationErrors = err.response.data.details || err.response.data;
                    setErrors(validationErrors);
                    setSnackbar({ open: true, message: 'Validation failed. Please check the form.', severity: 'error' });
                } else if (err.response.status === 404) {
                    setNotFoundError(true);
                } else if (err.response.status === 500) {
                    setApiError('Something went wrong. Please try again.');
                } else {
                    const errorMessage = err.response.data?.message || 'Failed to update employee';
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

    const handleCancel = () => {
        navigate('/');
    };

    const handleCloseSnackbar = (event, reason) => {
        if (reason === 'clickaway') return;
        setSnackbar({ ...snackbar, open: false });
    };

    if (pageLoading) {
        return (
            <Container maxWidth="md" sx={{ mt: 4, mb: 6 }}>
                <Box mb={4} display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2}>
                    <Box>
                        <Skeleton variant="text" width={250} height={60} />
                        <Skeleton variant="text" width={200} height={30} />
                    </Box>
                    <Skeleton variant="rectangular" width={180} height={40} sx={{ borderRadius: 2 }} />
                </Box>
                <Paper elevation={0} sx={{ p: { xs: 3, md: 5 }, borderRadius: 3, border: '1px solid #f0f0f0' }}>
                    <Grid container spacing={3}>
                        <Grid item xs={12} sm={6}><Skeleton variant="rectangular" height={56} sx={{ borderRadius: 2 }} /></Grid>
                        <Grid item xs={12} sm={6}><Skeleton variant="rectangular" height={56} sx={{ borderRadius: 2 }} /></Grid>
                        <Grid item xs={12} sm={6}><Skeleton variant="rectangular" height={56} sx={{ borderRadius: 2 }} /></Grid>
                        <Grid item xs={12} sm={6}><Skeleton variant="rectangular" height={56} sx={{ borderRadius: 2 }} /></Grid>
                        <Grid item xs={12} sm={6}><Skeleton variant="rectangular" height={56} sx={{ borderRadius: 2 }} /></Grid>
                        <Grid item xs={12} sm={6}><Skeleton variant="rectangular" height={56} sx={{ borderRadius: 2 }} /></Grid>
                        <Grid item xs={12}><Skeleton variant="rectangular" height={56} sx={{ borderRadius: 2 }} /></Grid>
                        <Grid item xs={12} display="flex" gap={2} mt={2}>
                            <Skeleton variant="rectangular" width={120} height={48} sx={{ borderRadius: 2 }} />
                            <Skeleton variant="rectangular" width={120} height={48} sx={{ borderRadius: 2 }} />
                        </Grid>
                    </Grid>
                </Paper>
            </Container>
        );
    }

    if (notFoundError) {
        return (
            <Container maxWidth="md" sx={{ mt: 10 }}>
                <Alert 
                    severity="error" 
                    sx={{ borderRadius: 2 }}
                    action={
                        <Button color="inherit" size="small" onClick={() => navigate('/')}>
                            Back
                        </Button>
                    }
                >
                    Employee not found.
                </Alert>
            </Container>
        );
    }

    return (
        <Container maxWidth="md" sx={{ mt: 4, mb: 6 }}>
            <Box mb={4} display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2}>
                <Box>
                    <Typography variant="h4" component="h1" fontWeight="bold" color="text.primary" gutterBottom>
                        Edit Employee
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary">
                        Update the employee record.
                    </Typography>
                </Box>
                <Button 
                    variant="outlined" 
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate('/')}
                    sx={{ textTransform: 'none', borderRadius: 2 }}
                >
                    Back to Employees
                </Button>
            </Box>

            {apiError && (
                <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                    {apiError}
                </Alert>
            )}

            <Paper elevation={0} sx={{ p: { xs: 3, md: 5 }, borderRadius: 3, border: '1px solid #f0f0f0', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                <EmployeeForm
                    initialData={employeeData}
                    onSubmit={handleSubmit}
                    loading={loading}
                    isEdit={true}
                    externalErrors={errors}
                    onSecondaryAction={handleCancel}
                />
            </Paper>

            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Container>
    );
};

export default EditEmployeePage;