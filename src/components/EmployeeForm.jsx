import React, { useState, useEffect } from 'react';
import {
    Box,
    TextField,
    MenuItem,
    Button,
    CircularProgress,
    Divider,
    Typography,
    InputAdornment
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import CancelIcon from '@mui/icons-material/Cancel';
import BadgeIcon from '@mui/icons-material/Badge';
import WorkIcon from '@mui/icons-material/Work';

const initialFormState = {
    employeeCode: 'EMP',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    salary: '',
    joiningDate: '',
    status: 'ACTIVE'
};

const EmployeeForm = ({ initialData, onSubmit, loading, isEdit, onSecondaryAction, externalErrors }) => {
    const [formData, setFormData] = useState(initialFormState);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (initialData) {
            setFormData({
                employeeCode: initialData.employeeCode || '',
                firstName: initialData.firstName || '',
                lastName: initialData.lastName || '',
                email: initialData.email || '',
                phone: initialData.phone || '',
                department: initialData.department || '',
                designation: initialData.designation || '',
                salary: initialData.salary || '',
                joiningDate: initialData.joiningDate ? initialData.joiningDate.split('T')[0] : '',
                status: initialData.status || 'ACTIVE'
            });
        }
    }, [initialData]);

    useEffect(() => {
        if (externalErrors) {
            setErrors(prev => ({ ...prev, ...externalErrors }));
        }
    }, [externalErrors]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        let newValue = value;
        if (name === 'phone') {
            newValue = value.replace(/\D/g, '').slice(0, 10);
        }
        if (name === 'employeeCode') {
            let val = value.toUpperCase();
            if (!val.startsWith('EMP')) {
                val = 'EMP';
            }
            let digits = val.substring(3).replace(/\D/g, '').slice(0, 3);
            newValue = 'EMP' + digits;
        }
        setFormData({ ...formData, [name]: newValue });
        if (errors[name]) {
            setErrors({ ...errors, [name]: null });
        }
    };

    const validateForm = () => {
        let tempErrors = {};
        let isValid = true;

        if (!formData.employeeCode.trim()) { tempErrors.employeeCode = 'Employee Code is required'; isValid = false; }
        else if (!/^EMP\d{3}$/.test(formData.employeeCode)) { tempErrors.employeeCode = 'Must be EMP followed by 3 digits (e.g. EMP001)'; isValid = false; }
        if (!formData.firstName.trim()) { tempErrors.firstName = 'First Name is required'; isValid = false; }
        if (!formData.lastName.trim()) { tempErrors.lastName = 'Last Name is required'; isValid = false; }
        if (!formData.email.trim()) { tempErrors.email = 'Email is required'; isValid = false; } 
        else if (!/\S+@\S+\.\S+/.test(formData.email)) { tempErrors.email = 'Email is invalid'; isValid = false; }
        if (formData.phone && !/^\d{10}$/.test(formData.phone)) { tempErrors.phone = 'Phone must be 10 digits'; isValid = false; }
        if (!formData.department.trim()) { tempErrors.department = 'Department is required'; isValid = false; }
        if (!formData.designation.trim()) { tempErrors.designation = 'Designation is required'; isValid = false; }
        if (!formData.salary) { tempErrors.salary = 'Salary is required'; isValid = false; } 
        else if (Number(formData.salary) <= 0) { tempErrors.salary = 'Salary must be positive'; isValid = false; }
        if (!formData.status) { tempErrors.status = 'Status is required'; isValid = false; }

        setErrors(tempErrors);
        return isValid;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            onSubmit({ ...formData, salary: Number(formData.salary) });
        }
    };

    const handleSecondary = () => {
        if (!isEdit) {
            setFormData(initialFormState);
            setErrors({});
        }
        if (onSecondaryAction) {
            onSecondaryAction();
        }
    };

    return (
        <form onSubmit={handleSubmit} noValidate>
            {/* Personal Info Section */}
            <Box mb={5}>
                <Box display="flex" alignItems="center" gap={1.5} mb={3}>
                    <BadgeIcon color="primary" />
                    <Typography variant="h5" fontWeight="800" color="text.primary">
                        Personal Information
                    </Typography>
                </Box>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                    <Box sx={{ flex: '1 1 calc(50% - 24px)', minWidth: '250px' }}>
                        <TextField
                            fullWidth label="First Name" name="firstName"
                            value={formData.firstName} onChange={handleChange} required
                            error={!!errors.firstName} helperText={errors.firstName}
                            variant="outlined"
                            InputProps={{ sx: { borderRadius: 3, bgcolor: '#ffffff', '& fieldset': { borderColor: 'rgba(0,0,0,0.1)' }, '&:hover fieldset': { borderColor: 'rgba(0,0,0,0.2)' }, '&.Mui-focused fieldset': { borderColor: '#2b5876' } } }}
                        />
                    </Box>
                    <Box sx={{ flex: '1 1 calc(50% - 24px)', minWidth: '250px' }}>
                        <TextField
                            fullWidth label="Last Name" name="lastName"
                            value={formData.lastName} onChange={handleChange} required
                            error={!!errors.lastName} helperText={errors.lastName}
                            variant="outlined"
                            InputProps={{ sx: { borderRadius: 3, bgcolor: '#ffffff', '& fieldset': { borderColor: 'rgba(0,0,0,0.1)' }, '&:hover fieldset': { borderColor: 'rgba(0,0,0,0.2)' }, '&.Mui-focused fieldset': { borderColor: '#2b5876' } } }}
                        />
                    </Box>
                    <Box sx={{ flex: '1 1 calc(50% - 24px)', minWidth: '250px' }}>
                        <TextField
                            fullWidth label="Email Address" name="email" type="email"
                            value={formData.email} onChange={handleChange} required
                            error={!!errors.email} helperText={errors.email}
                            variant="outlined"
                            InputProps={{ sx: { borderRadius: 3, bgcolor: '#ffffff', '& fieldset': { borderColor: 'rgba(0,0,0,0.1)' }, '&:hover fieldset': { borderColor: 'rgba(0,0,0,0.2)' }, '&.Mui-focused fieldset': { borderColor: '#2b5876' } } }}
                        />
                    </Box>
                    <Box sx={{ flex: '1 1 calc(50% - 24px)', minWidth: '250px' }}>
                        <TextField
                            fullWidth label="Phone Number" name="phone"
                            value={formData.phone} onChange={handleChange}
                            error={!!errors.phone} helperText={errors.phone || "10 digit number"}
                            variant="outlined"
                            inputProps={{ maxLength: 10, inputMode: 'numeric', pattern: '[0-9]*' }}
                            InputProps={{ sx: { borderRadius: 3, bgcolor: '#ffffff', '& fieldset': { borderColor: 'rgba(0,0,0,0.1)' }, '&:hover fieldset': { borderColor: 'rgba(0,0,0,0.2)' }, '&.Mui-focused fieldset': { borderColor: '#2b5876' } } }}
                        />
                    </Box>
                </Box>
            </Box>

            <Divider sx={{ my: 5, opacity: 0.6 }} />
            
            {/* Employment Details Section */}
            <Box mb={5}>
                <Box display="flex" alignItems="center" gap={1.5} mb={3}>
                    <WorkIcon color="secondary" />
                    <Typography variant="h5" fontWeight="800" color="text.primary">
                        Employment Details
                    </Typography>
                </Box>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                    <Box sx={{ flex: '1 1 calc(33.333% - 24px)', minWidth: '200px' }}>
                        <TextField
                            fullWidth label="Employee Code" name="employeeCode"
                            value={formData.employeeCode} onChange={handleChange} required
                            error={!!errors.employeeCode} helperText={errors.employeeCode || "Format: EMP001"}
                            variant="outlined"
                            inputProps={{ maxLength: 6 }}
                            InputProps={{ sx: { borderRadius: 3, bgcolor: '#ffffff', '& fieldset': { borderColor: 'rgba(0,0,0,0.1)' }, '&:hover fieldset': { borderColor: 'rgba(0,0,0,0.2)' }, '&.Mui-focused fieldset': { borderColor: '#2b5876' } } }}
                        />
                    </Box>
                    <Box sx={{ flex: '1 1 calc(33.333% - 24px)', minWidth: '200px' }}>
                        <TextField
                            fullWidth select label="Department" name="department"
                            value={formData.department} onChange={handleChange} required
                            error={!!errors.department} helperText={errors.department}
                            variant="outlined"
                            InputProps={{ sx: { borderRadius: 3, bgcolor: '#ffffff', '& fieldset': { borderColor: 'rgba(0,0,0,0.1)' }, '&:hover fieldset': { borderColor: 'rgba(0,0,0,0.2)' }, '&.Mui-focused fieldset': { borderColor: '#2b5876' } } }}
                        >
                            <MenuItem value="IT">IT</MenuItem>
                            <MenuItem value="HR">HR</MenuItem>
                            <MenuItem value="Finance">Finance</MenuItem>
                            <MenuItem value="Testing">Testing</MenuItem>
                        </TextField>
                    </Box>
                    <Box sx={{ flex: '1 1 calc(33.333% - 24px)', minWidth: '200px' }}>
                        <TextField
                            fullWidth select label="Designation" name="designation"
                            value={formData.designation} onChange={handleChange} required
                            error={!!errors.designation} helperText={errors.designation}
                            variant="outlined"
                            InputProps={{ sx: { borderRadius: 3, bgcolor: '#ffffff', '& fieldset': { borderColor: 'rgba(0,0,0,0.1)' }, '&:hover fieldset': { borderColor: 'rgba(0,0,0,0.2)' }, '&.Mui-focused fieldset': { borderColor: '#2b5876' } } }}
                        >
                            <MenuItem value="Software Engineer">Software Engineer</MenuItem>
                            <MenuItem value="Senior Software Engineer">Senior Software Engineer</MenuItem>
                            <MenuItem value="Manager">Manager</MenuItem>
                            <MenuItem value="QA Engineer">QA Engineer</MenuItem>
                            <MenuItem value="HR Executive">HR Executive</MenuItem>
                            <MenuItem value="Financial Analyst">Financial Analyst</MenuItem>
                        </TextField>
                    </Box>
                    <Box sx={{ flex: '1 1 calc(33.333% - 24px)', minWidth: '200px' }}>
                        <TextField
                            fullWidth label="Salary" name="salary" type="number"
                            value={formData.salary} onChange={handleChange} required
                            error={!!errors.salary} helperText={errors.salary}
                            variant="outlined"
                            InputProps={{ 
                                startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                                inputProps: { min: 0 }, 
                                sx: { borderRadius: 3, bgcolor: '#ffffff', '& fieldset': { borderColor: 'rgba(0,0,0,0.1)' }, '&:hover fieldset': { borderColor: 'rgba(0,0,0,0.2)' }, '&.Mui-focused fieldset': { borderColor: '#2b5876' } } 
                            }}
                        />
                    </Box>
                    <Box sx={{ flex: '1 1 calc(33.333% - 24px)', minWidth: '200px' }}>
                        <TextField
                            fullWidth label="Joining Date" name="joiningDate" type="date"
                            value={formData.joiningDate} onChange={handleChange} required
                            InputLabelProps={{ shrink: true }}
                            variant="outlined"
                            InputProps={{ notched: true, sx: { borderRadius: 3, bgcolor: '#ffffff', '& fieldset': { borderColor: 'rgba(0,0,0,0.1)' }, '&:hover fieldset': { borderColor: 'rgba(0,0,0,0.2)' }, '&.Mui-focused fieldset': { borderColor: '#2b5876' } } }}
                        />
                    </Box>
                    <Box sx={{ flex: '1 1 calc(33.333% - 24px)', minWidth: '200px' }}>
                        <TextField
                            fullWidth select label="Status" name="status"
                            value={formData.status} onChange={handleChange} required
                            error={!!errors.status} helperText={errors.status}
                            variant="outlined"
                            InputProps={{ sx: { borderRadius: 3, bgcolor: '#ffffff', '& fieldset': { borderColor: 'rgba(0,0,0,0.1)' }, '&:hover fieldset': { borderColor: 'rgba(0,0,0,0.2)' }, '&.Mui-focused fieldset': { borderColor: '#2b5876' } } }}
                        >
                            <MenuItem value="ACTIVE">ACTIVE</MenuItem>
                            <MenuItem value="INACTIVE">INACTIVE</MenuItem>
                        </TextField>
                    </Box>
                </Box>
            </Box>

            <Box mt={6} pt={4} borderTop="1px dashed rgba(0,0,0,0.1)" display="flex" justifyContent="flex-end" gap={2}>
                <Button
                    variant="text"
                    onClick={handleSecondary}
                    startIcon={isEdit ? <CancelIcon /> : <RestartAltIcon />}
                    sx={{ 
                        textTransform: 'none', 
                        px: 3, 
                        py: 1.2, 
                        borderRadius: '12px',
                        color: 'text.secondary',
                        '&:hover': { backgroundColor: 'rgba(0,0,0,0.04)' }
                    }}
                    disabled={loading}
                >
                    {isEdit ? "Cancel" : "Reset Form"}
                </Button>
                <Button
                    type="submit"
                    variant="contained"
                    startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SaveIcon />}
                    sx={{ 
                        textTransform: 'none', 
                        px: 5, 
                        py: 1.2, 
                        borderRadius: '12px',
                        fontWeight: 'bold',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        boxShadow: '0 8px 16px rgba(118, 75, 162, 0.3)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            transform: 'translateY(-2px)',
                            boxShadow: '0 12px 20px rgba(118, 75, 162, 0.4)'
                        }
                    }}
                    disabled={loading}
                >
                    {isEdit ? "Update Employee" : "Save Employee"}
                </Button>
            </Box>
        </form>
    );
};

export default EmployeeForm;
