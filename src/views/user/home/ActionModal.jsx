import styles from './ActionModal.module.css'; // Tạo style nếu cần, hoặc dùng inline

export default function ActionModal({ table, onServeNow, onReserve, onClose }) {
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()} style={{ minWidth: '300px' }}>
                <h2>Bàn {table?.name}</h2>
                <p>Chọn hành động:</p>
                <div className="flex flex-col gap-sm">
                    <button className="btn" onClick={onServeNow}>
                        🍽️ Phục vụ ngay
                    </button>
                    <button className="btn btn-outline" onClick={onReserve}>
                        📅 Đặt trước
                    </button>
                    <button className="btn btn-sm" onClick={onClose}>Huỷ</button>
                </div>
            </div>
        </div>
    );
}