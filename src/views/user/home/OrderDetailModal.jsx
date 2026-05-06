export default function OrderDetailModal({
    order,
    onComplete,
    onCancel,
    onClose,
}) {
    if (!order) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()} style={{ minWidth: '400px' }}>
                <h2>Chi tiết đơn hàng #{order.id}</h2>
                <p><strong>Bàn:</strong> {order.table}</p>
                <p><strong>Trạng thái:</strong>
                    <span className={`badge ${order.status === 'cooking' ? 'badge-warning' : 'badge-success'}`}>
                        {order.status === 'cooking' ? 'Đang chế biến' : 'Hoàn thành'}
                    </span>
                </p>
                <div style={{ margin: '16px 0' }}>
                    <strong>Danh sách món:</strong>
                    <ul className="list" style={{ paddingLeft: 20 }}>
                        {order.items?.map((item, idx) => (
                            <li key={idx}>
                                {item.name} x {item.quantity} – {(item.price * item.quantity).toLocaleString()}đ
                            </li>
                        ))}
                    </ul>
                </div>
                <p><strong>Tổng tiền:</strong> {order.total.toLocaleString()}đ</p>

                <div className="flex justify-end gap-sm mt-md">
                    {order.status === 'cooking' && (
                        <>
                            <button className="btn btn-success" onClick={onComplete}>
                                ✅ Xác nhận hoàn thành
                            </button>
                            <button className="btn btn-danger" onClick={onCancel}>
                                ❌ Hủy đơn
                            </button>
                        </>
                    )}
                    <button className="btn btn-outline" onClick={onClose}>Đóng</button>
                </div>
            </div>
        </div>
    );
}