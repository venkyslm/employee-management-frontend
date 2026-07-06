import React from 'react';
import { 
    TableContainer, 
    Table, 
    TableHead, 
    TableRow, 
    TableCell, 
    TableBody, 
    Typography, 
    Tooltip, 
    Chip, 
    Stack, 
    IconButton, 
    Box, 
    CircularProgress, 
    LinearProgress,
    Button, 
    TextField, 
    MenuItem,
    Paper,
    useTheme
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import InboxIcon from '@mui/icons-material/Inbox';

const EmployeeTable = ({ 
    employees, 
    loading, 
    isAdmin, 
    page, 
    totalPages, 
    totalElements, 
    size, 
    onSizeChange, 
    onPrevious, 
    onNext, 
    onView, 
    onEdit, 
    onDelete 
}) => {
    const theme = useTheme();
    const isLight = theme.palette.mode === 'light';

    return (
        <Paper sx={{ borderRadius: 4, background: isLight ? 'rgba(255, 255, 255, 0.85)' : theme.palette.background.paper, backdropFilter: 'blur(20px)', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', border: isLight ? '1px solid rgba(255,255,255,0.8)' : '1px solid rgba(255,255,255,0.1)' }}>
            <TableContainer sx={{ maxHeight: 600, position: 'relative' }}>
                {loading && (
                    <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 }}>
                        <LinearProgress color="primary" />
                    </Box>
                )}
                
                {!loading && employees.length === 0 ? (
                    <Box display="flex" flexDirection="column" justifyContent="center" alignItems="center" minHeight="400px" color="text.secondary">
                        <InboxIcon sx={{ fontSize: 60, color: '#e0e0e0', mb: 2 }} />
                        <Typography variant="h6" fontWeight="medium">
                            No Employees Found
                        </Typography>
                        <Typography variant="body2">
                            There are no records to display at the moment.
                        </Typography>
                    </Box>
                ) : (
                    <Table stickyHeader sx={{ minWidth: 1000, opacity: loading ? 0.6 : 1, transition: 'opacity 0.2s' }} aria-label="employee data table">
                        <TableHead>
                            <TableRow>
                                <TableCell sx={{ fontWeight: 'bold', backgroundColor: isLight ? 'rgba(248, 249, 250, 0.9)' : 'rgba(0,0,0,0.2)', backdropFilter: 'blur(10px)', color: theme.palette.text.primary }}>Code</TableCell>
                                <TableCell sx={{ fontWeight: 'bold', backgroundColor: isLight ? 'rgba(248, 249, 250, 0.9)' : 'rgba(0,0,0,0.2)', backdropFilter: 'blur(10px)', color: theme.palette.text.primary }}>Employee Name</TableCell>
                                <TableCell sx={{ fontWeight: 'bold', backgroundColor: isLight ? 'rgba(248, 249, 250, 0.9)' : 'rgba(0,0,0,0.2)', backdropFilter: 'blur(10px)', color: theme.palette.text.primary }}>Email</TableCell>
                                <TableCell sx={{ fontWeight: 'bold', backgroundColor: isLight ? 'rgba(248, 249, 250, 0.9)' : 'rgba(0,0,0,0.2)', backdropFilter: 'blur(10px)', color: theme.palette.text.primary }}>Phone</TableCell>
                                <TableCell sx={{ fontWeight: 'bold', backgroundColor: isLight ? 'rgba(248, 249, 250, 0.9)' : 'rgba(0,0,0,0.2)', backdropFilter: 'blur(10px)', color: theme.palette.text.primary }}>Department</TableCell>
                                <TableCell sx={{ fontWeight: 'bold', backgroundColor: isLight ? 'rgba(248, 249, 250, 0.9)' : 'rgba(0,0,0,0.2)', backdropFilter: 'blur(10px)', color: theme.palette.text.primary }}>Designation</TableCell>
                                <TableCell sx={{ fontWeight: 'bold', backgroundColor: isLight ? 'rgba(248, 249, 250, 0.9)' : 'rgba(0,0,0,0.2)', backdropFilter: 'blur(10px)', color: theme.palette.text.primary }}>Salary</TableCell>
                                <TableCell sx={{ fontWeight: 'bold', backgroundColor: isLight ? 'rgba(248, 249, 250, 0.9)' : 'rgba(0,0,0,0.2)', backdropFilter: 'blur(10px)', color: theme.palette.text.primary }}>Joining Date</TableCell>
                                <TableCell sx={{ fontWeight: 'bold', backgroundColor: isLight ? 'rgba(248, 249, 250, 0.9)' : 'rgba(0,0,0,0.2)', backdropFilter: 'blur(10px)', color: theme.palette.text.primary }}>Status</TableCell>
                                <TableCell sx={{ fontWeight: 'bold', backgroundColor: isLight ? 'rgba(248, 249, 250, 0.9)' : 'rgba(0,0,0,0.2)', backdropFilter: 'blur(10px)', color: theme.palette.text.primary, textAlign: 'center' }}>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {employees.map((employee, index) => (
                                <TableRow
                                    key={employee.id || index}
                                    hover
                                    sx={{
                                        backgroundColor: 'transparent',
                                        '&:last-child td, &:last-child th': { border: 0 },
                                        transition: 'background-color 0.2s',
                                    }}
                                >
                                    <TableCell sx={{ whiteSpace: 'nowrap' }}>
                                        <Typography variant="body2" fontWeight="medium">{employee.employeeCode}</Typography>
                                    </TableCell>
                                    <TableCell sx={{ whiteSpace: 'nowrap' }}>
                                        <Typography variant="body2" fontWeight="bold" color="primary.main">
                                            {`${employee.firstName} ${employee.lastName}`}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Tooltip title={employee.email || ''} placement="top">
                                            <Typography variant="body2" sx={{ maxWidth: 150, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                {employee.email}
                                            </Typography>
                                        </Tooltip>
                                    </TableCell>
                                    <TableCell sx={{ whiteSpace: 'nowrap' }}>
                                        <Typography variant="body2">{employee.phone}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Chip label={employee.department || 'N/A'} size="small" variant="outlined" sx={{ borderRadius: 1.5, borderColor: 'rgba(0,0,0,0.1)' }} />
                                    </TableCell>
                                    <TableCell sx={{ whiteSpace: 'nowrap' }}>
                                        <Typography variant="body2">{employee.designation}</Typography>
                                    </TableCell>
                                    <TableCell sx={{ whiteSpace: 'nowrap' }}>
                                        <Typography variant="body2" fontWeight="500">₹{employee.salary?.toLocaleString('en-IN')}</Typography>
                                    </TableCell>
                                    <TableCell sx={{ whiteSpace: 'nowrap' }}>
                                        <Typography variant="body2">{employee.joiningDate}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={employee.status}
                                            size="small"
                                            color={employee.status === 'ACTIVE' ? 'success' : 'default'}
                                            sx={{ 
                                                fontWeight: 'bold', 
                                                borderRadius: 1.5,
                                                ...(employee.status === 'ACTIVE' && {
                                                    backgroundColor: 'rgba(46, 125, 50, 0.1)',
                                                    color: '#2e7d32'
                                                })
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell align="center">
                                        <Stack direction="row" spacing={1} justifyContent="center">
                                            <Tooltip title="View Details">
                                                <IconButton size="small" color="info" onClick={() => onView(employee.id)}
                                                    sx={{ bgcolor: 'rgba(2, 136, 209, 0.05)', '&:hover': { bgcolor: 'rgba(2, 136, 209, 0.1)' } }}>
                                                    <VisibilityIcon fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                            {isAdmin && (
                                                <>
                                                    <Tooltip title="Edit">
                                                        <IconButton size="small" color="secondary" onClick={() => onEdit(employee.id)}
                                                            sx={{ bgcolor: 'rgba(156, 39, 176, 0.05)', '&:hover': { bgcolor: 'rgba(156, 39, 176, 0.1)' } }}>
                                                            <EditIcon fontSize="small" />
                                                        </IconButton>
                                                    </Tooltip>
                                                    <Tooltip title="Delete">
                                                        <IconButton size="small" color="error" onClick={() => onDelete(employee.id)}
                                                            sx={{ bgcolor: 'rgba(211, 47, 47, 0.05)', '&:hover': { bgcolor: 'rgba(211, 47, 47, 0.1)' } }}>
                                                            <DeleteIcon fontSize="small" />
                                                        </IconButton>
                                                    </Tooltip>
                                                </>
                                            )}
                                        </Stack>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}
            </TableContainer>
            
            {/* Pagination Controls */}
            {employees.length > 0 && (
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 3, borderTop: '1px solid rgba(0,0,0,0.05)', flexWrap: 'wrap', gap: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
                        <Typography variant="body2" color="text.secondary">
                            Page {page + 1} of {totalPages === 0 ? 1 : totalPages} | Total Records: {totalElements}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body2" color="text.secondary">Rows per page:</Typography>
                            <TextField
                                select
                                size="small"
                                value={size}
                                onChange={onSizeChange}
                                variant="outlined"
                                sx={{ 
                                    minWidth: '70px',
                                    '& .MuiInputBase-root': { borderRadius: 2, height: '32px' }
                                }}
                            >
                                <MenuItem value={5}>5</MenuItem>
                                <MenuItem value={10}>10</MenuItem>
                                <MenuItem value={25}>25</MenuItem>
                                <MenuItem value={50}>50</MenuItem>
                            </TextField>
                        </Box>
                    </Box>
                    <Box>
                        <Button 
                            variant="outlined" 
                            disabled={page === 0} 
                            onClick={onPrevious} 
                            sx={{ mr: 1, borderRadius: 2, textTransform: 'none' }}
                        >
                            Previous
                        </Button>
                        <Button 
                            variant="outlined" 
                            disabled={page >= totalPages - 1} 
                            onClick={onNext}
                            sx={{ borderRadius: 2, textTransform: 'none' }}
                        >
                            Next
                        </Button>
                    </Box>
                </Box>
            )}
        </Paper>
    );
};

export default EmployeeTable;
