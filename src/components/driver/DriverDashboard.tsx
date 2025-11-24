import { useState, useEffect } from 'react';
import { Gauge, AlertTriangle, TrendingUp, Clock, Scale, CheckCircle } from 'lucide-react';
import DashboardLayout from '../DashboardLayout';
import type { User } from '../../App';

interface DriverDashboardProps {
  user: User;
  onLogout: () => void;
}

const navigation = [
  { name: 'Dashboard', path: '/driver', icon: <Gauge className="w-5 h-5" /> },
  { name: 'Load History', path: '/driver/history', icon: <Clock className="w-5 h-5" /> },
  { name: 'Report Issue', path: '/driver/report-issue', icon: <AlertTriangle className="w-5 h-5" /> },
  { name: 'Settings', path: '/driver/settings', icon: <Scale className="w-5 h-5" /> },
];

// Mock real-time weight simulation
const MAX_WEIGHT = 18000; // kg
const WARNING_THRESHOLD = 16000; // kg

export default function DriverDashboard({ user, onLogout }: DriverDashboardProps) {
  const [currentWeight, setCurrentWeight] = useState(14500);
  const [showAlert, setShowAlert] = useState(false);
  const [alertAcknowledged, setAlertAcknowledged] = useState(false);

  useEffect(() => {
    // Simulate weight fluctuation
    const interval = setInterval(() => {
      setCurrentWeight(prev => {
        const change = (Math.random() - 0.5) * 200;
        const newWeight = Math.max(12000, Math.min(20000, prev + change));
        
        if (newWeight > MAX_WEIGHT && !showAlert) {
          setShowAlert(true);
          setAlertAcknowledged(false);
        } else if (newWeight <= MAX_WEIGHT && showAlert && alertAcknowledged) {
          setShowAlert(false);
        }
        
        return newWeight;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [showAlert, alertAcknowledged]);

  const getStatusColor = () => {
    if (currentWeight <= WARNING_THRESHOLD) return 'bg-green-500';
    if (currentWeight <= MAX_WEIGHT) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getStatusText = () => {
    if (currentWeight <= WARNING_THRESHOLD) return 'Safe';
    if (currentWeight <= MAX_WEIGHT) return 'Warning';
    return 'Overloaded';
  };

  const getStatusBg = () => {
    if (currentWeight <= WARNING_THRESHOLD) return 'bg-green-50 border-green-200';
    if (currentWeight <= MAX_WEIGHT) return 'bg-yellow-50 border-yellow-200';
    return 'bg-red-50 border-red-200';
  };

  const weightPercentage = (currentWeight / MAX_WEIGHT) * 100;

  const recentAlerts = [
    { id: 1, time: '2 hours ago', message: 'Weight approaching limit', severity: 'warning' },
    { id: 2, time: '5 hours ago', message: 'Sensor calibrated successfully', severity: 'info' },
    { id: 3, time: 'Yesterday', message: 'Daily load limit reached', severity: 'warning' },
  ];

  return (
    <DashboardLayout user={user} onLogout={onLogout} navigation={navigation}>
      {/* Overload Alert Modal */}
      {showAlert && !alertAcknowledged && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-bounce-once">
            <div className="text-center">
              <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                <AlertTriangle className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-red-600 mb-4">⚠️ VEHICLE OVERLOADED</h2>
              <p className="text-gray-700 mb-2">
                Current Weight: <span className="font-bold">{currentWeight.toLocaleString()} kg</span>
              </p>
              <p className="text-gray-700 mb-6">
                Maximum Allowed: <span className="font-bold">{MAX_WEIGHT.toLocaleString()} kg</span>
              </p>
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <p className="text-red-800">
                  🚫 <strong>System Lock Activated</strong><br/>
                  Reduce load immediately to unlock vehicle
                </p>
              </div>
              <button
                onClick={() => setAlertAcknowledged(true)}
                className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors"
              >
                Acknowledge Alert
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto space-y-6">
        {/* Real-time Weight Status */}
        <div className={`border-2 rounded-2xl p-6 ${getStatusBg()}`}>
          <div className="flex items-center justify-between mb-4">
            <h2>Real-Time Load Status</h2>
            <div className={`px-4 py-2 rounded-full text-white ${getStatusColor()}`}>
              {getStatusText()}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-end gap-2 mb-2">
                <div className="text-5xl font-bold">{currentWeight.toLocaleString()}</div>
                <div className="text-2xl text-gray-600 pb-2">kg</div>
              </div>
              <p className="text-gray-600 mb-4">Current Vehicle Weight</p>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Load Progress</span>
                  <span>{weightPercentage.toFixed(1)}%</span>
                </div>
                <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      weightPercentage > 100 ? 'bg-red-500' :
                      weightPercentage > 88 ? 'bg-yellow-500' :
                      'bg-green-500'
                    }`}
                    style={{ width: `${Math.min(weightPercentage, 100)}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>0 kg</span>
                  <span className="text-yellow-600">Warning: {WARNING_THRESHOLD.toLocaleString()} kg</span>
                  <span className="text-red-600">Max: {MAX_WEIGHT.toLocaleString()} kg</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4">
              <h3 className="mb-4">Vehicle Information</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Vehicle ID:</span>
                  <span className="font-bold">{user.vehicleId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Driver:</span>
                  <span className="font-bold">{user.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Remaining Capacity:</span>
                  <span className={`font-bold ${currentWeight > MAX_WEIGHT ? 'text-red-600' : 'text-green-600'}`}>
                    {currentWeight > MAX_WEIGHT ? '-' : ''}{Math.abs(MAX_WEIGHT - currentWeight).toLocaleString()} kg
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sensor Status:</span>
                  <span className="flex items-center gap-1 text-green-600">
                    <CheckCircle className="w-4 h-4" />
                    Online
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">24</div>
            <p className="text-gray-600">Trips This Week</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-100 p-3 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">96.5%</div>
            <p className="text-gray-600">Compliance Rate</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-amber-100 p-3 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-amber-600" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">2</div>
            <p className="text-gray-600">Warnings Today</p>
          </div>
        </div>

        {/* Recent Alerts */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="mb-4">Recent Alerts</h3>
          <div className="space-y-3">
            {recentAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg"
              >
                <div className={`p-2 rounded-lg ${
                  alert.severity === 'warning' ? 'bg-yellow-100' : 'bg-blue-100'
                }`}>
                  <AlertTriangle className={`w-5 h-5 ${
                    alert.severity === 'warning' ? 'text-yellow-600' : 'text-blue-600'
                  }`} />
                </div>
                <div className="flex-1">
                  <p className="text-gray-900">{alert.message}</p>
                  <p className="text-sm text-gray-500 mt-1">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
