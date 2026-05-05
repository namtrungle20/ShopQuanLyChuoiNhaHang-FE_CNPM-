import { useState } from 'react';
import styles from './LoginView.module.css';

export default function LoginView({ onSubmit, loading, error }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (username && password) onSubmit(username, password);
    };

    return (
        <div className={styles.container}>
            <div className={styles.loginBox}>
                <h1 className={styles.title}>Đăng nhập</h1>
                <p className={styles.subtitle}>Hệ thống quản lý chuỗi nhà hàng Kim Long</p>

                <form onSubmit={handleSubmit}>
                    <div className={styles.formGroup}>
                        <label className={styles.label}>Tên đăng nhập</label>
                        <input
                            className={styles.input}
                            type="text"
                            value={username}
                            onChange={e => setUsername(e.target.value)}
                            placeholder="Nhập tên đăng nhập"
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Mật khẩu</label>
                        <input
                            className={styles.input}
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            placeholder="Nhập mật khẩu"
                        />
                    </div>

                    <button className={styles.button} type="submit" disabled={loading}>
                        {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
                    </button>
                </form>

                {error && (
                    <div className={styles.errorBox}>
                        <span className="badge badge-danger">{error}</span>
                    </div>
                )}
            </div>
        </div>
    );
}