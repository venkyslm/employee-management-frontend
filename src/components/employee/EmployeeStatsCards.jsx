import React from 'react';
import { Grid, Card, CardContent, Box, Typography, useTheme } from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import PersonIcon from '@mui/icons-material/Person';
import PersonOffIcon from '@mui/icons-material/PersonOff';
import BusinessIcon from '@mui/icons-material/Business';

const EmployeeStatsCards = ({ stats }) => {
    const theme = useTheme();
    const isLight = theme.palette.mode === 'light';
    const cardBg = isLight ? 'rgba(255, 255, 255, 0.85)' : theme.palette.background.paper;
    const cardBorder = isLight ? '1px solid rgba(255,255,255,0.8)' : '1px solid rgba(255,255,255,0.1)';

    return (
        <Grid container spacing={3} sx={{ mb: 5 }}>
            <Grid item xs={12} sm={6} md={3}>
                <Card sx={{ borderRadius: 4, background: cardBg, backdropFilter: 'blur(20px)', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', border: cardBorder }}>
                    <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: 2, p: 3 }}>
                        <Box sx={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', p: 1.5, borderRadius: 3, mr: 2, color: 'white', boxShadow: '0 8px 16px rgba(79, 172, 254, 0.3)' }}>
                            <PeopleIcon fontSize="large" />
                        </Box>
                        <Box>
                            <Typography variant="h4" fontWeight="800" color="text.primary" lineHeight={1}>{stats.totalEmployees}</Typography>
                            <Typography variant="body2" color="text.secondary" fontWeight="500" sx={{ mt: 0.5 }}>Total Employees</Typography>
                        </Box>
                    </CardContent>
                </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
                <Card sx={{ borderRadius: 4, background: cardBg, backdropFilter: 'blur(20px)', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', border: cardBorder }}>
                    <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: 2, p: 3 }}>
                        <Box sx={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', p: 1.5, borderRadius: 3, mr: 2, color: 'white', boxShadow: '0 8px 16px rgba(67, 233, 123, 0.3)' }}>
                            <PersonIcon fontSize="large" />
                        </Box>
                        <Box>
                            <Typography variant="h4" fontWeight="800" color="text.primary" lineHeight={1}>{stats.activeEmployees}</Typography>
                            <Typography variant="body2" color="text.secondary" fontWeight="500" sx={{ mt: 0.5 }}>Active Employees</Typography>
                        </Box>
                    </CardContent>
                </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
                <Card sx={{ borderRadius: 4, background: cardBg, backdropFilter: 'blur(20px)', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', border: cardBorder }}>
                    <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: 2, p: 3 }}>
                        <Box sx={{ background: 'linear-gradient(135deg, #ff0844 0%, #ffb199 100%)', p: 1.5, borderRadius: 3, mr: 2, color: 'white', boxShadow: '0 8px 16px rgba(255, 8, 68, 0.3)' }}>
                            <PersonOffIcon fontSize="large" />
                        </Box>
                        <Box>
                            <Typography variant="h4" fontWeight="800" color="text.primary" lineHeight={1}>{stats.inactiveEmployees}</Typography>
                            <Typography variant="body2" color="text.secondary" fontWeight="500" sx={{ mt: 0.5 }}>Inactive Employees</Typography>
                        </Box>
                    </CardContent>
                </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
                <Card sx={{ borderRadius: 4, background: cardBg, backdropFilter: 'blur(20px)', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', border: cardBorder }}>
                    <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: 2, p: 3 }}>
                        <Box sx={{ background: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)', p: 1.5, borderRadius: 3, mr: 2, color: 'white', boxShadow: '0 8px 16px rgba(246, 211, 101, 0.3)' }}>
                            <BusinessIcon fontSize="large" />
                        </Box>
                        <Box>
                            <Typography variant="h4" fontWeight="800" color="text.primary" lineHeight={1}>{stats.departmentsCount}</Typography>
                            <Typography variant="body2" color="text.secondary" fontWeight="500" sx={{ mt: 0.5 }}>Departments Count</Typography>
                        </Box>
                    </CardContent>
                </Card>
            </Grid>
        </Grid>
    );
};

export default EmployeeStatsCards;
