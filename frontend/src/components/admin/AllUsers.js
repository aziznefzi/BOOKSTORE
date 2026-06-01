import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/AuthContext';
import { Users, Shield, User, Mail, Calendar } from 'lucide-react';
import { API_URL } from '../../config';

function AllUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin } = useAuth();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch(`${API_URL}/admin/users`, {
          method: "GET",
          credentials: "include",
          headers: {
            'Content-Type': 'application/json'
          }
        });

        if (res.status === 401 || res.status === 403) {
          setError('Not authorized');
          navigate("/", { replace: true });
          return;
        }

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();
        setUsers(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching users:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    if (isAuthenticated && isAdmin) {
      fetchUsers();
    } else {
      navigate("/", { replace: true });
    }
  }, [navigate, isAuthenticated, isAdmin]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-24">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-16">
        <p className="text-sm font-semibold text-rose-500 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-950/30 rounded-xl p-4 inline-block">
          Error loading users: {error}
        </p>
      </div>
    );
  }

  return (
    <div className="py-6">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 pb-4 border-b border-gray-100 dark:border-gray-850">
        <div>
          <h3 className="m-0 text-xl font-black text-gray-900 dark:text-white uppercase pb-0 h-auto after:hidden">
            User Accounts
          </h3>
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-1">
            Displaying all {users.length} registered user profiles and administrators.
          </p>
        </div>
      </div>

      {/* Users table */}
      <div className="bg-white dark:bg-gray-800/10 border border-gray-150/60 dark:border-gray-800/40 rounded-3xl overflow-hidden shadow-lg shadow-indigo-500/5 dark:shadow-black/20">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-gray-900/40 border-b border-gray-100 dark:border-gray-850">
                <th className="px-6 py-4 text-[10px] font-black text-gray-450 dark:text-gray-500 uppercase tracking-wider">User Details</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-450 dark:text-gray-500 uppercase tracking-wider">Email Address</th>
                <th className="px-6 py-4 text-[10px] font-black text-gray-450 dark:text-gray-500 uppercase tracking-wider">Access Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-850">
              {users.map((u) => (
                <tr key={u._id} className="hover:bg-slate-50/50 dark:hover:bg-gray-800/5 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-sm">
                        {u.name ? u.name.charAt(0).toUpperCase() : <User size={14} />}
                      </div>
                      <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                        {u.name || "Anonymous"}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 font-medium">
                      <Mail size={14} className="text-gray-400" />
                      <span>{u.email}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                      u.role === 'admin' 
                        ? 'bg-rose-550/10 text-rose-500 dark:bg-rose-500/10 dark:text-rose-455' 
                        : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/20 dark:text-indigo-400'
                    }`}>
                      {u.role === 'admin' ? <Shield size={10} /> : <User size={10} />}
                      {u.role || 'user'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AllUsers;
