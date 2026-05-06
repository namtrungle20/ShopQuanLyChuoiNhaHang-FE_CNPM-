import { useParams } from 'react-router-dom';

export default function PlaceholderPage() {
    const { feature } = useParams(); // nếu dùng route động, không thì hardcode
    return (
        <div className="card p-lg text-center">
            <h2>🚧 Tính năng đang được phát triển</h2>
            <p className="text-secondary">Chức năng này sẽ sớm được bổ sung.</p>
        </div>
    );
}