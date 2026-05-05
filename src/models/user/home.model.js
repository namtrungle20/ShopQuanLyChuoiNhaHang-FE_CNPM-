import { mockUserHomeData } from '../../mocks/user/userHome';

export const fetchUserHomeData = async () => {
    // Giả lập độ trễ mạng
    await new Promise(resolve => setTimeout(resolve, 500));
    return { ...mockUserHomeData };
};