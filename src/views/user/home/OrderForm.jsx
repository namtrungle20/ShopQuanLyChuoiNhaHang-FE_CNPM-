import styles from './OrderForm.module.css';

export default function OrderForm({
    table,
    menuItems,
    cart,
    onAddItem,
    onRemoveItem,
    onUpdateQuantity,
    cartTotal,
    onSubmit,
    onClose,
}) {
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <h2>Tạo đơn mới – Bàn {table.name}</h2>

                <div className={styles.columns}>
                    <div>
                        <h3>Thực đơn</h3>
                        <ul className={styles.list}>
                            {menuItems.map(item => (
                                <li key={item.id} className={styles.item}>
                                    <span>{item.name} – {item.price.toLocaleString()}đ</span>
                                    <button className="btn btn-sm" onClick={() => onAddItem(item)}>
                                        + Thêm
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3>Giỏ hàng</h3>
                        {cart.length === 0 && <p className="text-secondary">Chưa có món</p>}
                        <ul className={styles.list}>
                            {cart.map(item => (
                                <li key={item.id} className={styles.item}>
                                    <span className={styles.cartName}>{item.name}</span>
                                    <div className="flex items-center gap-sm">
                                        <button
                                            className="btn btn-sm"
                                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                        >
                                            −
                                        </button>
                                        <span>{item.quantity}</span>
                                        <button
                                            className="btn btn-sm"
                                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                        >
                                            +
                                        </button>
                                        <span className="font-bold">
                                            {(item.price * item.quantity).toLocaleString()}đ
                                        </span>
                                        <button
                                            className="btn btn-sm btn-danger"
                                            onClick={() => onRemoveItem(item.id)}
                                        >
                                            Xoá
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <div className={styles.total}>
                            Tổng: {cartTotal.toLocaleString()}đ
                        </div>
                    </div>
                </div>

                <div className="flex justify-end gap-sm mt-md">
                    <button className="btn btn-outline" onClick={onClose}>
                        Huỷ
                    </button>
                    <button className="btn" onClick={onSubmit} disabled={cart.length === 0}>
                        Lưu đơn
                    </button>
                </div>
            </div>
        </div>
    );
}