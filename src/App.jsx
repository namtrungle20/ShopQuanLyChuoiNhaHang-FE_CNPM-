import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuthState } from './models/auth/auth.model';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';               // Giao diện nhân viên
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
              <ProtectedRoute allowedRoles={['staff']}>
                <HomePage />
              </ProtectedRoute>
            }
          />

          {/* Giao diện admin */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />

          {/* Redirect mặc định */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;