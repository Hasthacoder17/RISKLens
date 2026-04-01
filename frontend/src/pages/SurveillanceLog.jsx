import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, CheckCircle, XCircle, Clock, Calendar, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SurveillanceLog = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, sent, failed
  const navigate = useNavigate();

  // Mock data - in real app, this would come from API
  useEffect(() => {
    const generateMockAlerts = () => {
      const mockAlerts = [
        {
          id: '1',
          date: new Date('2024-03-19T16:30:00'),
          varValue: 3850.00,
          threshold: 3000.00,
          status: 'sent',
          riskLevel: 'Elevated Exposure',
          portfolioValue: 125450.00,
          userEmail: 'user@example.com'
        },
        {
          id: '2',
          date: new Date('2024-03-18T16:30:00'),
          varValue: 2750.00,
          threshold: 3000.00,
          status: 'sent',
          riskLevel: 'Moderate Exposure',
          portfolioValue: 122300.00,
          userEmail: 'user@example.com'
        },
        {
          id: '3',
          date: new Date('2024-03-17T16:30:00'),
          varValue: 4200.00,
          threshold: 3000.00,
          status: 'failed',
          riskLevel: 'Elevated Exposure',
          portfolioValue: 118900.00,
          userEmail: 'user@example.com',
          error: 'SMTP connection timeout'
        },
        {
          id: '4',
          date: new Date('2024-03-16T16:30:00'),
          varValue: 3150.00,
          threshold: 3000.00,
          status: 'sent',
          riskLevel: 'Moderate Exposure',
          portfolioValue: 121750.00,
          userEmail: 'user@example.com'
        },
        {
          id: '5',
          date: new Date('2024-03-15T16:30:00'),
          varValue: 2900.00,
          threshold: 3000.00,
          status: 'sent',
          riskLevel: 'Contained Exposure',
          portfolioValue: 124200.00,
          userEmail: 'user@example.com'
        },
        {
          id: '6',
          date: new Date('2024-03-14T16:30:00'),
          varValue: 3950.00,
          threshold: 3000.00,
          status: 'sent',
          riskLevel: 'Elevated Exposure',
          portfolioValue: 119800.00,
          userEmail: 'user@example.com'
        },
        {
          id: '7',
          date: new Date('2024-03-13T16:30:00'),
          varValue: 2600.00,
          threshold: 3000.00,
          status: 'sent',
          riskLevel: 'Contained Exposure',
          portfolioValue: 123500.00,
          userEmail: 'user@example.com'
        },
        {
          id: '8',
          date: new Date('2024-03-12T16:30:00'),
          varValue: 4100.00,
          threshold: 3000.00,
          status: 'failed',
          riskLevel: 'Elevated Exposure',
          portfolioValue: 117300.00,
          userEmail: 'user@example.com',
          error: 'Email service unavailable'
        }
      ];

      setAlerts(mockAlerts);
      setLoading(false);
    };

    generateMockAlerts();
  }, []);

  const filteredAlerts = alerts.filter(alert => {
    if (filter === 'all') return true;
    return alert.status === filter;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'sent':
        return <CheckCircle className="w-4 h-4 text-green" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red" />;
      default:
        return <Clock className="w-4 h-4 text-text-3" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'sent':
        return 'text-green';
      case 'failed':
        return 'text-red';
      default:
        return 'text-text-3';
    }
  };

  const getRiskLevelColor = (riskLevel) => {
    switch (riskLevel) {
      case 'Elevated Exposure':
        return 'text-red';
      case 'Moderate Exposure':
        return 'text-amber';
      case 'Contained Exposure':
        return 'text-green';
      default:
        return 'text-text-2';
    }
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const GlassCard = ({ children, className = '' }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`
        relative backdrop-blur-md bg-surface/80 border border-border-1/50
        rounded-xl p-6 shadow-lg
        before:absolute before:inset-0 before:rounded-xl
        before:bg-gradient-to-br before:from-white/5 before:to-transparent
        before:z-0
        ${className}
      `}
    >
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-text-1">Surveillance Log</h1>
          <p className="text-text-2">Historical alert notifications and risk events</p>
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-surface border border-border-1 rounded-xl p-6 animate-pulse">
              <div className="space-y-4">
                <div className="h-4 bg-base rounded w-1/4"></div>
                <div className="h-3 bg-base rounded w-1/2"></div>
                <div className="h-3 bg-base rounded w-3/4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-text-1">Surveillance Log</h1>
          <p className="text-text-2">Historical alert notifications and risk events</p>
        </div>
        <button
          onClick={() => navigate('/alerts')}
          className="px-4 py-2 bg-navy text-white rounded-lg hover:bg-navy2 transition-colors flex items-center gap-2"
        >
          <AlertTriangle className="w-4 h-4" />
          Alert Settings
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="bg-surface/50 border border-border-1 rounded-lg p-1 flex gap-1">
        {['all', 'sent', 'failed'].map((filterOption) => (
          <button
            key={filterOption}
            onClick={() => setFilter(filterOption)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              filter === filterOption
                ? 'bg-navy text-white'
                : 'text-text-2 hover:text-text-1 hover:bg-base/50'
            }`}
          >
            {filterOption === 'all' && 'All Alerts'}
            {filterOption === 'sent' && 'Sent'}
            {filterOption === 'failed' && 'Failed'}
          </button>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <GlassCard>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-navy/20 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-navy" />
            </div>
            <div>
              <div className="text-sm text-text-3">Total Alerts</div>
              <div className="text-xl font-bold text-text-1">{alerts.length}</div>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green/20 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green" />
            </div>
            <div>
              <div className="text-sm text-text-3">Successfully Sent</div>
              <div className="text-xl font-bold text-green">
                {alerts.filter(a => a.status === 'sent').length}
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red/20 rounded-lg flex items-center justify-center">
              <XCircle className="w-5 h-5 text-red" />
            </div>
            <div>
              <div className="text-sm text-text-3">Failed</div>
              <div className="text-xl font-bold text-red">
                {alerts.filter(a => a.status === 'failed').length}
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-amber" />
            </div>
            <div>
              <div className="text-sm text-text-3">Elevated Risk</div>
              <div className="text-xl font-bold text-amber">
                {alerts.filter(a => a.riskLevel === 'Elevated Exposure').length}
              </div>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Alert Timeline */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredAlerts.map((alert) => (
            <GlassCard key={alert.id}>
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(alert.status)}
                    <div>
                      <div className="font-semibold text-text-1">
                        VaR Alert Triggered
                      </div>
                      <div className="text-sm text-text-3 flex items-center gap-2">
                        <Calendar className="w-3 h-3" />
                        {formatDate(alert.date)}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-medium ${getStatusColor(alert.status)}`}>
                      {alert.status.toUpperCase()}
                    </span>
                    <span className={`text-sm font-medium ${getRiskLevelColor(alert.riskLevel)}`}>
                      {alert.riskLevel}
                    </span>
                  </div>
                </div>

                {/* Alert Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-text-3">VaR at Alert:</span>
                    <div className="font-mono font-semibold text-red">
                      ${alert.varValue.toLocaleString()}
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-text-3">Threshold:</span>
                    <div className="font-mono font-semibold text-text-1">
                      ${alert.threshold.toLocaleString()}
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-text-3">Portfolio Value:</span>
                    <div className="font-mono font-semibold text-gold">
                      ${alert.portfolioValue.toLocaleString()}
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-text-3">Exceeded by:</span>
                    <div className="font-mono font-semibold text-red">
                      ${(alert.varValue - alert.threshold).toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* Error Message (if failed) */}
                {alert.status === 'failed' && alert.error && (
                  <div className="bg-red/10 border border-red/30 rounded-lg p-3">
                    <div className="flex items-center gap-2 text-red text-sm">
                      <XCircle className="w-4 h-4" />
                      <span className="font-medium">Error:</span> {alert.error}
                    </div>
                  </div>
                )}

                {/* Additional Context */}
                <div className="flex items-center justify-between pt-3 border-t border-border-1/50">
                  <div className="text-xs text-text-3">
                    Recipient: {alert.userEmail}
                  </div>
                  <div className="text-xs text-text-3">
                    Risk Level: {alert.riskLevel}
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </AnimatePresence>
      </div>

      {filteredAlerts.length === 0 && (
        <GlassCard>
          <div className="text-center py-8">
            <AlertTriangle className="w-12 h-12 text-text-3 mx-auto mb-4" />
            <div className="text-text-3 mb-2">No alerts found</div>
            <div className="text-xs text-text-4">
              {filter === 'all' 
                ? 'No alerts have been triggered yet'
                : `No ${filter} alerts found`
              }
            </div>
          </div>
        </GlassCard>
      )}
    </div>
  );
};

export default SurveillanceLog;
