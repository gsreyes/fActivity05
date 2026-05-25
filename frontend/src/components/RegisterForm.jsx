import { useState } from 'react';

function RegisterForm({ onSuccess }) {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [status, setStatus] = useState({ message: '', type: '' });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus({ message: '', type: '' });

    try {
      const res = await fetch('http://localhost/fActivity05/backend/api/register_api.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      
      if (res.ok || res.status === 201) {
        setStatus({ message: data.message || 'Registration successful!', type: 'success' });
        setTimeout(onSuccess, 1500); 
      } else {
        setStatus({ message: data.error || 'Registration failed.', type: 'error' });
      }
    } catch (err) {
      setStatus({ message: 'Connection error.', type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {status.message && (
        <div className={`p-3 rounded-md text-sm font-medium border ${status.type === 'error' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200'}`}>
          {status.message}
        </div>
      )}
      
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1">Username</label>
        <input type="text" name="username" required className="w-full p-2.5 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none" placeholder="JuanDelaCruz" onChange={handleChange} />
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1">Email</label>
        <input type="email" name="email" required className="w-full p-2.5 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none" placeholder="email@portal.com" onChange={handleChange} />
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1">Password</label>
        <input type="password" name="password" required className="w-full p-2.5 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none" placeholder="********" onChange={handleChange} />
      </div>
        
      <button type="submit" disabled={isLoading} className="w-full bg-blue-600 text-white font-medium p-2.5 rounded-md hover:bg-blue-700 transition-colors mt-2 disabled:bg-blue-400">
        {isLoading ? 'Creating Account...' : 'Register'}
      </button>
    </form>
  );
}

export default RegisterForm;