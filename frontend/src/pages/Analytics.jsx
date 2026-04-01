import { Activity, AlertTriangle } from 'lucide-react';
import React, { useEffect, useState } from 'react';

const Analytics = () => {
  const [correlationData, setCorrelationData] = useState({});
  const [stressTestData, setStressTestData] = useState({});
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tickers] = useState(['AAPL', 'MSFT', 'GOOGL', 'AMZN']);

  // Mock data - in real app, this would come from API
  useEffect(() => {
    const generateMockData = () => {
      // Mock correlation matrix
      const mockCorrelation = {};
      tickers.forEach(ticker1 => {
        mockCorrelation[ticker1] = {};
        tickers.forEach(ticker2 => {
          if (ticker1 === ticker2) {
            mockCorrelation[ticker1][ticker2] = 1.0;
          } else {
            // Generate realistic correlation values
            const correlation = (Math.random() - 0.5) * 1.2; // Range: -0.6 to 0.6
            mockCorrelation[ticker1][ticker2] = Math.round(correlation * 100) / 100;
          }
        });
      });

      // Mock stress test data
      const mockStressTests = {
        CRISIS_2008: {
          scenario: 'CRISIS_2008',
          originalValue: 125450.00,
          stressedValue: 75270.00,
          lossAmount: 50180.00,
          lossPercentage: 40.0,
          currentVaR: 2850.00,
          exceedsVaR: true,
          scenarioDescription: '2008 Financial Crisis'
        },
        COVID_2020: {
          scenario: 'COVID_2020',
          originalValue: 125450.00,
          stressedValue: 87815.00,
          lossAmount: 37635.00,
          lossPercentage: 30.0,
          currentVaR: 2850.00,
          exceedsVaR: true,
          scenarioDescription: 'COVID-19 Pandemic'
        },
        RATE_HIKE: {
          scenario: 'RATE_HIKE',
          originalValue: 125450.00,
          stressedValue: 106632.50,
          lossAmount: 18817.50,
          lossPercentage: 15.0,
          currentVaR: 2850.00,
          exceedsVaR: true,
          scenarioDescription: 'Interest Rate Hike'
        }
      };

      setCorrelationData(mockCorrelation);
      setStressTestData(mockStressTests);
      setLoading(false);
    };

    setLoading(true);
    setTimeout(() => {
      generateMockData();
    }, 1000);
  }, [tickers]);

  const getCorrelationColor = (value) => {
    // Map correlation values from -1 to 1 to color scale
    if (value > 0) {
      // Positive correlation: green intensity
      const intensity = Math.floor(value * 255);
      return `rgba(34, 197, 94, ${intensity / 255})`; // --green
    } else {
      // Negative correlation: red intensity
      const intensity = Math.floor(Math.abs(value) * 255);
      return `rgba(239, 68, 68, ${intensity / 255})`; // --red
    }
  };

  const handleStressTestClick = (scenario) => {
    setSelectedScenario(scenario);
  };

  const currentStressTest = selectedScenario ? stressTestData[selectedScenario] : null;

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-text-1">Exposure Analysis</h1>
          <p className="text-text-2">Sector allocation, beta analysis, and correlation metrics</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-surface border border-border-1 rounded-lg p-6">
            <div className="animate-pulse space-y-4">
              <div className="h-4 bg-base rounded w-1/4"></div>
              <div className="h-48 bg-base rounded"></div>
            </div>
          </div>
          <div className="bg-surface border border-border-1 rounded-lg p-6">
            <div className="animate-pulse space-y-4">
              <div className="h-4 bg-base rounded w-1/4"></div>
              <div className="h-48 bg-base rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-text-1">Exposure Analysis</h1>
        <p className="text-text-2">Sector allocation, beta analysis, and correlation metrics</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Correlation Heatmap */}
        <div className="bg-surface border border-border-1 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-text-1 mb-4">Correlation Heatmap</h2>
          <div className="overflow-x-auto">
            <div className="inline-block min-w-full">
              <div className="grid grid-cols-5 gap-1 text-xs">
                {/* Header row */}
                <div className="p-2"></div>
                {tickers.map(ticker => (
                  <div key={ticker} className="p-2 text-center font-semibold text-text-1">
                    {ticker}
                  </div>
                ))}
                
                {/* Data rows */}
                {tickers.map(ticker1 => (
                  <React.Fragment key={ticker1}>
                    <div className="p-2 text-right font-semibold text-text-1">
                      {ticker1}
                    </div>
                    {tickers.map(ticker2 => {
                      const correlation = correlationData[ticker1]?.[ticker2] || 0;
                      const color = getCorrelationColor(correlation);
                      const textColor = Math.abs(correlation) > 0.5 ? 'text-white' : 'text-text-1';
                      
                      return (
                        <div
                          key={`${ticker1}-${ticker2}`}
                          className="p-2 text-center font-mono font-semibold cursor-pointer group relative"
                          style={{ backgroundColor: color }}
                          title={`${ticker1} ↔ ${ticker2}: ${correlation}`}
                        >
                          <span className={textColor}>{correlation}</span>
                          
                          {/* Tooltip */}
                          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-navy text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                            {ticker1} ↔ {ticker2}: {correlation}
                          </div>
                        </div>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
          
          {/* Legend */}
          <div className="mt-4 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red rounded"></div>
              <span className="text-text-2">Negative (-1)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-base rounded"></div>
              <span className="text-text-2">No correlation (0)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green rounded"></div>
              <span className="text-text-2">Positive (+1)</span>
            </div>
          </div>
        </div>

        {/* Stress Test Panel */}
        <div className="bg-surface border border-border-1 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-text-1 mb-4">Stress Test Panel</h2>
          
          {/* Stress Test Scenarios */}
          <div className="grid grid-cols-1 gap-3 mb-6">
            {Object.entries(stressTestData).map(([key, test]) => (
              <button
                key={key}
                onClick={() => handleStressTestClick(key)}
                className={`p-4 rounded-lg border transition-all ${
                  selectedScenario === key
                    ? 'border-navy bg-navy/10'
                    : 'border-border-1 hover:border-navy/50 hover:bg-base'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="text-left">
                    <div className="font-semibold text-text-1">{test.scenarioDescription}</div>
                    <div className="text-sm text-text-2">{test.lossPercentage}% market impact</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-red">
                      -${test.lossAmount.toLocaleString()}
                    </div>
                    <div className="text-xs text-text-2">
                      ${(test.originalValue - test.lossAmount).toLocaleString()}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Hypothetical Portfolio Value Card */}
          <div className={`border rounded-lg p-6 transition-all ${
            currentStressTest?.exceedsVaR 
              ? 'border-red shadow-[0_0_20px_rgba(239,68,68,0.3)]' 
              : 'border-border-1'
          }`}>
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-5 h-5 text-navy" />
              <h3 className="text-lg font-semibold text-text-1">Hypothetical Portfolio Value</h3>
            </div>
            
            {currentStressTest ? (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-text-2">Original Value:</span>
                  <span className="font-mono text-text-1">
                    ${currentStressTest.originalValue.toLocaleString()}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-text-2">Stressed Value:</span>
                  <span className="font-mono text-red font-bold">
                    ${currentStressTest.stressedValue.toLocaleString()}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-text-2">Loss Amount:</span>
                  <span className="font-mono text-red font-bold">
                    -${currentStressTest.lossAmount.toLocaleString()}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-text-2">Loss Percentage:</span>
                  <span className="font-mono text-red font-bold">
                    -{currentStressTest.lossPercentage}%
                  </span>
                </div>
                
                <div className="pt-4 border-t border-border-1">
                  <div className="flex justify-between items-center">
                    <span className="text-text-2">Current VaR (95%):</span>
                    <span className="font-mono text-text-1">
                      ${Math.abs(currentStressTest.currentVaR).toLocaleString()}
                    </span>
                  </div>
                  
                  {currentStressTest.exceedsVaR && (
                    <div className="mt-2 p-2 bg-red/10 rounded border border-red/30">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-red" />
                        <span className="text-sm text-red font-medium">
                          Stress test loss exceeds 95% VaR threshold
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="text-text-3 mb-2">Select a scenario to view impact</div>
                <div className="text-xs text-text-4">
                  Click on any stress test scenario above
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Additional Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface border border-border-1 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-text-1 mb-4">Sector Allocation</h2>
          <div className="h-48 bg-base rounded-lg flex items-center justify-center">
            <p className="text-text-3">Sector allocation chart</p>
          </div>
        </div>

        <div className="bg-surface border border-border-1 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-text-1 mb-4">Beta vs S&P 500</h2>
          <div className="h-48 bg-base rounded-lg flex items-center justify-center">
            <p className="text-text-3">Beta comparison chart</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
