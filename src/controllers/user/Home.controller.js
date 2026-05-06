import { useHomeModel } from '../../models/user/home.model';
import { fetchMenuItems } from '../../models/user/menuAPI.model';
import { useState, useEffect, useCallback } from 'react';

export const useHomeController = () => {
    const { data, loading, error, reload } = useHomeModel();

    // State cục bộ cho bàn và đơn (có thể cập nhật trong phiên)
    const [tables, setTables] = useState([]);
    const [orders, setOrders] = useState([]);

    // Form tạo đơn
    const [selectedTable, setSelectedTable] = useState(null);
    const [showOrderForm, setShowOrderForm] = useState(false);
    const [menuItems, setMenuItems] = useState([]);
    const [cart, setCart] = useState([]);

    // Action modal (chọn giữa Phục vụ ngay / Đặt trước)
    const [showActionModal, setShowActionModal] = useState(false);
    const [actionTable, setActionTable] = useState(null);

    // Reservation form
    const [showReservationForm, setShowReservationForm] = useState(false);
    const [reservationTable, setReservationTable] = useState(null);

    // Confirm cancel modal (hủy đơn)
    const [showCancelModal, setShowCancelModal] = useState(false);
    const [cancelOrder, setCancelOrder] = useState(null); // order object

    // --- Thêm mới ---
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showOrderDetail, setShowOrderDetail] = useState(false);

    // Đồng bộ state từ mock data khi tải xong
    useEffect(() => {
        if (data) {
            setTables(data.tables.map(t => ({ ...t })));
            setOrders(data.activeOrders.map(o => ({ ...o })));
        }
    }, [data]);

    // Lấy thực đơn (chỉ tải một lần khi cần)
    const loadMenuIfNeeded = useCallback(async () => {
        if (menuItems.length === 0) {
            const items = await fetchMenuItems();
            setMenuItems(items);
        }
    }, [menuItems]);

    // Xử lý click bàn
    const handleTableClick = useCallback((table) => {
        if (table.status === 'free') {
            // Mở modal chọn hành động
            setActionTable(table);
            setShowActionModal(true);
        } else if (table.status === 'occupied') {
            // Tìm đơn hàng tương ứng
            const order = orders.find(o => o.id === table.currentOrder);
            if (order) {
                setCancelOrder(order);
                setShowCancelModal(true);
            } else {
                alert('Không tìm thấy đơn hàng.');
            }
        } else if (table.status === 'reserved') {
            // Hủy đặt trước (có thể xác nhận sau, tạm thời làm trực tiếp)
            if (window.confirm(`Hủy đặt trước bàn ${table.name}?`)) {
                setTables(prev =>
                    prev.map(t => t.id === table.id ? { ...t, status: 'free', currentOrder: null } : t)
                );
            }
        }
    }, [orders, loadMenuIfNeeded]);

    // Chọn Phục vụ ngay từ modal
    const handleServeNow = useCallback(() => {
        if (actionTable) {
            setSelectedTable(actionTable);
            setShowActionModal(false);
            setShowOrderForm(true);
            loadMenuIfNeeded();
        }
    }, [actionTable, loadMenuIfNeeded]);

    // Chọn Đặt trước
    const handleReserve = useCallback(() => {
        if (actionTable) {
            setReservationTable(actionTable);
            setShowActionModal(false);
            setShowReservationForm(true);
        }
    }, [actionTable]);



    // Lưu đặt trước
    const submitReservation = (formData) => {
        if (!reservationTable) return;
        // Cập nhật bàn thành reserved, lưu thông tin khách vào bàn (tạm thời lưu cục bộ)
        setTables(prev =>
            prev.map(t =>
                t.id === reservationTable.id
                    ? { ...t, status: 'reserved', reservedBy: formData.customerName, reservedPhone: formData.phone, reservedTime: formData.time }
                    : t
            )
        );
        setShowReservationForm(false);
        setReservationTable(null);
    };

    const closeReservationForm = () => {
        setShowReservationForm(false);
        setReservationTable(null);
    };

    // Hủy đơn / Trả bàn
    const confirmCancelOrder = () => {
        if (!cancelOrder) return;
        // Xóa đơn khỏi orders
        setOrders(prev => prev.filter(o => o.id !== cancelOrder.id));
        // Đưa bàn về free
        setTables(prev =>
            prev.map(t => t.currentOrder === cancelOrder.id ? { ...t, status: 'free', currentOrder: null } : t)
        );
        setShowCancelModal(false);
        setCancelOrder(null);
    };

    const closeCancelModal = () => {
        setShowCancelModal(false);
        setCancelOrder(null);
    };

    // --- Quản lý giỏ hàng ---
    const addToCart = (item) => {
        setCart(prev => {
            const exist = prev.find(c => c.id === item.id);
            if (exist) {
                return prev.map(c => c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
            }
            return [...prev, { ...item, quantity: 1 }];
        });
    };

    const removeFromCart = (itemId) => {
        setCart(prev => prev.filter(c => c.id !== itemId));
    };

    const updateCartItemQuantity = (itemId, quantity) => {
        if (quantity <= 0) {
            removeFromCart(itemId);
            return;
        }
        setCart(prev => prev.map(c => c.id === itemId ? { ...c, quantity } : c));
    };

    const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // Hàm xem chi tiết đơn
    const handleViewOrder = useCallback((order) => {
        setSelectedOrder(order);
        setShowOrderDetail(true);
    }, []);

    // Hàm xác nhận hoàn thành
    const handleCompleteOrder = useCallback(() => {
        if (!selectedOrder) return;
        setOrders(prev =>
            prev.map(o =>
                o.id === selectedOrder.id ? { ...o, status: 'done' } : o
            )
        );
        // Có thể giữ nguyên bàn occupied (chưa thanh toán), nhưng ở đây ta tạm để bàn về free nếu muốn:
        // setTables(prev => prev.map(t => t.currentOrder === selectedOrder.id ? { ...t, status: 'free', currentOrder: null } : t));
        // Nhưng theo yêu cầu, khi hoàn thành món, bàn vẫn occupied, chỉ thay đổi trạng thái đơn.
        setShowOrderDetail(false);
        setSelectedOrder(null);
    }, [selectedOrder]);

    // Hàm hủy đơn
    const handleCancelOrder = useCallback(() => {
        if (!selectedOrder) return;
        setOrders(prev => prev.filter(o => o.id !== selectedOrder.id));
        setTables(prev =>
            prev.map(t =>
                t.currentOrder === selectedOrder.id
                    ? { ...t, status: 'free', currentOrder: null }
                    : t
            )
        );
        setShowOrderDetail(false);
        setSelectedOrder(null);
    }, [selectedOrder]);


    // Lưu đơn hàng
    const submitOrder = () => {
        if (!selectedTable || cart.length === 0) return;

        const newOrder = {
            id: Date.now(),
            table: selectedTable.name,
            items: cart.map(item => ({
                name: item.name,
                price: item.price,
                quantity: item.quantity,
            })),
            total: cartTotal,
            status: 'cooking',
        };

        setOrders(prev => [...prev, newOrder]);

        setTables(prev =>
            prev.map(t =>
                t.id === selectedTable.id
                    ? { ...t, status: 'occupied', currentOrder: newOrder.id }
                    : t
            )
        );

        // Reset form
        setShowOrderForm(false);
        setSelectedTable(null);
        setCart([]);
    };

    const closeOrderForm = () => {
        setShowOrderForm(false);
        setSelectedTable(null);
        setCart([]);
    };


    return {
        data, loading, error, reload,
        tables, orders,
        handleTableClick,
        // Order form
        showOrderForm, selectedTable, menuItems, cart,
        addToCart, removeFromCart, updateCartItemQuantity,
        cartTotal, submitOrder, closeOrderForm,
        // Action modal
        showActionModal, actionTable,
        handleServeNow, handleReserve,
        closeActionModal: () => setShowActionModal(false),
        // Reservation form
        showReservationForm, reservationTable,
        submitReservation, closeReservationForm,
        // Cancel modal
        showCancelModal, cancelOrder,
        confirmCancelOrder, closeCancelModal,

        showOrderDetail, selectedOrder,
        handleViewOrder, handleCompleteOrder, handleCancelOrder,
        onCloseOrderDetail: () => {
            setShowOrderDetail(false); setSelectedOrder(null);
        },
    };
};