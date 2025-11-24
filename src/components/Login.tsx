import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Truck, Mail, Lock, User } from 'lucide-react';
import type { User, UserRole } from '../App';

interface LoginProps {
  onLogin: (user: User) => void;
}

// Mock users for demonstration
const mockUsers = {
  driver: { id: '1', name: 'John Adamu', email: 'driver@naura.com', role: 'driver' as UserRole, vehicleId: 'V001' },
  fleet: { id: '2', name: 'Sarah Bello', email: 'fleet@naura.com', role: 'fleet' as UserRole },
  agency: { id: '3', name: 'FRSC Officer', email: 'agency@naura.com', role: 'agency' as UserRole },
  admin: { id: '4', name: 'System Admin', email: 'admin@naura.com', role: 'admin' as UserRole },
};

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('driver');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock authentication - in production, this would validate against backend
    const user = mockUsers[selectedRole];
    onLogin(user);
    navigate(`/${selectedRole}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center bg-emerald-600 rounded-full p-4 mb-4">
              <Truck className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-emerald-600 mb-2">NAURA</h1>
            <p className="text-gray-600">Smart Safety for Kaduna Transport</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 mb-2">Select Your Role</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  <option value="driver">Driver</option>
                  <option value="fleet">Fleet Manager</option>
                  <option value="agency">Government Agency</option>
                  <option value="admin">System Admin</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Email / Phone</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email or phone"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-emerald-600 hover:underline">
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 text-white py-3 rounded-lg hover:bg-emerald-700 transition-colors"
            >
              Login
            </button>
          </form>

          <div className="mt-6 p-4 bg-emerald-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Demo Credentials:</p>
            <p className="text-xs text-gray-500">Select any role and click Login to access the demo</p>
          </div>
        </div>
      </div>
    </div>
  );
}
