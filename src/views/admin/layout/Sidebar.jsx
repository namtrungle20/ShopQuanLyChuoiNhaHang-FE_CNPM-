import { NavLink } from 'react-router-dom';
import styles from './Sidebar.module.css';

const menuItems = [
    { to: '/admin', label: 'Dashboard', icon: '📊', end: true },
    { to: '/admin/branches', label: 'Chi nhánh', icon: '🏢' },
    { to: '/admin/employees', label: 'Nhân viên', icon: '👨‍🍳' },
    { to: '/admin/users', label: 'Tài khoản', icon: '👤' },
    { to: '/admin/menu', label: 'Thực đơn', icon: '🍜' },
    { to: '/admin/tables', label: 'Bàn ăn', icon: '🪑' },
    { to: '/admin/orders', label: 'Đơn hàng', icon: '🧾' },
    { to: '/admin/reports', label: 'Báo cáo', icon: '📈' },
];

export default function Sidebar() {
    return (
        <nav className={styles.sidebar}>
            <div className={styles.logo}>Kim Long</div>
            <ul className={styles.menu}>
                {menuItems.map((item) => (
                    <li key={item.to}>
                        <NavLink
                            to={item.to}
                            end={item.end}
                            className={({ isActive }) =>
                                `${styles.link} ${isActive ? styles.active : ''}`
                            }
                        >
                            <span className={styles.icon}>{item.icon}</span>
                            {item.label}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    );
}