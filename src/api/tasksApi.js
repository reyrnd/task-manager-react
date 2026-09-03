const BASE_URL = `${import.meta.env.VITE_API_URL}/tasks`;

const getAuthHeaders = () => ({
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('token')}`,
});

const handleResponse = (response) => {
    if (response.status === 401 || response.status === 403) {
        const error = new Error('Unauthorized');
        error.isAuthError = true;
        throw error;
    }
    
    if (!response.ok) {
        throw new Error('Failed request to fetch tasks');
    }
    return response.status === 204 ? null : response.json();
}

export const fetchTasks = async () => {
    const response = await fetch(BASE_URL, {
        headers: getAuthHeaders()
    });
    return handleResponse(response);
};

export const createTaskApi = async (data) => {
    const response = await fetch(BASE_URL, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
    });
    return handleResponse(response);
};

export const updateTaskStatusApi = async (id, status) => {
    const response = await fetch(`${BASE_URL}/${id}`, {
        method: 'PATCH',
        headers: getAuthHeaders(),
        body: JSON.stringify({ status }),
    });
    return handleResponse(response);
};

export const updateTaskApi = async (id, data) => {
    const response = await fetch(`${BASE_URL}/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
    });
    return handleResponse(response);
};

export const deleteTaskApi = async (id) => {
    const response = await fetch(`${BASE_URL}/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
    });
    return handleResponse(response);
};

export const fetchArchivedTasks = async () => {
    const response = await fetch(`${BASE_URL}/archived`, {
        headers: getAuthHeaders()
    });
    return handleResponse(response);
};

export const restoreTaskApi = async (id) => {
    const response = await fetch(`${BASE_URL}/${id}/restore`, {
        method: 'PATCH',
        headers: getAuthHeaders()
    });
    return handleResponse(response);
}

export const parseTasksApi = async (text) => {
    const response = await fetch(`${BASE_URL}/parse`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ text }),
    });
    return handleResponse(response);
};
