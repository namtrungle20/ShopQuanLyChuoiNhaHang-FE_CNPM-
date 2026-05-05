import { mockDashboardData } from '../../../mocks/admin/dashboard';

export const fetchDashboardData = async () => {
    // Giả lập chờ 600ms
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { ...mockDashboardData };
};