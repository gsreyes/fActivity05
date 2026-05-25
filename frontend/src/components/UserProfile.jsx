import { useState } from 'react';

function UserProfile({ user, onUpdate }) {
    const [newEmail, setNewEmail] = useState(user.email);
    const [status, setStatus] = useState({ message: '', type: '' });
    const [isLoading, setIsLoading] = useState(false);

    const handleUpdate = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setStatus({ message: '', type: '' });

        try {
        const res = await fetch('http://localhost/fActivity05/backend/api/update_profile_api.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: user.id, email: newEmail })
        });
        
        const data = await res.json();
        
        if (res.ok) {
            setStatus({ message: data.message, type: 'success' });
            onUpdate({ email: newEmail });
        } else {
            setStatus({ message: data.error, type: 'error' });
        }
        } catch (err) {
        setStatus({ message: 'Failed to update profile.', type: 'error' });
        } finally {
        setIsLoading(false);
        }
    };

    return (
        <div className="max-w-lg bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Update Account</h2>
        
        {status.message && (
            <div className={`mb-4 p-3 rounded-md text-sm font-medium border ${status.type === 'error' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-green-50 text-green-700 border-green-200'}`}>
            {status.message}
            </div>
        )}

      <form onSubmit={handleUpdate} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Username</label>
          <input 
            type="text" 
            value={user.username} 
            disabled 
            className="w-full p-2.5 bg-slate-100 border border-slate-200 rounded-md text-slate-500 cursor-not-allowed"
          />
        </div>
        
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">New Email Address</label>
          <input 
            type="email" 
            required 
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            className="w-full p-2.5 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <button 
          type="submit" 
          disabled={isLoading || newEmail === user.email}
          className="bg-slate-800 text-white font-medium py-2.5 px-4 rounded-md hover:bg-slate-900 transition-colors disabled:bg-slate-300"
        >
          {isLoading ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}

export default UserProfile;