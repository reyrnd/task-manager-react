const AUTH_URL = `${import.meta.env.VITE_API_URL}/auth`;

export const registerApi = async (email, username, password) => {
    const response = await fetch(`${AUTH_URL}/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, username, password }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Register failed');
    }

    return data;
};

export const loginApi = async (email, password) => {
    const response = await fetch(`${AUTH_URL}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Login failed');
    }

    return data;
};