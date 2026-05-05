import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Button from '../components/common/Button';

export default function Signup() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('https://phil-crypto-backend-api.onrender.com/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.ok) {
        navigate('/signin'); // Send to login after successful registration
      } else {
        setError(data.message || 'Registration failed');
      }
    } catch (err) {
      setError('Server error. Please make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-[#0a0b0d]">
          Create your account
        </h2>
        <p className="mt-2 text-center text-sm text-[#5b616e]">
          Or{' '}
          <Link to="/signin" className="font-medium text-[#0052ff] hover:text-[#004ada]">
            sign in to your existing account
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-2xl sm:px-10 border border-[#eceff1]">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-[#0a0b0d]">Full Name</label>
              <div className="mt-1">
                <input
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="appearance-none block w-full px-4 py-3 border border-[#eceff1] rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#0052ff] focus:border-[#0052ff] sm:text-sm transition-colors"
                  placeholder="Satoshi Nakamoto"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0a0b0d]">Email address</label>
              <div className="mt-1">
                <input
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="appearance-none block w-full px-4 py-3 border border-[#eceff1] rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#0052ff] focus:border-[#0052ff] sm:text-sm transition-colors"
                  placeholder="satoshi@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0a0b0d]">Password<span className="text-[#cf202f] ml-2 text-xs font-bold">(Demo app – do not use your real password)</span></label>
              <div className="mt-1">
                <input
                  name="password"
                  type="password"
                  required
                  minLength="6"
                  value={formData.password}
                  onChange={handleChange}
                  className="appearance-none block w-full px-4 py-3 border border-[#eceff1] rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#0052ff] focus:border-[#0052ff] sm:text-sm transition-colors"
                  placeholder="Minimum 6 characters"
                />
              </div>
            </div>

            <div>
              <Button 
                type="submit" 
                disabled={loading}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-white bg-[#0052ff] hover:bg-[#004ada] focus:outline-none transition-colors disabled:opacity-50"
              >
                {loading ? 'Creating account...' : 'Create account'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}