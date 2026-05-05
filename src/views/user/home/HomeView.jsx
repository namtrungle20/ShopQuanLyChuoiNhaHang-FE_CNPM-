import styles from './HomeView.module.css';

export default function HomeView({ data, loading, error, onTableClick, onChangeShift }) {
    if (loading) return <div className={styles.loading}>Đang tải...</div>;
    if (error) return <div className={styles.error}>{error}</div>;
    if (!data) return null;

    return (
        <div className={styles.container}>
            {/* Header chào mừng */}
            <div className={styles.welcomeSection}>
                <div>
                    <h1 className={styles.welcomeText}>Xin chào, {data.staffName}</h1>
                    <span className={styles.shiftBadge}>{data.shift}</span>
                </div>
                <button className="btn btn-outline" onClick={onChangeShift}>Đổi ca</button>
            </div>

            {/* Sơ đồ bàn */}
            <div>
                <h2 className={styles.sectionTitle}>Sơ đồ bàn</h2>
                <div className={styles.tableGrid}>
                    {data.tables.map((table) => (
                        <div
                            key={table.id}
                            className={`${styles.tableCard} ${styles[table.status]}`}
                            onClick={() => onTableClick(table)}
                        >
                            <div className={styles.tableName}>{table.name}</div>
                            <div className={styles.tableStatus}>
                                {table.status === 'free' ? 'Trống' :
                                    table.status === 'occupied' ? 'Đang phục vụ' :
                                        'Đã đặt trước'}
                            </div>
                            <div className={styles.seats}>{table.seats} chỗ</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Đơn đang phục vụ */}
            <div className={styles.activeOrders}>
                <h2 className={styles.sectionTitle}>Đơn đang chế biến</h2>
                {data.activeOrders.map((order) => (
                    <div key={order.id} className="card flex justify-between items-center" style={{ marginBottom: 'var(--space-sm)' }}>
                        <div className="flex gap-lg">
                            <span className="font-bold">#{order.id}</span>
                            <span>{order.table}</span>
                            <span>{order.items} món</span>
                        </div>
                        <div className="flex items-center gap-sm">
                            <span className="font-bold">{order.total.toLocaleString()}đ</span>
                            <span className="badge badge-warning">Đang chế biến</span>
                            <button className="btn btn-sm">Xem</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}