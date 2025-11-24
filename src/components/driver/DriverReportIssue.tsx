import { useState } from 'react';
import { Gauge, Clock, AlertTriangle, Scale, Send, CheckCircle } from 'lucide-react';
import DashboardLayout from '../DashboardLayout';
import type { User } from '../../App';

interface DriverReportIssueProps {
  user: User;
  onLogout: () => void;
}

const navigation = [
  { name: 'Dashboard', path: '/driver', icon: <Gauge className="w-5 h-5" /> },
  { name: 'Load History', path: '/driver/history', icon: <Clock className="w-5 h-5" /> },
  { name: 'Report Issue', path: '/driver/report-issue', icon: <AlertTriangle className="w-5 h-5" /> },
  { name: 'Settings', path: '/driver/settings', icon: <Scale className="w-5 h-5" /> },
];

export default function DriverReportIssue({ user, onLogout }: DriverReportIssueProps) {
  const [issueType, setIssueType] = useState('');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIssueType('');
      setDescription('');
    }, 3000);
  };

  const previousReports = [
    { id: 1, date: '2024-11-18', type: 'Sensor Fault', status: 'Resolved', priority: 'high' },
    { id: 2, date: '2024-11-15', type: 'Load Sensor Malfunction', status: 'In Progress', priority: 'medium' },
    { id: 3, date: '2024-11-10', type: 'Other Complaint', status: 'Resolved', priority: 'low' },
  ];

  return (
    <DashboardLayout user={user} onLogout={onLogout} navigation={navigation}>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Success Message */}
        {submitted && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-6 flex items-center gap-4">
            <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0" />
            <div>
              <h3 className="text-green-800 mb-1">Issue Reported Successfully</h3>
              <p className="text-green-700">Our technical team has been notified and will address this issue shortly.</p>
            </div>
          </div>
        )}

        {/* Report Form */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="mb-6">Report an Issue</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 mb-2">Issue Type *</label>
              <select
                value={issueType}
                onChange={(e) => setIssueType(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              >
                <option value="">Select issue type...</option>
                <option value="sensor_fault">Sensor Fault</option>
                <option value="load_sensor_malfunction">Load Sensor Malfunction</option>
                <option value="display_error">Display Error</option>
                <option value="calibration_issue">Calibration Issue</option>
                <option value="connectivity">Connectivity Problem</option>
                <option value="other">Other Complaint</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Vehicle ID</label>
              <input
                type="text"
                value={user.vehicleId}
                disabled
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Driver Name</label>
              <input
                type="text"
                value={user.name}
                disabled
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Description *</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows={6}
                placeholder="Please provide detailed information about the issue..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 text-white py-3 rounded-lg hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              Submit Report
            </button>
          </form>
        </div>

        {/* Previous Reports */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3>Previous Reports</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {previousReports.map((report) => (
              <div key={report.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="text-gray-900">{report.type}</h4>
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        report.priority === 'high' ? 'bg-red-100 text-red-700' :
                        report.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {report.priority.charAt(0).toUpperCase() + report.priority.slice(1)} Priority
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm">Reported on {report.date}</p>
                  </div>
                  <div>
                    <span className={`px-4 py-2 rounded-lg text-sm ${
                      report.status === 'Resolved' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {report.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Support Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="text-blue-900 mb-3">Need Immediate Assistance?</h3>
          <p className="text-blue-800 mb-4">For urgent issues, please contact our support team:</p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4">
              <p className="text-gray-600 text-sm mb-1">Emergency Hotline</p>
              <p className="text-blue-600">+234 800 NAURA 00</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <p className="text-gray-600 text-sm mb-1">Technical Support Email</p>
              <p className="text-blue-600">support@naura.gov.ng</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
