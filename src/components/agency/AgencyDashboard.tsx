import { LayoutDashboard, FileText, Shield, AlertTriangle, MapPin, TrendingUp, TrendingDown, Building } from 'lucide-react';
import DashboardLayout from '../DashboardLayout';
import type { User } from '../../App';

interface AgencyDashboardProps {
  user: User;
  onLogout: () => void;
}

const navigation = [
  { name: 'Dashboard', path: '/agency', icon: <LayoutDashboard className="w-5 h-5" /> },
  { name: 'Incident Log', path: '/agency/incidents', icon: <AlertTriangle className="w-5 h-5" /> },
  { name: 'Compliance', path: '/agency/compliance', icon: <FileText className="w-5 h-5" /> },
  { name: 'Enforcement', path: '/agency/enforcement', icon: <Shield className="w-5 h-5" /> },
];

const zones = [
  { name: 'Kaduna Central', vehicles: 45, overloads: 8, compliance: 82.2, status: 'warning' },
  { name: 'Zaria Road', vehicles: 38, overloads: 3, compliance: 92.1, status: 'good' },
  { name: 'Kawo', vehicles: 52, overloads: 12, compliance: 76.9, status: 'critical' },
  { name: 'Barnawa', vehicles: 29, overloads: 2, compliance: 93.1, status: 'good' },
  { name: 'Sabon Gari', vehicles: 41, overloads: 5, compliance: 87.8, status: 'warning' },
  { name: 'Tudun Wada', vehicles: 35, overloads: 9, compliance: 74.3, status: 'critical' },
];

const recentIncidents = [
  { id: 1, vehicle: 'V003', company: 'TransKaduna Ltd', location: 'Kawo', weight: 19200, time: '30 mins ago', severity: 'high' },
  { id: 2, vehicle: 'V008', company: 'Kaduna Express', location: 'Tudun Wada', weight: 18100, time: '1 hour ago', severity: 'medium' },
  { id: 3, vehicle: 'V021', company: 'Northern Logistics', location: 'Kaduna Central', weight: 19800, time: '2 hours ago', severity: 'high' },
];

export default function AgencyDashboard({ user, onLogout }: AgencyDashboardProps) {
  const totalVehicles = zones.reduce((sum, zone) => sum + zone.vehicles, 0);
  const totalOverloads = zones.reduce((sum, zone) => sum + zone.overloads, 0);
  const avgCompliance = (zones.reduce((sum, zone) => sum + zone.compliance, 0) / zones.length).toFixed(1);

  return (
    <DashboardLayout user={user} onLogout={onLogout} navigation={navigation}>
      <div className="space-y-6">
        {/* Agency Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
          <div className="flex items-center gap-3 mb-2">
            <Building className="w-8 h-8" />
            <h1 className="text-white">Kaduna State Transport Monitoring</h1>
          </div>
          <p className="text-blue-100">Real-time oversight of transport compliance across Kaduna State</p>
        </div>

        {/* State-wide Stats */}
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-blue-100 p-2 rounded-lg">
                <MapPin className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-gray-600">Active Vehicles</span>
            </div>
            <div className="text-3xl font-bold">{totalVehicles}</div>
            <p className="text-sm text-gray-500 mt-1">State-wide monitoring</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-red-100 p-2 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <span className="text-gray-600">Overload Cases</span>
            </div>
            <div className="text-3xl font-bold">{totalOverloads}</div>
            <p className="text-sm text-red-600 mt-1 flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              Today
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-green-100 p-2 rounded-lg">
                <FileText className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-gray-600">Avg Compliance</span>
            </div>
            <div className="text-3xl font-bold">{avgCompliance}%</div>
            <p className="text-sm text-green-600 mt-1 flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              +2.3% from last month
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Shield className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-gray-600">Hot Zones</span>
            </div>
            <div className="text-3xl font-bold">6</div>
            <p className="text-sm text-gray-500 mt-1">Monitored areas</p>
          </div>
        </div>

        {/* Kaduna State Heatmap */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="mb-6">Transport Compliance Heatmap</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {zones.map((zone) => (
              <div
                key={zone.name}
                className={`border-2 rounded-xl p-4 ${
                  zone.status === 'critical' ? 'border-red-200 bg-red-50' :
                  zone.status === 'warning' ? 'border-yellow-200 bg-yellow-50' :
                  'border-green-200 bg-green-50'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-gray-900 mb-1">{zone.name}</h4>
                    <p className="text-sm text-gray-600">{zone.vehicles} vehicles</p>
                  </div>
                  <div className={`w-3 h-3 rounded-full ${
                    zone.status === 'critical' ? 'bg-red-500' :
                    zone.status === 'warning' ? 'bg-yellow-500' :
                    'bg-green-500'
                  } animate-pulse`}></div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Overloads Today:</span>
                    <span className={`font-bold ${
                      zone.overloads > 10 ? 'text-red-600' :
                      zone.overloads > 5 ? 'text-yellow-600' :
                      'text-green-600'
                    }`}>
                      {zone.overloads}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Compliance:</span>
                    <span className={`font-bold ${
                      zone.compliance < 80 ? 'text-red-600' :
                      zone.compliance < 90 ? 'text-yellow-600' :
                      'text-green-600'
                    }`}>
                      {zone.compliance}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Incidents */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3>Recent Overload Incidents</h3>
            <a href="/agency/incidents" className="text-blue-600 hover:underline">View All</a>
          </div>
          <div className="space-y-4">
            {recentIncidents.map((incident) => (
              <div
                key={incident.id}
                className={`border-2 rounded-lg p-4 ${
                  incident.severity === 'high' ? 'border-red-200 bg-red-50' : 'border-yellow-200 bg-yellow-50'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-3 py-1 bg-gray-900 text-white rounded font-bold text-sm">
                        {incident.vehicle}
                      </span>
                      <span className="text-gray-700">{incident.company}</span>
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        incident.severity === 'high' 
                          ? 'bg-red-100 text-red-700' 
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {incident.severity === 'high' ? 'Critical' : 'Medium'}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {incident.location}
                      </span>
                      <span>Weight: <strong>{incident.weight.toLocaleString()} kg</strong></span>
                      <span>{incident.time}</span>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm whitespace-nowrap">
                    Take Action
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
