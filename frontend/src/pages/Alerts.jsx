import { Bell, History, Mail, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Alerts = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-text-1">Surveillance</h1>
        <p className="text-text-2">Alert threshold settings and notification management</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface border border-border-1 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-text-1 mb-4">Alert Configuration</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-1 mb-2">VaR Threshold</label>
              <input type="number" className="w-full px-3 py-2 bg-base border border-border-1 rounded text-text-1" placeholder="$5000" />
            </div>
            <div>
              <label className="flex items-center gap-3">
                <input type="checkbox" className="w-4 h-4 text-navy rounded" />
                <div>
                  <div className="font-medium text-text-1">Email Notifications</div>
                  <div className="text-sm text-text-2">Get alerts when VaR exceeds threshold</div>
                </div>
              </label>
            </div>
          </div>
        </div>

        <div className="bg-surface border border-border-1 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-text-1 mb-4">Notification Settings</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-1 mb-2">Alert Email</label>
              <input type="email" className="w-full px-3 py-2 bg-base border border-border-1 rounded text-text-1" placeholder="alerts@risklens.com" />
            </div>
            <div>
              <label className="flex items-center gap-3">
                <input type="checkbox" className="w-4 h-4 text-navy rounded" defaultChecked />
                <div>
                  <div className="font-medium text-text-1">Daily Risk Summary</div>
                  <div className="text-sm text-text-2">Receive daily portfolio risk reports</div>
                </div>
              </label>
            </div>
            <div>
              <label className="flex items-center gap-3">
                <input type="checkbox" className="w-4 h-4 text-navy rounded" />
                <div>
                  <div className="font-medium text-text-1">Real-time Alerts</div>
                  <div className="text-sm text-text-2">Instant notifications for threshold breaches</div>
                </div>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface border border-border-1 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-text-1 mb-4">Test Alert System</h2>
          <div className="space-y-4">
            <button className="w-full px-4 py-2 bg-navy text-white rounded hover:bg-navy2 transition-colors flex items-center justify-center gap-2">
              <Mail className="w-4 h-4" />
              Send Test Email
            </button>
            <div className="text-sm text-text-3">
              Send a test alert to verify your email configuration and delivery
            </div>
          </div>
        </div>

        <div className="bg-surface border border-border-1 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-text-1 mb-4">Alert History</h2>
          <div className="space-y-4">
            <button 
              onClick={() => navigate('/surveillance-log')}
              className="w-full px-4 py-2 bg-navy text-white rounded hover:bg-navy2 transition-colors flex items-center justify-center gap-2"
            >
              <History className="w-4 h-4" />
              View History
            </button>
            <div className="text-sm text-text-3">
              View all historical alerts, including successful deliveries and failures
            </div>
          </div>
        </div>
      </div>

      <div className="bg-surface border border-border-1 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-text-1 mb-4">Alert Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-base/50 rounded-lg">
            <Bell className="w-8 h-8 text-navy mx-auto mb-2" />
            <div className="text-2xl font-bold text-text-1">8</div>
            <div className="text-sm text-text-2">Total Alerts</div>
          </div>
          <div className="text-center p-4 bg-base/50 rounded-lg">
            <Mail className="w-8 h-8 text-green mx-auto mb-2" />
            <div className="text-2xl font-bold text-green">6</div>
            <div className="text-sm text-text-2">Successfully Sent</div>
          </div>
          <div className="text-center p-4 bg-base/50 rounded-lg">
            <Settings className="w-8 h-8 text-red mx-auto mb-2" />
            <div className="text-2xl font-bold text-red">2</div>
            <div className="text-sm text-text-2">Failed</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alerts;
