import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import styles from './AdminLayout.module.css';

export default function AdminLayout() {
    return (
        <div className={styles.layout}>
            <Sidebar />
            <main className={styles.content}>
                <Outlet /> {/* Nội dung trang được render ở đây */}
            </main>
        </div>
    );
}