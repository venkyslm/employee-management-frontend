import React, { useState, useEffect } from 'react';
import {
    Container, Typography, Box, Button,
    Alert, Snackbar, Fade, useTheme
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DownloadIcon from '@mui/icons-material/Download';
import { useNavigate } from 'react-router-dom';
import { getEmployees, deleteEmployee, getEmployeeStats } from '../services/employeeService';
import DeleteConfirmationDialog from '../components/DeleteConfirmationDialog';
import authService from '../services/authService';
import { exportToCSV } from '../utils/exportUtils';

import EmployeeStatsCards from '../components/employee/EmployeeStatsCards';
import EmployeeFilters from '../components/employee/EmployeeFilters';
import EmployeeTable from '../components/employee/EmployeeTable';

const EmployeeListPage = () => {
    const navigate = useNavigate();
    const userRole = authService.getRole();
    const isAdmin = userRole === 'ADMIN';
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [totalElements, setTotalElements] = useState(0);
    const [error, setError] = useState('');
    const [size, setSize] = useState(5);

    // Stats State
    const [stats, setStats] = useState({
        totalEmployees: 0,
        activeEmployees: 0,
        inactiveEmployees: 0,
        departmentsCount: 0
    });

    // Delete State
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [employeeToDelete, setEmployeeToDelete] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

    // Filters State
    const [keyword, setKeyword] = useState('');
    const [filterDepartment, setFilterDepartment] = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    const [sort, setSort] = useState('employeeCode,asc');

    useEffect(() => {
        setPage(0);
    }, [keyword, filterDepartment, filterStatus, sort]);

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchEmployees(page, size);
        }, 600);

        return () => clearTimeout(delayDebounceFn);
    }, [keyword, filterDepartment, filterStatus, sort, page, size]);

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        try {
            const data = await getEmployeeStats();
            setStats(data);
        } catch (err) {
            console.error("Error fetching employee stats:", err);
        }
    };

    const fetchEmployees = async (currentPage, pageSize, customFilters = null) => {
        try {
            setLoading(true);
            const filters = customFilters || {
                keyword,
                department: filterDepartment,
                status: filterStatus,
                sort
            };
            const data = await getEmployees(currentPage, pageSize, filters);
            setEmployees(data.content || []);
            setTotalPages(data.totalPages || 0);
            setTotalElements(data.totalElements || (data.content ? data.content.length : 0));
            setError('');
        } catch (err) {
            console.error("Error fetching employees:", err);
            setError('Failed to fetch employees from the server.');
        } finally {
            setLoading(false);
        }
    };

    const handlePrevious = () => {
        if (page > 0) setPage(page - 1);
    };

    const handleNext = () => {
        if (page < totalPages - 1) setPage(page + 1);
    };

    const handleSizeChange = (e) => {
        setSize(e.target.value);
        setPage(0);
    };

    const handleReset = () => {
        setKeyword('');
        setFilterDepartment('');
        setFilterStatus('');
        setSort('employeeCode,asc');
        setPage(0);

        const resetFilters = {
            keyword: '',
            department: '',
            status: '',
            sort: 'employeeCode,asc'
        };
        fetchEmployees(0, size, resetFilters);
    };

    const handleOpenDeleteDialog = (id) => {
        setEmployeeToDelete(id);
        setDeleteDialogOpen(true);
    };

    const handleCloseDeleteDialog = () => {
        if (!isDeleting) {
            setDeleteDialogOpen(false);
            setEmployeeToDelete(null);
        }
    };

    const handleConfirmDelete = async () => {
        if (!employeeToDelete) return;

        try {
            setIsDeleting(true);
            await deleteEmployee(employeeToDelete);

            setSnackbar({ open: true, message: 'Employee deleted successfully', severity: 'success' });
            setDeleteDialogOpen(false);
            setEmployeeToDelete(null);

            // Also update stats when deleting
            loadStats();

            // Refresh employee list
            if (employees.length === 1 && page > 0) {
                setPage(page - 1);
            } else {
                fetchEmployees(page, size);
            }
        } catch (err) {
            console.error("Error deleting employee:", err);
            setSnackbar({ open: true, message: 'Failed to delete employee', severity: 'error' });
            setDeleteDialogOpen(false);
            setEmployeeToDelete(null);
        } finally {
            setIsDeleting(false);
        }
    };

    const handleCloseSnackbar = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }
        setSnackbar({ ...snackbar, open: false });
    };

    const handleExportCSV = () => {
        if (employees.length === 0) {
            setSnackbar({ open: true, message: 'No data to export', severity: 'warning' });
            return;
        }
        exportToCSV(employees, 'employees_export.csv');
    };

    const theme = useTheme();

    return (
        <Fade in={true} timeout={800}>
            <Box sx={{ minHeight: '100vh', pt: 4, pb: 10, background: theme.palette.mode === 'light' ? 'linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)' : theme.palette.background.default }}>
                <Container maxWidth="xl" sx={{ mb: 6 }}>
                    {/* Page Header */}
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 4,
                            mb: 5,
                            flexWrap: 'wrap'
                        }}
                    >
                        <Box sx={{ flexGrow: 1 }}>
                            <Typography variant="h3" fontWeight="900" sx={{
                                background: 'linear-gradient(135deg, #2b5876 0%, #4e4376 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent'
                            }}>
                                Employee Directory
                            </Typography>

                            <Typography
                                variant="subtitle1"
                                color="text.secondary"
                                fontWeight="500"
                                sx={{ mt: 1 }}
                            >
                                Manage employee records, departments and workforce information.
                            </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                            <Button
                                variant="outlined"
                                startIcon={<DownloadIcon />}
                                onClick={handleExportCSV}
                                sx={{
                                    textTransform: 'none',
                                    borderRadius: '12px',
                                    px: 3,
                                    py: 1.5,
                                    fontWeight: 'bold',
                                    borderColor: '#667eea',
                                    color: theme.palette.mode === 'light' ? '#667eea' : '#90caf9',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        backgroundColor: 'rgba(102, 126, 234, 0.1)',
                                        borderColor: '#764ba2'
                                    }
                                }}
                            >
                                Export CSV
                            </Button>
                            <Button
                                variant="contained"
                                startIcon={<AddIcon />}
                                onClick={() => navigate('/add-employee')}
                                sx={{
                                    textTransform: 'none',
                                    borderRadius: '12px',
                                    px: 4,
                                    py: 1.5,
                                    fontWeight: 'bold',
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    boxShadow: '0 8px 16px rgba(118, 75, 162, 0.3)',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        transform: 'translateY(-2px)',
                                        boxShadow: '0 12px 20px rgba(118, 75, 162, 0.4)'
                                    }
                                }}
                            >
                                Add Employee
                            </Button>
                        </Box>
                    </Box>

                    {/* Error Alert */}
                    {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

                    {/* Summary Cards */}
                    <EmployeeStatsCards stats={stats} />

                    {/* Search & Filters */}
                    <EmployeeFilters
                        keyword={keyword}
                        setKeyword={setKeyword}
                        filterDepartment={filterDepartment}
                        setFilterDepartment={setFilterDepartment}
                        filterStatus={filterStatus}
                        setFilterStatus={setFilterStatus}
                        sort={sort}
                        setSort={setSort}
                        onReset={handleReset}
                    />

                    {/* Employee Table */}
                    <EmployeeTable
                        employees={employees}
                        loading={loading}
                        isAdmin={isAdmin}
                        page={page}
                        totalPages={totalPages}
                        totalElements={totalElements}
                        size={size}
                        onSizeChange={handleSizeChange}
                        onPrevious={handlePrevious}
                        onNext={handleNext}
                        onView={(id) => navigate(`/employee/view/${id}`)}
                        onEdit={(id) => navigate(`/edit-employee/${id}`)}
                        onDelete={handleOpenDeleteDialog}
                    />

                    <DeleteConfirmationDialog
                        open={deleteDialogOpen}
                        onClose={handleCloseDeleteDialog}
                        onConfirm={handleConfirmDelete}
                        loading={isDeleting}
                        title="Delete Employee"
                        content="Are you sure you want to delete this employee? This action cannot be undone."
                    />

                    <Snackbar
                        open={snackbar.open}
                        autoHideDuration={6000}
                        onClose={handleCloseSnackbar}
                        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                    >
                        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%', borderRadius: 2, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                            {snackbar.message}
                        </Alert>
                    </Snackbar>
                </Container>
            </Box>
        </Fade>
    );
};

export default EmployeeListPage;
