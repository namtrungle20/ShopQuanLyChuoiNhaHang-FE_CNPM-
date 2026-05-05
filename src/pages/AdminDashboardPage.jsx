import { useDashboardController } from '../controllers/admin/Dashboard.controller';
import DashboardView from '../views/admin/dashboard/DashboardView';

const AdminDashboardPage = () => {
    const { data, loading, error } = useDashboardController();

    return <DashboardView data={data} loading={loading} error={error} />;
};

export default AdminDashboardPage;