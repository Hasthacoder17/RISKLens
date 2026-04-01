import React from 'react';
import RiskCard from './RiskCard';

const RiskCardDemo = () => {
  const sampleBackContent = (
    <>
      <div className="bg-base/50 rounded p-3 mb-3">
        <h4 className="text-xs font-semibold text-text-3 mb-2">Methodology</h4>
        <p className="text-xs text-text-2">
          Historical Simulation VaR uses 252 trading days of historical returns to calculate potential losses at 95% confidence level.
        </p>
      </div>
      
      <div className="bg-base/50 rounded p-3 mb-3">
        <h4 className="text-xs font-semibold text-text-3 mb-2">Current Risk Factors</h4>
        <ul className="text-xs text-text-2 space-y-1">
          <li>• Market volatility: +15% vs 30-day average</li>
          <li>• Sector concentration: Technology 35%</li>
          <li>• Geographic exposure: US 78%, International 22%</li>
        </ul>
      </div>
      
      <div className="bg-base/50 rounded p-3">
        <h4 className="text-xs font-semibold text-text-3 mb-2">Recommendation</h4>
        <p className="text-xs text-text-2">
          Consider diversifying into defensive sectors to reduce portfolio volatility during market downturns.
        </p>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-void p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-semibold text-text-1 mb-8">RiskCard Component Demo</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Gold Card (NAV) */}
          <div className="h-64">
            <RiskCard
              title="Net Asset Value"
              subtitle="Total portfolio value"
              value="$125,450.00"
              description="The total market value of all holdings in your portfolio"
              isGold={true}
              glowColor="glow-gold"
              backContent={sampleBackContent}
            />
          </div>

          {/* VaR Card */}
          <div className="h-64">
            <RiskCard
              title="Value at Risk"
              subtitle="95% confidence, 1-day horizon"
              value="-$2,850.00"
              description="Maximum expected loss with 95% confidence over next trading day"
              isGold={false}
              glowColor="glow-red"
              backContent={sampleBackContent}
            />
          </div>

          {/* Sharpe Ratio Card */}
          <div className="h-64">
            <RiskCard
              title="Sharpe Ratio"
              subtitle="Risk-adjusted returns"
              value="1.42"
              description="Measures excess return per unit of risk (5.3% risk-free rate)"
              isGold={false}
              glowColor="glow-green"
              backContent={sampleBackContent}
            />
          </div>

          {/* Beta Card */}
          <div className="h-64">
            <RiskCard
              title="Portfolio Beta"
              subtitle="Market sensitivity"
              value="1.18"
              description="Portfolio volatility relative to S&P 500 (beta > 1 = more volatile)"
              isGold={false}
              glowColor="glow-navy"
              backContent={sampleBackContent}
            />
          </div>

          {/* Risk Level Card */}
          <div className="h-64">
            <RiskCard
              title="Risk Classification"
              subtitle="Current risk level"
              value="Moderate Exposure"
              description="Based on VaR as percentage of portfolio value"
              isGold={false}
              glowColor="glow-amber"
              backContent={sampleBackContent}
            />
          </div>

          {/* Card with Custom Content */}
          <div className="h-64">
            <RiskCard
              title="Scenario Engine"
              subtitle="What-if analysis"
              value="Interactive"
              description="Test portfolio performance under different scenarios"
              isGold={false}
              glowColor="glow-navy"
              backContent={sampleBackContent}
            >
              <div className="mt-4 space-y-3">
                <div className="text-xs text-text-3">Quick Scenarios:</div>
                <button 
                  className="w-full px-3 py-2 bg-navy text-white text-xs rounded hover:bg-navy2 transition-colors"
                  data-no-flip
                  onClick={(e) => e.stopPropagation()}
                >
                  Market Crash -20%
                </button>
                <button 
                  className="w-full px-3 py-2 bg-navy text-white text-xs rounded hover:bg-navy2 transition-colors"
                  data-no-flip
                  onClick={(e) => e.stopPropagation()}
                >
                  Bull Market +15%
                </button>
              </div>
            </RiskCard>
          </div>
        </div>

        <div className="mt-12 bg-surface border border-border-1 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-text-1 mb-4">Component Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-text-2">
            <div>
              <h3 className="font-semibold text-text-1 mb-2">3D Effects</h3>
              <ul className="space-y-1">
                <li>• Cursor-tracked perspective tilt on hover</li>
                <li>• 180° Y-axis flip animation</li>
                <li>• Top-edge highlight with linear gradient</li>
                <li>• Semantic glow effects on hover</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-text-1 mb-2">Interactive Features</h3>
              <ul className="space-y-1">
                <li>• Click to flip between front/back faces</li>
                <li>• Tooltips for financial terminology</li>
                <li>• Gold rule compliance (NAV only)</li>
                <li>• Prevents flip on interactive elements</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskCardDemo;
