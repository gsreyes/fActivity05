import { useState } from 'react';

function LoginForm({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const res = await fetch('http://localhost/fActivity05/backend/api/login_api.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      const data = await res.json();
      
      if (res.ok) {
        onLogin(data.user);
      } else {
        setError(data.error || 'Login failed.');
      }
    } catch (err) {
      setError('Failed to connect to the server. Is XAMPP running?');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="p-3 bg-red-50 text-red-700 border border-red-200 rounded-md text-sm font-medium">
          {error}
        </div>
      )}
      
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
        <input 
          type="email" 
          required 
          className="w-full p-2.5 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          placeholder="email@portal.com"
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1">Password</label>
        <input 
          type="password" 
          required 
          className="w-full p-2.5 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          placeholder="********"
        />
      </div>
      <button 
        type="submit" 
        disabled={isLoading}
        className="w-full bg-blue-600 text-white font-medium p-2.5 rounded-md hover:bg-blue-700 transition-colors mt-2 disabled:bg-blue-400"
      >
        {isLoading ? 'Logging in...' : 'Log In'}
      </button>
    </form>
  );
}


export default LoginForm;