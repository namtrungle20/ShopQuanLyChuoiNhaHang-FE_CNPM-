import { useState, useEffect, useCallback } from 'react';
import { fetchUserHomeData } from '../../models/user/home.model';

export const HomeController = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const load = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const result = await fetchUserHomeData();
            setData(result);
        } catch (err) {
            setError('Không thể tải dữ liệu.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { load(); }, [load]);

    // Hàm nghiệp vụ: chọn bàn -> điều hướng tạo đơn (sẽ gọi navigate sau)
    const handleTableClick = (table) => {
        // Logic: nếu bàn free -> mở form tạo đơn mới; nếu occupied -> xem đơn hiện tại
        console.log('Table clicked:', table);
        // Ở đây ta chỉ trả về để view gọi navigation
    };

    return { data, loading, error, reload: load, handleTableClick };
};