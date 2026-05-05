import { useState, useEffect, useCallback } from 'react';
import { fetchDashboardData } from '../../models/admin/dashboard/dashboard.model';

export const useDashboardController = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const load = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const result = await fetchDashboardData();
            setData(result);
        } catch (err) {
            setError('Không thể tải dữ liệu tổng quan.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { load(); }, [load]);

    return { data, loading, error, reload: load };
};