import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';

export const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await register(email, password, name);
      toast.success('Account created successfully!');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-8 text-center" data-testid="register-title">Register</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6" data-testid="register-form">
          <div>
            <label className="block text-xs uppercase tracking-widest mb-2">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border-b border-neutral-300 bg-transparent px-0 py-4 focus:border-black focus:outline-none placeholder:text-neutral-400"
              placeholder="Your name"
              required
              data-testid="name-input"
            />
          </div>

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
              minLength={6}
              data-testid="password-input"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 bg-neutral-900 text-white uppercase tracking-widest text-xs font-bold hover:bg-neutral-800 transition-colors disabled:opacity-50"
            data-testid="register-button"
          >
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p className="text-center text-sm text-neutral-600 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-neutral-900 underline" data-testid="login-link">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};