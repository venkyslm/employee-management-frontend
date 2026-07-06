import React, { useState, useEffect } from 'react';
import {
    Container,
    Typography,
    Box,
    Paper,
    Grid,
    Button,
    CircularProgress,
    Alert,
    Fade,
    Divider,
    Avatar,
    Chip,
    useTheme,
    Skeleton
} from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import PersonIcon from '@mui/icons-material/Person';
import BadgeIcon from '@mui/icons-material/Badge';
import WorkIcon from '@mui/icons-material/Work';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import DateRangeIcon from '@mui/icons-material/DateRange';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';

import { getEmployeeById } from '../services/employeeService';

const ViewEmployeePage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const theme = useTheme();
    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                setLoading(true);
                const data = await getEmployeeById(id);
                setEmployee(data);
                // Artificial delay to show off the skeleton loader
                await new Promise(resolve => setTimeout(resolve, 800));
            } catch (err) {
                console.error('Error fetching employee:', err);
                if (err.response && err.response.status === 404) {
                    setError('Employee not found.');
                } else {
                    setError('Failed to load employee details. Please try again.');
                }
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchEmployee();
        }
    }, [id]);

    if (loading) {
        return (
            <Box sx={{ minHeight: '100vh', pt: 4, pb: 10, background: theme.palette.mode === 'light' ? 'linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)' : theme.palette.background.default }}>
                <Container maxWidth="md">
                    <Box mb={5} display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={3}>
                        <Box display="flex" alignItems="center" gap={2}>
                            <Skeleton variant="rounded" width={56} height={56} sx={{ borderRadius: 3 }} />
                            <Box>
                                <Skeleton variant="text" width={250} height={50} />
                                <Skeleton variant="text" width={200} height={30} />
                            </Box>
                        </Box>
                        <Box display="flex" gap={2}>
                            <Skeleton variant="rounded" width={100} height={40} sx={{ borderRadius: 3 }} />
                            <Skeleton variant="rounded" width={140} height={40} sx={{ borderRadius: 3 }} />
                        </Box>
                    </Box>
                    <Paper elevation={0} sx={{ p: { xs: 3, md: 5 }, borderRadius: 5, border: theme.palette.mode === 'light' ? '1px solid rgba(255,255,255,0.8)' : '1px solid rgba(255,255,255,0.1)', background: theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 0.85)' : theme.palette.background.paper }}>
                        <Box display="flex" alignItems="center" gap={4} mb={5} flexWrap="wrap">
                            <Skeleton variant="circular" width={100} height={100} />
                            <Box flexGrow={1}>
                                <Skeleton variant="text" width={300} height={50} />
                                <Box display="flex" gap={2} mt={1}>
                                    <Skeleton variant="rounded" width={120} height={32} sx={{ borderRadius: 2 }} />
                                    <Skeleton variant="rounded" width={100} height={32} sx={{ borderRadius: 2 }} />
                                </Box>
                            </Box>
                        </Box>
                        <Divider sx={{ my: 4, opacity: 0.6 }} />
                        <Grid container spacing={4}>
                            <Grid item xs={12} md={6}>
                                <Skeleton variant="text" width={200} height={40} sx={{ mb: 3 }} />
                                <Box display="flex" flexDirection="column" gap={3}>
                                    <Box display="flex" gap={2}><Skeleton variant="rounded" width={40} height={40} sx={{ borderRadius: 2 }} /><Box><Skeleton variant="text" width={120} height={20} /><Skeleton variant="text" width={180} height={30} /></Box></Box>
                                    <Box display="flex" gap={2}><Skeleton variant="rounded" width={40} height={40} sx={{ borderRadius: 2 }} /><Box><Skeleton variant="text" width={120} height={20} /><Skeleton variant="text" width={180} height={30} /></Box></Box>
                                </Box>
                            </Grid>
                            <Grid item xs={12} md={6}>
                                <Skeleton variant="text" width={200} height={40} sx={{ mb: 3 }} />
                                <Box display="flex" flexDirection="column" gap={3}>
                                    <Box display="flex" gap={2}><Skeleton variant="rounded" width={40} height={40} sx={{ borderRadius: 2 }} /><Box><Skeleton variant="text" width={120} height={20} /><Skeleton variant="text" width={180} height={30} /></Box></Box>
                                    <Box display="flex" gap={2}><Skeleton variant="rounded" width={40} height={40} sx={{ borderRadius: 2 }} /><Box><Skeleton variant="text" width={120} height={20} /><Skeleton variant="text" width={180} height={30} /></Box></Box>
                                    <Box display="flex" gap={2}><Skeleton variant="rounded" width={40} height={40} sx={{ borderRadius: 2 }} /><Box><Skeleton variant="text" width={120} height={20} /><Skeleton variant="text" width={180} height={30} /></Box></Box>
                                </Box>
                            </Grid>
                        </Grid>
                    </Paper>
                </Container>
            </Box>
        );
    }

    if (error || !employee) {
        return (
            <Container maxWidth="md" sx={{ mt: 10 }}>
                <Alert 
                    severity="error" 
                    sx={{ borderRadius: 3, p: 3, fontSize: '1.1rem', boxShadow: '0 4px 20px rgba(211,47,47,0.1)' }}
                    action={
                        <Button color="inherit" onClick={() => navigate('/')}>
                            Go Back
                        </Button>
                    }
                >
                    {error || 'Employee not found.'}
                </Alert>
            </Container>
        );
    }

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
                                <PersonIcon fontSize="large" />
                            </Box>
                            <Box>
                                <Typography variant="h3" component="h1" fontWeight="900" sx={{
                                    background: 'linear-gradient(135deg, #2b5876 0%, #4e4376 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent'
                                }}>
                                    Employee Profile
                                </Typography>
                                <Typography variant="subtitle1" color="text.secondary" fontWeight="500">
                                    Detailed view of {employee.firstName} {employee.lastName}
                                </Typography>
                            </Box>
                        </Box>
                        <Box display="flex" gap={2}>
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
                                Back
                            </Button>
                            <Button 
                                variant="contained" 
                                startIcon={<EditIcon />}
                                onClick={() => navigate(`/edit-employee/${employee.id}`, { state: { employee } })}
                                sx={{ 
                                    textTransform: 'none', 
                                    borderRadius: '12px',
                                    px: 3,
                                    py: 1,
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    boxShadow: '0 8px 16px rgba(118, 75, 162, 0.3)',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        transform: 'translateY(-2px)',
                                        boxShadow: '0 12px 20px rgba(118, 75, 162, 0.4)'
                                    }
                                }}
                            >
                                Edit Profile
                            </Button>
                        </Box>
                    </Box>

                    <Paper elevation={0} sx={{ 
                        p: { xs: 3, md: 5 }, 
                        borderRadius: 5, 
                        border: theme.palette.mode === 'light' ? '1px solid rgba(255,255,255,0.8)' : '1px solid rgba(255,255,255,0.1)',
                        background: theme.palette.mode === 'light' ? 'rgba(255, 255, 255, 0.85)' : theme.palette.background.paper,
                        backdropFilter: 'blur(20px)',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.04)' 
                    }}>
                        
                        {/* Profile Header Block */}
                        <Box display="flex" alignItems="center" gap={4} mb={5} flexWrap="wrap">
                            <Avatar 
                                sx={{ 
                                    width: 100, 
                                    height: 100, 
                                    fontSize: '2.5rem',
                                    background: 'linear-gradient(135deg, #2b5876 0%, #4e4376 100%)',
                                    boxShadow: '0 8px 24px rgba(78, 67, 118, 0.3)'
                                }}
                            >
                                {employee.firstName.charAt(0)}{employee.lastName.charAt(0)}
                            </Avatar>
                            <Box flexGrow={1}>
                                <Typography variant="h4" fontWeight="800" color="text.primary" gutterBottom>
                                    {employee.firstName} {employee.lastName}
                                </Typography>
                                <Box display="flex" gap={2} flexWrap="wrap">
                                    <Chip 
                                        icon={<BadgeIcon fontSize="small" />} 
                                        label={`Code: ${employee.employeeCode}`} 
                                        variant="outlined"
                                        color="primary"
                                        sx={{ borderRadius: 2, fontWeight: 600 }}
                                    />
                                    <Chip 
                                        label={employee.status} 
                                        sx={{ 
                                            borderRadius: 2, 
                                            fontWeight: 'bold',
                                            backgroundColor: employee.status === 'ACTIVE' ? 'rgba(46, 125, 50, 0.1)' : 'rgba(211, 47, 47, 0.1)',
                                            color: employee.status === 'ACTIVE' ? '#2e7d32' : '#d32f2f'
                                        }} 
                                    />
                                </Box>
                            </Box>
                        </Box>

                        <Divider sx={{ my: 4, opacity: 0.6 }} />

                        {/* Information Grid */}
                        <Grid container spacing={4}>
                            <Grid item xs={12} md={6}>
                                <Typography variant="h6" fontWeight="700" color="primary.main" mb={3} display="flex" alignItems="center" gap={1}>
                                    <PersonIcon /> Contact Information
                                </Typography>
                                <Box display="flex" flexDirection="column" gap={3}>
                                    <Box display="flex" alignItems="flex-start" gap={2}>
                                        <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'rgba(0,0,0,0.04)', color: 'text.secondary' }}><EmailIcon /></Box>
                                        <Box>
                                            <Typography variant="body2" color="text.secondary" fontWeight="600" textTransform="uppercase" letterSpacing={1}>Email Address</Typography>
                                            <Typography variant="body1" fontWeight="500" color="text.primary">{employee.email}</Typography>
                                        </Box>
                                    </Box>
                                    <Box display="flex" alignItems="flex-start" gap={2}>
                                        <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'rgba(0,0,0,0.04)', color: 'text.secondary' }}><PhoneIcon /></Box>
                                        <Box>
                                            <Typography variant="body2" color="text.secondary" fontWeight="600" textTransform="uppercase" letterSpacing={1}>Phone Number</Typography>
                                            <Typography variant="body1" fontWeight="500" color="text.primary">{employee.phone || 'N/A'}</Typography>
                                        </Box>
                                    </Box>
                                </Box>
                            </Grid>

                            <Grid item xs={12} md={6}>
                                <Typography variant="h6" fontWeight="700" color="secondary.main" mb={3} display="flex" alignItems="center" gap={1}>
                                    <WorkIcon /> Professional Details
                                </Typography>
                                <Box display="flex" flexDirection="column" gap={3}>
                                    <Box display="flex" alignItems="flex-start" gap={2}>
                                        <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'rgba(0,0,0,0.04)', color: 'text.secondary' }}><WorkIcon /></Box>
                                        <Box>
                                            <Typography variant="body2" color="text.secondary" fontWeight="600" textTransform="uppercase" letterSpacing={1}>Department & Role</Typography>
                                            <Typography variant="body1" fontWeight="500" color="text.primary">{employee.designation} • {employee.department}</Typography>
                                        </Box>
                                    </Box>
                                    <Box display="flex" alignItems="flex-start" gap={2}>
                                        <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'rgba(0,0,0,0.04)', color: 'text.secondary' }}><DateRangeIcon /></Box>
                                        <Box>
                                            <Typography variant="body2" color="text.secondary" fontWeight="600" textTransform="uppercase" letterSpacing={1}>Joining Date</Typography>
                                            <Typography variant="body1" fontWeight="500" color="text.primary">
                                                {employee.joiningDate ? new Date(employee.joiningDate).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A'}
                                            </Typography>
                                        </Box>
                                    </Box>
                                    <Box display="flex" alignItems="flex-start" gap={2}>
                                        <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'rgba(0,0,0,0.04)', color: 'text.secondary' }}><AccountBalanceWalletIcon /></Box>
                                        <Box>
                                            <Typography variant="body2" color="text.secondary" fontWeight="600" textTransform="uppercase" letterSpacing={1}>Salary</Typography>
                                            <Typography variant="body1" fontWeight="500" color="text.primary">
                                                ₹ {Number(employee.salary).toLocaleString('en-IN')}
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Box>
                            </Grid>
                        </Grid>
                    </Paper>
                </Container>
            </Box>
        </Fade>
    );
};

export default ViewEmployeePage;