import { useState } from 'react';
import { loginAPI } from '../../models/auth/auth.model';
import { useAuthState } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const useAuthController = () => {
    const { login } = useAuthState();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLogin = async (username, password) => {
        setLoading(true);
        setError('');
        try {
            const userData = await loginAPI(username, password);
            login(userData);      // Lưu vào context
            // Điều hướng dựa trên role
            if (userData.role === 'admin') {
                navigate('/admin', { replace: true });
            } else {
                navigate('/staff', { replace: true });
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        // Gọi từ component khác nếu cần, nhưng hiện tại chưa dùng đến
        login(null); // logout
        navigate('/login');
    };

    return { handleLogin, handleLogout, loading, error };
};