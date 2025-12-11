// src/pages/Login.tsx
import { useState } from 'react';
import api from '../services/api';
import { useNavigate, Link } from 'react-router-dom';
import './Auth.css'; // Import CSS chung

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: any) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.access_token); // Đảm bảo đúng key backend trả về
      navigate('/');
    } catch (err: any) {
      alert('Sai email hoặc mật khẩu');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>Đăng nhập Monday Clone</h2>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <input 
              type="email" placeholder="Email" required 
              value={email} onChange={(e) => setEmail(e.target.value)} 
            />
          </div>
          <div className="form-group">
            <input 
              type="password" placeholder="Password" required 
              value={password} onChange={(e) => setPassword(e.target.value)} 
            />
          </div>
          <button type="submit" className="auth-button">Đăng nhập</button>
        </form>
        <Link to="/register" className="auth-link">Chưa có tài khoản? Đăng ký</Link>
      </div>
    </div>
  );
}

export default Login;