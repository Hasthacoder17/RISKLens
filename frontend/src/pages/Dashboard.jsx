import RiskCard from '../components/RiskCard';

const Dashboard = () => {
  const portfolioMetrics = {
    nav: { value: '$125,450.00', subtitle: 'Net Asset Value', isGold: true },
    var: { value: '-$2,850.00', subtitle: 'Daily VaR (95%)', isGold: false },
    sharpe: { value: '1.42', subtitle: 'Sharpe Ratio', isGold: false },
    beta: { value: '1.18', subtitle: 'Portfolio Beta', isGold: false },
    risk: { value: 'Moderate Exposure', subtitle: 'Risk Level', isGold: false }
  };

  const holdings = [
    { symbol: 'AAPL', name: 'Apple Inc.', weight: '35%', value: '$43,907.50', change: '+2.3%' },
    { symbol: 'MSFT', name: 'Microsoft Corp.', weight: '28%', value: '$35,126.00', change: '+1.8%' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', weight: '22%', value: '$27,599.00', change: '-0.5%' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', weight: '15%', value: '$18,817.50', change: '+3.1%' }
  ];

  return (
    <div className="space-y-6">
      {/* Live Ticker */}
      <LiveTicker />
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-text-1">Command Centre</h1>
        <p className="text-text-2">Real-time portfolio risk monitoring and analysis</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <RiskCard
          title="Net Asset Value"
          subtitle="Total portfolio value"
          value={portfolioMetrics.nav.value}
          isGold={portfolioMetrics.nav.isGold}
          glowColor="glow-gold"
          description="The total market value of all holdings in your portfolio"
          backContent={
            <div className="space-y-3">
              <div className="bg-base/50 rounded p-3">
                <h4 className="text-xs font-semibold text-text-3 mb-1">Asset Allocation</h4>
                <div className="space-y-1">
                  {holdings.map(holding => (
                    <div key={holding.symbol} className="flex justify-between text-xs">
                      <span className="text-text-2">{holding.symbol}</span>
                      <span className="text-text-1">{holding.weight}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-base/50 rounded p-3">
                <h4 className="text-xs font-semibold text-text-3 mb-1">Performance</h4>
                <p className="text-xs text-text-2">+12.4% YTD | +18.2% 1Y</p>
              </div>
            </div>
          }
        />

        <RiskCard
          title="Value at Risk"
          subtitle="95% confidence, 1-day"
          value={portfolioMetrics.var.value}
          isGold={portfolioMetrics.var.isGold}
          glowColor="glow-red"
          description="Maximum expected loss with 95% confidence over next trading day"
          backContent={
            <div className="space-y-3">
              <div className="bg-base/50 rounded p-3">
                <h4 className="text-xs font-semibold text-text-3 mb-1">VaR Breakdown</h4>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-text-2">1-Day VaR</span>
                    <span className="text-red">-$2,850</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-text-2">5-Day VaR</span>
                    <span className="text-red">-$6,380</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-text-2">10-Day VaR</span>
                    <span className="text-red">-$9,020</span>
                  </div>
                </div>
              </div>
            </div>
          }
        />

        <RiskCard
          title="Sharpe Ratio"
          subtitle="Risk-adjusted returns"
          value={portfolioMetrics.sharpe.value}
          isGold={portfolioMetrics.sharpe.isGold}
          glowColor="glow-green"
          description="Measures excess return per unit of risk (5.3% risk-free rate)"
          backContent={
            <div className="space-y-3">
              <div className="bg-base/50 rounded p-3">
                <h4 className="text-xs font-semibold text-text-3 mb-1">Risk Metrics</h4>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-text-2">Annual Return</span>
                    <span className="text-green">+18.2%</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-text-2">Volatility</span>
                    <span className="text-text-1">15.8%</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-text-2">Max Drawdown</span>
                    <span className="text-red">-8.4%</span>
                  </div>
                </div>
              </div>
            </div>
          }
        />

        <RiskCard
          title="Portfolio Beta"
          subtitle="Market sensitivity"
          value={portfolioMetrics.beta.value}
          isGold={portfolioMetrics.beta.isGold}
          glowColor="glow-navy"
          description="Portfolio volatility relative to S&P 500 (beta > 1 = more volatile)"
          backContent={
            <div className="space-y-3">
              <div className="bg-base/50 rounded p-3">
                <h4 className="text-xs font-semibold text-text-3 mb-1">Market Correlation</h4>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-text-2">S&P 500 Correlation</span>
                    <span className="text-text-1">0.87</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-text-2">Systematic Risk</span>
                    <span className="text-text-1">76%</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-text-2">Unsystematic Risk</span>
                    <span className="text-text-1">24%</span>
                  </div>
                </div>
              </div>
            </div>
          }
        />

        <RiskCard
          title="Risk Classification"
          subtitle="Current risk level"
          value={portfolioMetrics.risk.value}
          isGold={portfolioMetrics.risk.isGold}
          glowColor="glow-amber"
          description="Based on VaR as percentage of portfolio value"
          backContent={
            <div className="space-y-3">
              <div className="bg-base/50 rounded p-3">
                <h4 className="text-xs font-semibold text-text-3 mb-1">Risk Factors</h4>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-text-2">Concentration Risk</span>
                    <span className="text-amber">Medium</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-text-2">Sector Risk</span>
                    <span className="text-green">Low</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-text-2">Market Risk</span>
                    <span className="text-amber">Medium</span>
                  </div>
                </div>
              </div>
            </div>
          }
        />
      </div>

      {/* Holdings Table */}
      <div className="bg-surface border border-border-1 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-text-1 mb-4">Holdings</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-1">
                <th className="text-left py-2 px-4 text-sm font-semibold text-text-3">Symbol</th>
                <th className="text-left py-2 px-4 text-sm font-semibold text-text-3">Name</th>
                <th className="text-right py-2 px-4 text-sm font-semibold text-text-3">Weight</th>
                <th className="text-right py-2 px-4 text-sm font-semibold text-text-3">Value</th>
                <th className="text-right py-2 px-4 text-sm font-semibold text-text-3">Change</th>
              </tr>
            </thead>
            <tbody>
              {holdings.map(holding => (
                <tr key={holding.symbol} className="border-b border-border-1/50">
                  <td className="py-3 px-4 font-mono text-text-1">{holding.symbol}</td>
                  <td className="py-3 px-4 text-text-2">{holding.name}</td>
                  <td className="py-3 px-4 text-right text-text-1">{holding.weight}</td>
                  <td className="py-3 px-4 text-right font-mono text-text-1">{holding.value}</td>
                  <td className="py-3 px-4 text-right font-mono">
                    <span className={holding.change.startsWith('+') ? 'text-green' : 'text-red'}>
                      {holding.change}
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
};

export default Dashboard;
