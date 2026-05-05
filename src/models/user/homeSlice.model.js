import { useHomeModel } from '../../models/user/homeSlice.model';
import { useNavigate } from 'react-router-dom'; // sau này cần điều hướng

export const useHomeController = () => {
    const { data, loading, error, reload } = useHomeModel();
    const navigate = useNavigate(); // tạm thời có thể chưa dùng

    const handleTableClick = (table) => {
        // Logic nghiệp vụ: nếu bàn trống -> tạo đơn mới; nếu occupied -> xem đơn
        if (table.status === 'free') {
            // Điều hướng tới trang tạo đơn với tham số bàn
            // navigate(`/orders/new?table=${table.id}`);
            console.log('Tạo đơn mới cho bàn', table.name);
        } else if (table.status === 'occupied') {
            // navigate(`/orders/${table.currentOrder}`);
            console.log('Xem đơn hàng', table.currentOrder);
        }
        // Bàn reserved có thể xử lý khác
    };

    return {
        data,
        loading,
        error,
        reload,
        handleTableClick,
    };
};