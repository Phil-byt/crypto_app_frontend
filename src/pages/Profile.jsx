import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';

export default function Profile() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        //We hit the protected backend route
        const res = await fetch('https://phil-crypto-backend-api.onrender.com/api/auth/profile', {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
        });

        if (res.ok) {
          const data = await res.json();
          setUserData(data);
        } else {
          // If token is invalid or missing, kicks back to login!
          navigate('/signin');
        }
      } catch (err) {
        setError('Failed to fetch profile data.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await fetch('https://phil-crypto-backend-api.onrender.com/api/auth/logout', {
        method: 'POST',
        credentials: 'include'
      });
      // Sends back to the homepage after logging out
      navigate('/');
    } catch (err) {
      console.error('Logout failed', err);
    }
  };

  if (loading) {
    return <div className="min-h-[60vh] flex justify-center items-center text-xl">Loading your secure dashboard...</div>;
  }

  return (
    <div className="bg-[#f4f5f6] min-h-[80vh] py-12 px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <div>
          <h1 className="text-[40px] tracking-tight text-[#0a0b0d] font-bold">Welcome back, {userData?.name}!</h1>
          <p className="text-[19px] text-[#5b616e] mt-2">Manage your account and view your dashboard.</p>
        </div>

        {error && <div className="text-red-500 bg-red-50 p-4 rounded-xl">{error}</div>}

        <div className="bg-white rounded-[2rem] p-10 shadow-sm border border-[#eceff1]">
          <h2 className="text-2xl font-bold mb-6">Profile Information</h2>
          
          <div className="space-y-6">
            <div className="flex flex-col border-b border-[#eceff1] pb-4">
              <span className="text-sm text-[#5b616e] font-medium">Full Name</span>
              <span className="text-lg text-[#0a0b0d] mt-1">{userData?.name}</span>
            </div>
            
            <div className="flex flex-col border-b border-[#eceff1] pb-4">
              <span className="text-sm text-[#5b616e] font-medium">Email Address</span>
              <span className="text-lg text-[#0a0b0d] mt-1">{userData?.email}</span>
            </div>

            <div className="flex flex-col border-b border-[#eceff1] pb-4">
              <span className="text-sm text-[#5b616e] font-medium">Account ID</span>
              <span className="text-sm font-mono text-gray-400 mt-1">{userData?._id}</span>
            </div>
          </div>

          <div className="mt-10">
            <Button 
              onClick={handleLogout}
              className="bg-red-50 text-red-600 px-8 py-3 rounded-full hover:bg-red-100 font-medium transition-colors"
            >
              Sign Out
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}