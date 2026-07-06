import api from '../api/axiosConfig';

const BASE_URL = '/employees';

export const getEmployees = async (page = 0, size = 5, filters = {}) => {
    const params = {
        page,
        size
    };
    
    if (filters.keyword) params.keyword = filters.keyword;
    if (filters.department) params.department = filters.department;
    if (filters.status) params.status = filters.status;
    if (filters.sort) params.sort = filters.sort;

    const response = await api.get(`${BASE_URL}`, {
        params
    });
    return response.data;
};

export const getEmployeeStats = async () => {
    const response = await api.get(`${BASE_URL}/stats`);
    return response.data;
};

// Placeholders for other actions shown in the UI
export const getEmployeeById = async (id) => {
    const response = await api.get(`${BASE_URL}/${id}`);
    return response.data;
};

export const deleteEmployee = async (id) => {
    const response = await api.delete(`${BASE_URL}/${id}`);
    return response.data;
};

export const createEmployee = async (employee) => {
    const response = await api.post(`${BASE_URL}`, employee);
    return response.data;
};

export const updateEmployee = async (id, employee) => {
    const response = await api.put(`${BASE_URL}/${id}`, employee);
    return response.data;
};
