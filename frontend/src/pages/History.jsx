import { AlertTriangle, Calendar, Download, TrendingDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const History = () => {
  const [varData, setVarData] = useState([]);
  const [dateRange, setDateRange] = useState('30d');
  const [loading, setLoading] = useState(true);

  // Mock data - in real app, this would come from API
  useEffect(() => {
    const generateMockData = () => {
      const data = [];
      const today = new Date();
      
      for (let i = 30; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        
        // Generate realistic VaR data with some volatility
        const baseVaR = 2500;
        const randomVariation = (Math.random() - 0.5) * 1000;
        const trend = i * 20; // Slight upward trend over time
        const varValue = baseVaR + randomVariation + trend;
        
        data.push({
          date: date.toISOString().split('T')[0],
          displayDate: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          var: Math.round(varValue),
          sharpe: (1.2 + Math.random() * 0.6).toFixed(2),
          riskLevel: varValue > 3000 ? 'Elevated Exposure' : varValue > 2000 ? 'Moderate Exposure' : 'Contained Exposure'
        });
      }
      
      return data;
    };

    setLoading(true);
    setTimeout(() => {
      setVarData(generateMockData());
      setLoading(false);
    }, 1000);
  }, [dateRange]);

  const handleDownloadExcel = async () => {
    try {
      const response = await fetch('/api/export/var-history.xlsx');
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `risklens_var_history_${new Date().toISOString().split('T')[0]}.xlsx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Error downloading Excel:', error);
    }
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload[0]) {
      const data = payload[0].payload;
      return (
        <div className="bg-surface border border-border-1 rounded-lg p-3 shadow-lg">
          <p className="text-sm font-semibold text-text-1">{data.displayDate}</p>
          <p className="text-sm text-red">VaR: ${data.var.toLocaleString()}</p>
          <p className="text-sm text-text-2">Sharpe: {data.sharpe}</p>
          <p className="text-sm text-text-2">Risk: {data.riskLevel}</p>
        </div>
      );
    }
    return null;
  };

  const riskStats = {
    current: varData[0]?.var || 0,
    average: Math.round(varData.reduce((sum, d) => sum + d.var, 0) / varData.length) || 0,
    max: Math.max(...varData.map(d => d.var)) || 0,
    min: Math.min(...varData.map(d => d.var)) || 0
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-text-1">Risk Ledger</h1>
          <p className="text-text-2">VaR snapshot timeline and historical analysis</p>
        </div>
        <div className="bg-surface border border-border-1 rounded-lg p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-base rounded w-1/4"></div>
            <div className="h-64 bg-base rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-text-1">Risk Ledger</h1>
          <p className="text-text-2">VaR snapshot timeline and historical analysis</p>
        </div>
        <button
          onClick={handleDownloadExcel}
          className="flex items-center gap-2 px-4 py-2 bg-navy text-white rounded hover:bg-navy2 transition-colors"
        >
          <Download className="w-4 h-4" />
          Download Excel
        </button>
      </div>

      {/* Risk Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-surface border border-border-1 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-4 h-4 text-red" />
            <span className="text-sm font-medium text-text-3">Current VaR</span>
          </div>
          <div className="text-2xl font-bold text-red">${riskStats.current.toLocaleString()}</div>
        </div>
        
        <div className="bg-surface border border-border-1 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-4 h-4 text-navy" />
            <span className="text-sm font-medium text-text-3">Average VaR</span>
          </div>
          <div className="text-2xl font-bold text-text-1">${riskStats.average.toLocaleString()}</div>
        </div>
        
        <div className="bg-surface border border-border-1 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-amber" />
            <span className="text-sm font-medium text-text-3">Maximum VaR</span>
          </div>
          <div className="text-2xl font-bold text-amber">${riskStats.max.toLocaleString()}</div>
        </div>
        
        <div className="bg-surface border border-border-1 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-4 h-4 text-green" />
            <span className="text-sm font-medium text-text-3">Minimum VaR</span>
          </div>
          <div className="text-2xl font-bold text-green">${riskStats.min.toLocaleString()}</div>
        </div>
      </div>

      {/* Date Range Filter */}
      <div className="bg-surface border border-border-1 rounded-lg p-4">
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-text-1">Date Range:</span>
          <div className="flex gap-2">
            {['7d', '30d', '90d', '1y'].map(range => (
              <button
                key={range}
                onClick={() => setDateRange(range)}
                className={`px-3 py-1 rounded text-sm transition-colors ${
                  dateRange === range
                    ? 'bg-navy text-white'
                    : 'bg-base text-text-2 hover:text-text-1'
                }`}
              >
                {range === '7d' && '7 Days'}
                {range === '30d' && '30 Days'}
                {range === '90d' && '90 Days'}
                {range === '1y' && '1 Year'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* VaR Timeline Chart */}
      <div className="bg-surface border border-border-1 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-text-1 mb-4">VaR Timeline</h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={varData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-1)" />
              <XAxis 
                dataKey="displayDate" 
                stroke="var(--text-3)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--text-3)"
                fontSize={12}
                tickFormatter={(value) => `$${(value/1000).toFixed(1)}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine 
                y={riskStats.average} 
                stroke="var(--navy)" 
                strokeDasharray="5 5" 
                label="Average"
              />
              <Line 
                type="monotone" 
                dataKey="var" 
                stroke="var(--red)" 
                strokeWidth={2}
                dot={{ fill: 'var(--red)', r: 3 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Risk Level Distribution */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-surface border border-border-1 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-text-1 mb-3">Risk Distribution</h3>
          <div className="space-y-2">
            {['Contained Exposure', 'Moderate Exposure', 'Elevated Exposure'].map(level => {
              const count = varData.filter(d => d.riskLevel === level).length;
              const percentage = (count / varData.length) * 100;
              const color = level === 'Elevated Exposure' ? 'text-red' : 
                           level === 'Moderate Exposure' ? 'text-amber' : 'text-green';
              
              return (
                <div key={level} className="flex justify-between items-center">
                  <span className="text-sm text-text-2">{level}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-base rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${color.replace('text', 'bg')}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className={`text-sm font-medium ${color}`}>{percentage.toFixed(0)}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-surface border border-border-1 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-text-1 mb-3">Recent Alerts</h3>
          <div className="space-y-2">
            {varData.slice(0, 5).filter(d => d.var > 3000).map((day, index) => (
              <div key={index} className="flex justify-between items-center text-sm">
                <span className="text-text-2">{day.displayDate}</span>
                <span className="text-red font-medium">${day.var.toLocaleString()}</span>
              </div>
            ))}
            {varData.filter(d => d.var > 3000).length === 0 && (
              <p className="text-sm text-text-3">No high-risk periods in selected range</p>
            )}
          </div>
        </div>

        <div className="bg-surface border border-border-1 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-text-1 mb-3">Export Options</h3>
          <div className="space-y-2">
            <button
              onClick={handleDownloadExcel}
              className="w-full px-3 py-2 bg-navy text-white rounded hover:bg-navy2 transition-colors text-sm"
            >
              Download Full History (.xlsx)
            </button>
            <button className="w-full px-3 py-2 bg-base text-text-1 rounded hover:bg-base/80 transition-colors text-sm">
              Export to CSV (Coming Soon)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default History;
