// src/models/user/home.model.js
import { useState, useEffect, useCallback } from 'react';
import { mockUserHomeData } from '../../mocks/user/userHome';

export const fetchUserHomeData = async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { ...mockUserHomeData };
};

export const useHomeModel = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const reload = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const result = await fetchUserHomeData();
            setData(result);
        } catch (err) {
            setError(err.message || 'Lỗi tải dữ liệu');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        reload();
    }, [reload]);

    return { data, loading, error, reload };
};