import { useHomeController } from '../controllers/user/Home.controller';
import { useAuthState } from '../context/AuthContext';
import HomeView from '../views/user/home/HomeView';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
    const {
        data, loading, error, tables, orders,
        handleTableClick,
        showOrderForm, selectedTable, menuItems, cart,
        addToCart, removeFromCart, updateCartItemQuantity,
        cartTotal, submitOrder, closeOrderForm,
        //them
        showActionModal, actionTable,
        handleServeNow, handleReserve, closeActionModal,
        showReservationForm, reservationTable,
        submitReservation, closeReservationForm,
        showCancelModal, cancelOrder,
        confirmCancelOrder, closeCancelModal,

        showOrderDetail, selectedOrder,
        handleViewOrder, handleCompleteOrder,
        handleCancelOrder, onCloseOrderDetail

    } = useHomeController();

    const { user, logout } = useAuthState();
    const navigate = useNavigate();

    const handleChangeShift = () => {
        logout();
        navigate('/login', { replace: true });
    };
    const handleBackToAdmin = () => navigate('/admin');

    return (
        <HomeView
            data={data}
            loading={loading}
            error={error}
            tables={tables}
            orders={orders}
            onTableClick={handleTableClick}
            onChangeShift={handleChangeShift}
            isAdmin={user?.role === 'admin'}
            onBackToAdmin={handleBackToAdmin}
            showOrderForm={showOrderForm}
            selectedTable={selectedTable}
            menuItems={menuItems}
            cart={cart}
            onAddToCart={addToCart}
            onRemoveFromCart={removeFromCart}
            onUpdateCartQuantity={updateCartItemQuantity}
            cartTotal={cartTotal}
            onSubmitOrder={submitOrder}
            onCloseOrderForm={closeOrderForm}
            showActionModal={showActionModal}
            actionTable={actionTable}
            onServeNow={handleServeNow}
            onReserve={handleReserve}
            onCloseActionModal={closeActionModal}
            showReservationForm={showReservationForm}
            reservationTable={reservationTable}
            onSubmitReservation={submitReservation}
            onCloseReservationForm={closeReservationForm}
            showCancelModal={showCancelModal}
            cancelOrder={cancelOrder}
            onConfirmCancelOrder={confirmCancelOrder}
            onCloseCancelModal={closeCancelModal}

            showOrderDetail={showOrderDetail}
            selectedOrder={selectedOrder}
            onViewOrder={handleViewOrder}
            onCompleteOrder={handleCompleteOrder}
            onCancelOrder={handleCancelOrder}
            onCloseOrderDetail={onCloseOrderDetail}
        />
    );
};

export default HomePage;