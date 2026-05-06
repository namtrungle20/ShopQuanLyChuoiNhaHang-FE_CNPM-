export default function ConfirmModal({ order, onConfirm, onClose }) {
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <h2>Xác nhận trả bàn</h2>
                <p>Đơn hàng <strong>#{order.id}</strong> - {order.table}</p>
                <p>Tổng tiền: {order.total.toLocaleString()}đ</p>
                <p>Trạng thái: {order.status}</p>
                <p>Bạn có chắc muốn huỷ phục vụ và trả bàn?</p>
                <div className="flex justify-end gap-sm mt-md">
                    <button className="btn btn-outline" onClick={onClose}>Không</button>
                    <button className="btn btn-danger" onClick={onConfirm}>Trả bàn</button>
                </div>
            </div>
        </div>
    );
}