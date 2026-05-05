import styles from './DashboardView.module.css';

const BANNER_IMG = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=400&fit=crop';

export default function DashboardView({ data, loading, error }) {
    if (loading) return <div className={styles.loading}>Đang tải dữ liệu tổng quan...</div>;
    if (error) return <div className={styles.error}>{error}</div>;
    if (!data) return null;

    return (
        <div className={styles.container}>
            {/* Banner */}
            <div className={styles.banner} style={{ backgroundImage: `url(${BANNER_IMG})` }}>
                <div className={styles.overlay}>
                    <h1>Chào mừng Quản lý</h1>
                    <p>Hệ thống quản lý chuỗi nhà hàng Kim Long</p>
                </div>
            </div>

            {/* Thẻ thống kê */}
            <div className={styles.statsGrid}>
                <div className="card flex items-center gap-md">
                    <span className={styles.statIcon}>🏢</span>
                    <div>
                        <div className={styles.statTitle}>Chi nhánh</div>
                        <div className={styles.statValue}>{data.totalBranches}</div>
                    </div>
                </div>
                <div className="card flex items-center gap-md">
                    <span className={styles.statIcon}>👨‍🍳</span>
                    <div>
                        <div className={styles.statTitle}>Nhân viên</div>
                        <div className={styles.statValue}>{data.totalEmployees}</div>
                    </div>
                </div>
                <div className="card flex items-center gap-md">
                    <span className={styles.statIcon}>📋</span>
                    <div>
                        <div className={styles.statTitle}>Đơn hôm nay</div>
                        <div className={styles.statValue}>{data.ordersToday}</div>
                    </div>
                </div>
                <div className="card flex items-center gap-md">
                    <span className={styles.statIcon}>💰</span>
                    <div>
                        <div className={styles.statTitle}>Doanh thu hôm nay</div>
                        <div className={styles.statValue}>{data.revenueToday.toLocaleString()}đ</div>
                    </div>
                </div>
            </div>

            {/* Phần dưới */}
            <div className={styles.bottomGrid}>
                <div className="card">
                    <h2 className={styles.sectionTitle}>Đơn hàng gần đây</h2>
                    <table className={styles.orderTable}>
                        <thead>
                            <tr>
                                <th>Mã đơn</th>
                                <th>Bàn</th>
                                <th>Chi nhánh</th>
                                <th>Tiền</th>
                                <th>Trạng thái</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.recentOrders.map(order => (
                                <tr key={order.id}>
                                    <td className="font-bold">#{order.id}</td>
                                    <td>{order.table}</td>
                                    <td>{order.branch}</td>
                                    <td>{order.amount.toLocaleString()}đ</td>
                                    <td>
                                        <span className={`badge ${order.status === 'done' ? 'badge-success' : 'badge-warning'}`}>
                                            {order.status === 'done' ? 'Hoàn thành' : 'Đang chế biến'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="card">
                    <h2 className={styles.sectionTitle}>Top món bán chạy</h2>
                    <ul className={styles.topList}>
                        {data.topItems.map((item, idx) => (
                            <li key={item.name}>
                                <span>
                                    <span className={styles.rank}>#{idx + 1}</span>
                                    <span className={styles.itemName}>{item.name}</span>
                                </span>
                                <span className={styles.sold}>{item.sold} suất</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}