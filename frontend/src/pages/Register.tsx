import { useState } from 'react';
import api from '../services/api';
import { useNavigate, Link } from 'react-router-dom';
import './Auth.css'; // Import CSS vừa tạo

function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e: any) => {
    e.preventDefault();
    try {
      // Gọi API đăng ký (Cần đảm bảo Backend có endpoint này)
      await api.post('/auth/register', { email, password, name });
      alert('Đăng ký thành công! Vui lòng đăng nhập.');
      navigate('/login');
    } catch (err: any) {
      alert('Đăng ký thất bại: ' + (err.response?.data?.message || 'Lỗi server'));
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>Đăng ký tài khoản</h2>
        <form onSubmit={handleRegister}>
          <div className="form-group">
            <input 
              type="text" placeholder="Họ và tên" required 
              value={name} onChange={(e) => setName(e.target.value)} 
            />
          </div>
          <div className="form-group">
            <input 
              type="email" placeholder="Email" required 
              value={email} onChange={(e) => setEmail(e.target.value)} 
            />
          </div>
          <div className="form-group">
            <input 
              type="password" placeholder="Mật khẩu" required 
              value={password} onChange={(e) => setPassword(e.target.value)} 
            />
          </div>
          <button type="submit" className="auth-button">Đăng ký ngay</button>
        </form>
        <Link to="/login" className="auth-link">Đã có tài khoản? Đăng nhập</Link>
      </div>
    </div>
  );
}

export default Register;