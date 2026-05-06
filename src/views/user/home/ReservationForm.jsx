import { useState } from 'react';

export default function ReservationForm({ table, onSubmit, onClose }) {
    const [customerName, setCustomerName] = useState('');
    const [phone, setPhone] = useState('');
    const [time, setTime] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (customerName && phone && time) {
            onSubmit({ customerName, phone, time });
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()} style={{ minWidth: '350px' }}>
                <h2>Đặt trước bàn {table?.name}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="formGroup">
                        <label>Tên khách hàng</label>
                        <input className="form-input" value={customerName} onChange={e => setCustomerName(e.target.value)} required />
                    </div>
                    <div className="formGroup">
                        <label>Số điện thoại</label>
                        <input className="form-input" value={phone} onChange={e => setPhone(e.target.value)} required />
                    </div>
                    <div className="formGroup">
                        <label>Giờ đặt</label>
                        <input className="form-input" type="time" value={time} onChange={e => setTime(e.target.value)} required />
                    </div>
                    <div className="flex justify-end gap-sm">
                        <button type="button" className="btn btn-outline" onClick={onClose}>Huỷ</button>
                        <button type="submit" className="btn">Xác nhận</button>
                    </div>
                </form>
            </div>
        </div>
    );
}