import { useState } from 'react';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm'; 
import Dashboard from './components/Dashboard';

function App() {
  const [user, setUser] = useState(null);
  const [showRegister, setShowRegister] = useState(false);

  if (user) {
    return (
      <Dashboard 
        user={user} 
        onLogout={() => setUser(null)} 
        // Updated email
        onUserUpdate={(updatedData) => setUser({ ...user, ...updatedData })}
      />
    );
  }
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 border border-slate-200">
        <h1 className="text-3xl font-bold text-center text-slate-800 mb-2">
          User Portal
        </h1>
        <p className="text-center text-slate-500 mb-8 text-sm">
          {showRegister ? 'Create a new account' : 'Sign in to your account'}
        </p>
        
        {showRegister ? (
          <RegisterForm onSuccess={() => setShowRegister(false)} />
        ) : (
          <LoginForm onLogin={(userData) => setUser(userData)} />
        )}

        <div className="mt-6 text-center border-t border-slate-100 pt-4">
          <button 
            onClick={() => setShowRegister(!showRegister)}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
          >
            {showRegister ? 'Already have an account? Log in' : 'No account yet? Register here'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;