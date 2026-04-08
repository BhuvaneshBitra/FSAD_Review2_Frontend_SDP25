import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';
export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isSuccessAnim, setIsSuccessAnim] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: username, password }),
      });
      const data = await response.json();

      if (response.ok && data.success) {
        localStorage.setItem('currentUser', JSON.stringify(data.user));
        setIsSuccessAnim(true);
        setTimeout(() => {
          if (data.user.role === 'admin') {
            navigate('/admin');
          } else {
            navigate('/user');
          }
        }, 500); // Wait for pulseSuccess animation to complete
      } else {
        alert(data.message || 'Invalid username or password!');
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('Failed to connect to backend server.');
    }
  };

  return (
    <div className={`login ${isSuccessAnim ? 'success-animation' : ''}`}>
      <h2>Login to Digital Library</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
