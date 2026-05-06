import { mockUsers } from '../../mocks/user/user';

// ---------- API service (mock) ----------
export const loginAPI = async (username, password) => {
    await new Promise(resolve => setTimeout(resolve, 400));
    const user = mockUsers.find(
        u => u.username === username && u.password === password
    );
    if (!user) {
        throw new Error('Sai tên đăng nhập hoặc mật khẩu');
    }
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
};