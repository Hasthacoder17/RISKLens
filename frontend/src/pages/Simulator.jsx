import React, { useState } from 'react';
import RiskCard from '../components/RiskCard';

const Simulator = () => {
  const [weights, setWeights] = useState({
    AAPL: 35,
    MSFT: 28,
    GOOGL: 22,
    AMZN: 15
  });

  const [simulatedMetrics, setSimulatedMetrics] = useState({
    nav: '$125,450.00',
    var: '-$2,850.00',
    sharpe: '1.42',
    beta: '1.18',
    risk: 'Moderate Exposure'
  });

  const handleWeightChange = (symbol, newWeight) => {
    // Calculate the difference to redistribute
    const oldWeight = weights[symbol];
    const difference = newWeight - oldWeight;
    
    // Update the changed stock weight
    const newWeights = { ...weights, [symbol]: newWeight };
    
    // Redistribute the difference proportionally among other stocks
    const otherStocks = Object.keys(newWeights).filter(s => s !== symbol);
    const totalOtherWeight = otherStocks.reduce((sum, s) => sum + newWeights[s], 0);
    
    if (totalOtherWeight > 0) {
      otherStocks.forEach(stock => {
        const proportion = newWeights[stock] / totalOtherWeight;
        newWeights[stock] = Math.max(0, newWeights[stock] - (difference * proportion));
        newWeights[stock] = Math.round(newWeights[stock] * 10) / 10; // Round to 1 decimal
      });
    }
    
    // Normalize to ensure total is 100%
    const total = Object.values(newWeights).reduce((sum, w) => sum + w, 0);
    if (total !== 100) {
      const factor = 100 / total;
      Object.keys(newWeights).forEach(stock => {
        newWeights[stock] = Math.round(newWeights[stock] * factor * 10) / 10;
      });
    }
    
    setWeights(newWeights);
    
    // Simulate updated metrics based on new weights
    updateSimulatedMetrics(newWeights);
  };

  const updateSimulatedMetrics = (newWeights) => {
    // Simple simulation logic - in real app this would call backend API
    const aaplWeight = newWeights.AAPL;
    const msftWeight = newWeights.MSFT;
    const techConcentration = aaplWeight + msftWeight;
    
    let newVar = -2850;
    let newSharpe = 1.42;
    let newBeta = 1.18;
    let newRisk = 'Moderate Exposure';
    
    // Adjust metrics based on concentration
    if (techConcentration > 70) {
      newVar = -3800;
      newSharpe = 1.15;
      newBeta = 1.35;
      newRisk = 'Elevated Exposure';
    } else if (techConcentration > 50) {
      newVar = -3200;
      newSharpe = 1.28;
      newBeta = 1.25;
      newRisk = 'Moderate Exposure';
    } else {
      newVar = -2400;
      newSharpe = 1.55;
      newBeta = 1.05;
      newRisk = 'Contained Exposure';
    }
    
    setSimulatedMetrics({
      nav: '$125,450.00', // NAV stays constant in weight simulation
      var: `-$${Math.abs(newVar).toLocaleString()}`,
      sharpe: newSharpe.toFixed(2),
      beta: newBeta.toFixed(2),
      risk: newRisk
    });
  };

  const resetWeights = () => {
    const defaultWeights = { AAPL: 35, MSFT: 28, GOOGL: 22, AMZN: 15 };
    setWeights(defaultWeights);
    updateSimulatedMetrics(defaultWeights);
  };

  const stocks = [
    { symbol: 'AAPL', name: 'Apple Inc.', color: 'bg-blue-500' },
    { symbol: 'MSFT', name: 'Microsoft Corp.', color: 'bg-green-500' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', color: 'bg-yellow-500' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', color: 'bg-orange-500' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-text-1">Scenario Engine</h1>
        <p className="text-text-2">What-if analysis with dynamic portfolio weight adjustments</p>
      </div>

      {/* Risk Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <RiskCard
          title="Net Asset Value"
          subtitle="Total portfolio value"
          value={simulatedMetrics.nav}
          isGold={true}
          glowColor="glow-gold"
          description="Portfolio value remains constant during weight simulations"
        />

        <RiskCard
          title="Value at Risk"
          subtitle="95% confidence, 1-day"
          value={simulatedMetrics.var}
          isGold={false}
          glowColor={simulatedMetrics.risk === 'Elevated Exposure' ? 'glow-red' : 'glow-amber'}
          description="Simulated VaR based on current weight allocation"
          backContent={
            <div className="space-y-3">
              <div className="bg-base/50 rounded p-3">
                <h4 className="text-xs font-semibold text-text-3 mb-2">Impact Analysis</h4>
                <p className="text-xs text-text-2">
                  {simulatedMetrics.var === '-$3,800' && 'High tech concentration increases portfolio volatility and downside risk.'}
                  {simulatedMetrics.var === '-$3,200' && 'Moderate tech concentration provides balanced risk profile.'}
                  {simulatedMetrics.var === '-$2,400' && 'Diversified allocation reduces overall portfolio risk.'}
                </p>
              </div>
            </div>
          }
        />

        <RiskCard
          title="Sharpe Ratio"
          subtitle="Risk-adjusted returns"
          value={simulatedMetrics.sharpe}
          isGold={false}
          glowColor={parseFloat(simulatedMetrics.sharpe) > 1.3 ? 'glow-green' : 'glow-navy'}
          description="Risk-adjusted performance based on current allocation"
        />

        <RiskCard
          title="Portfolio Beta"
          subtitle="Market sensitivity"
          value={simulatedMetrics.beta}
          isGold={false}
          glowColor="glow-navy"
          description="Market correlation based on sector weighting"
        />

        <RiskCard
          title="Risk Classification"
          subtitle="Current risk level"
          value={simulatedMetrics.risk}
          isGold={false}
          glowColor={
            simulatedMetrics.risk === 'Elevated Exposure' ? 'glow-red' :
            simulatedMetrics.risk === 'Moderate Exposure' ? 'glow-amber' : 'glow-green'
          }
          description="Risk level based on VaR percentage and concentration"
        />
      </div>

      {/* Weight Controls */}
      <div className="bg-surface border border-border-1 rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-text-1">Portfolio Weight Simulator</h2>
          <button
            onClick={resetWeights}
            className="px-4 py-2 bg-navy text-white rounded hover:bg-navy2 transition-colors text-sm"
          >
            Reset Weights
          </button>
        </div>

        <div className="space-y-6">
          {stocks.map(stock => (
            <div key={stock.symbol} className="space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-text-1">{stock.symbol}</div>
                  <div className="text-sm text-text-2">{stock.name}</div>
                </div>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    value={weights[stock.symbol]}
                    onChange={(e) => handleWeightChange(stock.symbol, parseInt(e.target.value))}
                    className="w-32"
                    data-no-flip
                  />
                  <div className="w-12 text-right">
                    <div className="text-lg font-semibold text-text-1">{weights[stock.symbol]}%</div>
                  </div>
                </div>
              </div>
              
              {/* Visual weight bar */}
              <div className="w-full bg-base rounded-full h-2">
                <div
                  className={`${stock.color} h-2 rounded-full transition-all duration-300`}
                  style={{ width: `${weights[stock.symbol]}%` }}
                />
              </div>
            </div>
          ))}

          {/* Total Weight Indicator */}
          <div className="pt-4 border-t border-border-1">
            <div className="flex items-center justify-between">
              <span className="font-medium text-text-1">Total Weight</span>
              <span className={`font-semibold ${
                Math.abs(Object.values(weights).reduce((sum, w) => sum + w, 0) - 100) < 0.1 
                  ? 'text-green' 
                  : 'text-amber'
              }`}>
                {Object.values(weights).reduce((sum, w) => sum + w, 0).toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Allocation Chart */}
      <div className="bg-surface border border-border-1 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-text-1 mb-4">Current Allocation</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stocks.map(stock => (
            <div key={stock.symbol} className="text-center">
              <div className={`w-16 h-16 ${stock.color} rounded-full mx-auto mb-2 flex items-center justify-center`}>
                <span className="text-white font-bold">{weights[stock.symbol]}%</span>
              </div>
              <div className="font-medium text-text-1">{stock.symbol}</div>
              <div className="text-sm text-text-2">{stock.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Simulator;
