import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuthState } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import AdminLayout from './views/admin/layout/AdminLayout';
import PlaceholderPage from './pages/PlaceholderPage'; // tạm
import AdminDashboardPage from './pages/AdminDashboardPage'; // Đã có từ trước
import './assets/styles/global.css';

// Component bảo vệ route
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuthState();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Nếu không đúng role, chuyển về trang chủ tương ứng
    return <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/staff'} replace />;
  }

  return children;
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Trang login */}
          <Route path="/login" element={<LoginPage />} />

          {/* Giao diện nhân viên */}
          <Route
            path="/staff"
            element={
              <ProtectedRoute allowedRoles={['staff', 'admin']}>
                <HomePage />
              </ProtectedRoute>
            }
          />

          {/* Giao diện admin */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminLayout />
              </ProtectedRoute>
            }
          >

            <Route index element={<AdminDashboardPage />} />
            {/* Các route con tạm thời sử dụng PlaceholderPage */}
            <Route path="branches" element={<PlaceholderPage feature="Chi nhánh" />} />
            <Route path="employees" element={<PlaceholderPage feature="Nhân viên" />} />
            <Route path="users" element={<PlaceholderPage feature="Tài khoản" />} />
            <Route path="menu" element={<PlaceholderPage feature="Thực đơn" />} />
            <Route path="tables" element={<PlaceholderPage feature="Bàn ăn" />} />
            <Route path="orders" element={<PlaceholderPage feature="Đơn hàng" />} />
            <Route path="reports" element={<PlaceholderPage feature="Báo cáo" />} />
          </Route>

          {/* Redirect mặc định */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter >
  );
}

export default App;