import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';

export const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(email, password);
      toast.success('Welcome back!');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-8 text-center" data-testid="login-title">Login</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6" data-testid="login-form">
          <div>
            <label className="block text-xs uppercase tracking-widest mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-b border-neutral-300 bg-transparent px-0 py-4 focus:border-black focus:outline-none placeholder:text-neutral-400"
              placeholder="your@email.com"
              required
              data-testid="email-input"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-b border-neutral-300 bg-transparent px-0 py-4 focus:border-black focus:outline-none placeholder:text-neutral-400"
              placeholder="Enter your password"
              required
              data-testid="password-input"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 bg-neutral-900 text-white uppercase tracking-widest text-xs font-bold hover:bg-neutral-800 transition-colors disabled:opacity-50"
            data-testid="login-button"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="text-center text-sm text-neutral-600 mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-neutral-900 underline" data-testid="register-link">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};