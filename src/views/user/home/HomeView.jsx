import styles from './HomeView.module.css';
import OrderForm from './OrderForm';
import ActionModal from './ActionModal';
import ReservationForm from './ReservationForm';
import ConfirmModal from './ConfirmModal';
import OrderDetailModal from './OrderDetailModal';

export default function HomeView({
    data, loading, error,
    tables, orders,
    onTableClick,
    onChangeShift, isAdmin, onBackToAdmin,
    showOrderForm, selectedTable, menuItems, cart,
    onAddToCart, onRemoveFromCart, onUpdateCartQuantity,
    cartTotal, onSubmitOrder, onCloseOrderForm,
    // Mới
    showActionModal, actionTable,
    onServeNow, onReserve, onCloseActionModal,
    showReservationForm, reservationTable,
    onSubmitReservation, onCloseReservationForm,
    showCancelModal, cancelOrder,
    onConfirmCancelOrder, onCloseCancelModal,

    showOrderDetail, selectedOrder,
    onViewOrder, onCompleteOrder, onCancelOrder, onCloseOrderDetail,
}) {
    if (loading) return <div className={styles.loading}>Đang tải...</div>;
    if (error) return <div className={styles.error}>{error}</div>;
    if (!data) return null;

    return (
        <div className={styles.container}>
            {/* Header */}
            <div className={styles.welcomeSection}>
                <div>
                    <h1 className={styles.welcomeText}>Xin chào, {data.staffName}</h1>
                    <span className={styles.shiftBadge}>{data.shift}</span>
                </div>
                <div className="flex items-center gap-sm">
                    {isAdmin && (
                        <button className="btn btn-outline btn-sm" onClick={onBackToAdmin}>
                            ⚙️ Quay lại Admin
                        </button>
                    )}
                    <button className="btn btn-outline" onClick={onChangeShift}>
                        Đổi ca
                    </button>
                </div>
            </div>

            {/* Bàn */}
            <div>
                <h2 className={styles.sectionTitle}>Sơ đồ bàn</h2>
                <div className={styles.tableGrid}>
                    {tables.map(table => (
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
                            {table.status === 'reserved' && table.reservedBy && (
                                <div className="text-sm text-muted">{table.reservedBy} - {table.reservedTime}</div>
                            )}
                            <div className={styles.seats}>{table.seats} chỗ</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Đơn đang chế biến */}
            <div className={styles.activeOrders}>
                <h2 className={styles.sectionTitle}>Đơn đang chế biến</h2>
                {orders.map(order => (
                    <div key={order.id} className="card flex justify-between items-center mb-sm">
                        <div className="flex gap-lg">
                            <span className="font-bold">#{order.id}</span>
                            <span>{order.table}</span>
                            <span>
                                {Array.isArray(order.items)
                                    ? order.items.reduce((sum, i) => sum + i.quantity, 0)
                                    : order.items} món
                            </span>
                        </div>
                        <div className="flex items-center gap-sm">
                            <span className="font-bold">{order.total.toLocaleString()}đ</span>
                            <span className={`badge ${order.status === 'cooking' ? 'badge-warning' : 'badge-success'}`}>
                                {order.status === 'cooking' ? 'Đang chế biến' : 'Hoàn thành'}
                            </span>
                            <button className="btn btn-sm" onClick={() => onViewOrder(order)}>Xem</button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Các modal */}
            {showOrderForm && (
                <OrderForm
                    table={selectedTable}
                    menuItems={menuItems}
                    cart={cart}
                    onAddItem={onAddToCart}
                    onRemoveItem={onRemoveFromCart}
                    onUpdateQuantity={onUpdateCartQuantity}
                    cartTotal={cartTotal}
                    onSubmit={onSubmitOrder}
                    onClose={onCloseOrderForm}
                />
            )}

            {showActionModal && (
                <ActionModal
                    table={actionTable}
                    onServeNow={onServeNow}
                    onReserve={onReserve}
                    onClose={onCloseActionModal}
                />
            )}

            {showReservationForm && (
                <ReservationForm
                    table={reservationTable}
                    onSubmit={onSubmitReservation}
                    onClose={onCloseReservationForm}
                />
            )}

            {showCancelModal && cancelOrder && (
                <ConfirmModal
                    order={cancelOrder}
                    onConfirm={onConfirmCancelOrder}
                    onClose={onCloseCancelModal}
                />
            )}

            {showOrderDetail && selectedOrder && (
                <OrderDetailModal
                    order={selectedOrder}
                    onComplete={onCompleteOrder}
                    onCancel={onCancelOrder}
                    onClose={onCloseOrderDetail}
                />
            )}
        </div>
    );
}