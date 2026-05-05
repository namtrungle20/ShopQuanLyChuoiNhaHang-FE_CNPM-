import { createContext, useContext, useState } from 'react';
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

// ---------- Auth Context (state quản lý phiên) ----------
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const login = (userData) => setUser(userData);
    const logout = () => setUser(null);

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuthState = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuthState must be used within AuthProvider');
    return context;
};