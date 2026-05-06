import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import styles from './AdminLayout.module.css';
import { useAuthState } from '../../../context/AuthContext';

export default function AdminLayout() {
    const navigate = useNavigate();
    const { logout } = useAuthState();

    const goToStaffView = () => navigate('/staff');
    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    return (
        <div className={styles.layout}>
            <Sidebar />
            <main className={styles.content}>
                <div className={styles.topBar}>
                    <button className="btn btn-outline btn-sm" onClick={goToStaffView}>
                        🧑‍🍳 Giao diện nhân viên
                    </button>
                    <button className="btn btn-sm" onClick={handleLogout}>
                        Đăng xuất
                    </button>
                </div>
                <Outlet /> {/* Nội dung trang được render ở đây */}
            </main>
        </div>
    );
}