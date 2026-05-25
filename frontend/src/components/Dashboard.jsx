import { useState, useEffect } from 'react';
import UserProfile from './UserProfile';

function Dashboard({ user, onLogout, onUserUpdate }) {
  const [usersList, setUsersList] = useState([]);
  const [activeTab, setActiveTab] = useState('table'); 
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const fetchUsers = () => {
    fetch(`http://localhost/fActivity05/backend/api/get_users.php?role=${user.account_type}&id=${user.id}`)
      .then(res => res.json())
      .then(data => setUsersList(data))
      .catch(err => console.error("Error fetching data:", err));
  };

  useEffect(() => {
    fetchUsers();
  }, [user]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <nav className="bg-blue-900 text-white p-4 shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="font-bold text-xl tracking-wide">User Portal</div>
          
          <div className="relative">
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 text-slate-200 hover:text-white transition font-medium focus:outline-none"
            >
              {user.username}
              <svg 
                className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>

    
            {isDropdownOpen && (
              <div className="absolute right-0 mt-3 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-slate-200">
                <div className="px-4 py-3 border-b border-slate-100">
                  <p className="text-xs text-slate-500 uppercase font-semibold tracking-wider">Role</p>
                  <p className="text-sm font-bold text-slate-800 capitalize">{user.account_type}</p>
                </div>
                <button 
                  onClick={onLogout}
                  className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-slate-50 transition-colors font-medium"
                >
                  Log Out
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-6 mt-6">
        
        <div className="flex gap-4 mb-6 border-b border-slate-200 pb-2">
          <button onClick={() => setActiveTab('table')} className={`font-semibold pb-2 ${activeTab === 'table' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-800'}`}>Dashboard</button>
          <button onClick={() => setActiveTab('profile')} className={`font-semibold pb-2 ${activeTab === 'profile' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-800'}`}>My Account</button>
        </div>

        {activeTab === 'profile' ? (
          <UserProfile user={user} onUpdate={onUserUpdate} />
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-600 border-b border-slate-200 text-sm uppercase tracking-wider">
                  <th className="p-4 font-semibold">ID</th>
                  <th className="p-4 font-semibold">Username</th>
                  <th className="p-4 font-semibold">Email</th>
                  <th className="p-4 font-semibold">Role</th>
                  {(user.account_type === 'admin' || user.account_type === 'staff') && (
                    <th className="p-4 font-semibold text-right">Actions</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {usersList.map((u) => (
                  <tr key={u.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="p-4 text-slate-500">{u.id}</td>
                    <td className="p-4 font-medium text-slate-800">{u.username}</td>
                    <td className="p-4 text-slate-600">{u.email}</td>
                    <td className="p-4">
                      <span className="capitalize text-sm font-medium">{u.account_type}</span>
                    </td>
                    {(user.account_type === 'admin' || user.account_type === 'staff') && (
                      <td className="p-4 text-right">
                        <button className="text-blue-600 hover:text-blue-800 text-sm font-semibold transition">Edit</button>
                      </td>
                    )}
                  </tr>
                ))}
                {usersList.length === 0 && (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-slate-500">No records found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default Dashboard;