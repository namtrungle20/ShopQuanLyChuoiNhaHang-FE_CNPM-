import { HomeController } from '../controllers/user/Home.controller';
import { useAuthState } from '../models/auth/auth.model'
import HomeView from '../views/user/home/HomeView';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
    const { data, loading, error, handleTableClick } = HomeController();
    const { logout } = useAuthState();
    const navigate = useNavigate();

    const handleChangeShift = () => {
        logout();                             // Xoá phiên đăng nhập
        navigate('/login', { replace: true }); // Quay về trang login
    };

    return (
        <HomeView
            data={data}
            loading={loading}
            error={error}
            onTableClick={handleTableClick}
            onChangeShift={handleChangeShift}  // truyền xuống view
        />
    );
};
export default HomePage;