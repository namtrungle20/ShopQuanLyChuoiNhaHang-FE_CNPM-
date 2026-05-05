import { useAuthController } from '../controllers/auth/Auth.controller';
import LoginView from '../views/auth/LoginView';

const LoginPage = () => {
    const { handleLogin, loading, error } = useAuthController();

    return (
        <LoginView
            onSubmit={handleLogin}
            loading={loading}
            error={error}
        />
    );
};

export default LoginPage;