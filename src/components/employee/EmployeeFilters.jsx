import React from 'react';
import { Box, TextField, InputAdornment, MenuItem, Stack, Button, Tooltip, Paper, useTheme } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import RefreshIcon from '@mui/icons-material/Refresh';

const EmployeeFilters = ({
    keyword,
    setKeyword,
    filterDepartment,
    setFilterDepartment,
    filterStatus,
    setFilterStatus,
    sort,
    setSort,
    onReset
}) => {
    const theme = useTheme();
    return (
        <Paper sx={{ mt: 2, p: 2.5, mb: 4, borderRadius: 4, background: theme.palette.mode === 'light' ? '#ffffff' : theme.palette.background.paper, boxShadow: '0 8px 32px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.04)' }}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center' }}>
                <Box sx={{ flexGrow: 1, flexBasis: { xs: '100%', md: '250px' } }}>
                    <TextField
                        fullWidth
                        placeholder="Search employee..."
                        variant="outlined"
                        size="small"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        InputProps={{
                            startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: 'text.secondary' }} fontSize="small" /></InputAdornment>,
                            sx: { borderRadius: 3, bgcolor: '#ffffff', '& fieldset': { borderColor: '#e0e0e0', borderWidth: '1px' }, '&:hover fieldset': { borderColor: '#bdbdbd' }, '&.Mui-focused fieldset': { borderColor: '#2b5876' } }
                        }}
                    />
                </Box>
                <Box sx={{ flexBasis: { xs: 'calc(50% - 8px)', sm: 'calc(33% - 11px)', md: '160px' }, flexGrow: 0 }}>
                    <TextField
                        fullWidth
                        select
                        label="Department"
                        variant="outlined"
                        size="small"
                        value={filterDepartment}
                        onChange={(e) => setFilterDepartment(e.target.value)}
                        InputProps={{ sx: { borderRadius: 3, bgcolor: '#ffffff', '& fieldset': { borderColor: '#e0e0e0' }, '&:hover fieldset': { borderColor: '#bdbdbd' }, '&.Mui-focused fieldset': { borderColor: '#2b5876' } } }}
                    >
                        <MenuItem value="">All</MenuItem>
                        <MenuItem value="IT">IT</MenuItem>
                        <MenuItem value="HR">HR</MenuItem>
                        <MenuItem value="Finance">Finance</MenuItem>
                        <MenuItem value="Testing">Testing</MenuItem>
                    </TextField>
                </Box>
                <Box sx={{ flexBasis: { xs: 'calc(50% - 8px)', sm: 'calc(33% - 11px)', md: '140px' }, flexGrow: 0 }}>
                    <TextField
                        fullWidth
                        select
                        label="Status"
                        variant="outlined"
                        size="small"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        InputProps={{ sx: { borderRadius: 3, bgcolor: '#ffffff', '& fieldset': { borderColor: '#e0e0e0' }, '&:hover fieldset': { borderColor: '#bdbdbd' }, '&.Mui-focused fieldset': { borderColor: '#2b5876' } } }}
                    >
                        <MenuItem value="">All</MenuItem>
                        <MenuItem value="ACTIVE">ACTIVE</MenuItem>
                        <MenuItem value="INACTIVE">INACTIVE</MenuItem>
                    </TextField>
                </Box>
                <Box sx={{ flexBasis: { xs: '100%', sm: 'calc(33% - 11px)', md: '180px' }, flexGrow: 0 }}>
                    <TextField
                        fullWidth
                        select
                        label="Sort By"
                        variant="outlined"
                        size="small"
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                        InputProps={{ sx: { borderRadius: 3, bgcolor: '#ffffff', '& fieldset': { borderColor: '#e0e0e0' }, '&:hover fieldset': { borderColor: '#bdbdbd' }, '&.Mui-focused fieldset': { borderColor: '#2b5876' } } }}
                    >
                        <MenuItem value="employeeCode,asc">Default</MenuItem>
                        <MenuItem value="firstName,asc">Name A-Z</MenuItem>
                        <MenuItem value="firstName,desc">Name Z-A</MenuItem>
                        <MenuItem value="salary,asc">Salary ↑</MenuItem>
                        <MenuItem value="salary,desc">Salary ↓</MenuItem>
                        <MenuItem value="joiningDate,desc">Newest</MenuItem>
                        <MenuItem value="joiningDate,asc">Oldest</MenuItem>
                    </TextField>
                </Box>
                <Box sx={{ flexBasis: { xs: '100%', md: '140px' }, flexGrow: 0 }}>
                    <Button variant="outlined" fullWidth onClick={onReset} startIcon={<RefreshIcon />} sx={{ 
                        height: '40px',
                        textTransform: 'none',
                        borderRadius: 3,
                        fontWeight: '600',
                        borderColor: '#e0e0e0',
                        color: 'text.secondary',
                        '&:hover': {
                            backgroundColor: '#f5f5f5',
                            borderColor: '#bdbdbd',
                            transform: 'translateY(-1px)'
                        },
                        transition: 'all 0.2s ease-in-out'
                    }}>
                        Reset
                    </Button>
                </Box>
            </Box>
        </Paper>
    );
};

export default EmployeeFilters;
