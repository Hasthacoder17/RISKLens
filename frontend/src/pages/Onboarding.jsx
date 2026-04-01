import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, AlertCircle, Check } from 'lucide-react';

const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedStocks, setSelectedStocks] = useState([]);
  const [varThreshold, setVarThreshold] = useState(5000);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const mockStocks = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 175.50 },
    { symbol: 'MSFT', name: 'Microsoft Corporation', price: 380.25 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.80 },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 145.30 },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 242.84 },
  ];

  const filteredStocks = mockStocks.filter(stock => 
    stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
    stock.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addStock = (stock) => {
    if (selectedStocks.length < 10 && !selectedStocks.find(s => s.symbol === stock.symbol)) {
      setSelectedStocks([...selectedStocks, { ...stock, quantity: 100 }]);
    }
  };

  const removeStock = (symbol) => {
    setSelectedStocks(selectedStocks.filter(s => s.symbol !== symbol));
  };

  const updateQuantity = (symbol, quantity) => {
    setSelectedStocks(selectedStocks.map(s => 
      s.symbol === symbol ? { ...s, quantity: parseInt(quantity) || 0 } : s
    ));
  };

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
    else navigate('/dashboard');
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {[1, 2, 3].map((stepNum) => (
            <div key={stepNum} className="flex items-center">
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold
                ${step >= stepNum ? 'bg-navy text-white' : 'bg-surface text-text-3'}
              `}>
                {step > stepNum ? <Check className="w-4 h-4" /> : stepNum}
              </div>
              {stepNum < 3 && (
                <div className={`w-20 h-1 mx-2 ${step > stepNum ? 'bg-navy' : 'bg-surface'}`} />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xs text-text-3">
          <span>Add Stocks</span>
          <span>Set Risk Threshold</span>
          <span>Complete Setup</span>
        </div>
      </div>

      {/* Step 1: Add Stocks */}
      {step === 1 && (
        <div className="bg-surface border border-border-1 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-text-1 mb-4">
            Add Your Portfolio Holdings
          </h2>
          <p className="text-text-2 mb-6">
            Search and add up to 10 stocks to your portfolio. We'll use real-time data for risk calculations.
          </p>

          {/* Search */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-3" />
            <input
              type="text"
              placeholder="Search stocks (e.g., AAPL, Microsoft)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-base border border-border-1 rounded-lg text-text-1 placeholder-text-3 focus:outline-none focus:border-navy"
            />
          </div>

          {/* Search Results */}
          {searchQuery && (
            <div className="mb-6 space-y-2 max-h-40 overflow-y-auto">
              {filteredStocks.map(stock => (
                <div key={stock.symbol} className="flex items-center justify-between p-3 bg-base rounded-lg">
                  <div>
                    <div className="font-semibold text-text-1">{stock.symbol}</div>
                    <div className="text-sm text-text-2">{stock.name}</div>
                    <div className="text-sm font-mono text-gold">${stock.price}</div>
                  </div>
                  <button
                    onClick={() => addStock(stock)}
                    disabled={selectedStocks.length >= 10}
                    className="p-2 bg-navy text-white rounded hover:bg-navy2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Selected Stocks */}
          <div className="space-y-2">
            {selectedStocks.map(stock => (
              <div key={stock.symbol} className="flex items-center gap-4 p-3 bg-base rounded-lg">
                <div className="flex-1">
                  <div className="font-semibold text-text-1">{stock.symbol}</div>
                  <div className="text-sm text-text-2">{stock.name}</div>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={stock.quantity}
                    onChange={(e) => updateQuantity(stock.symbol, e.target.value)}
                    className="w-20 px-2 py-1 bg-void border border-border-1 rounded text-text-1 text-center"
                    min="1"
                  />
                  <span className="text-sm text-text-2">shares</span>
                </div>
                <button
                  onClick={() => removeStock(stock.symbol)}
                  className="p-1 text-red hover:bg-red/10 rounded"
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-between items-center">
            <span className="text-sm text-text-3">
              {selectedStocks.length}/10 stocks added
            </span>
            <button
              onClick={nextStep}
              disabled={selectedStocks.length === 0}
              className="px-6 py-2 bg-navy text-white rounded hover:bg-navy2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Risk Threshold */}
      {step === 2 && (
        <div className="bg-surface border border-border-1 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-text-1 mb-4">
            Set Your Risk Alert Threshold
          </h2>
          <p className="text-text-2 mb-6">
            Configure when you want to be notified about portfolio risk levels.
          </p>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-text-1 mb-2">
                Daily VaR Alert Threshold
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="1000"
                  max="10000"
                  step="500"
                  value={varThreshold}
                  onChange={(e) => setVarThreshold(parseInt(e.target.value))}
                  className="flex-1"
                />
                <div className="w-24 text-right">
                  <div className="text-lg font-semibold text-gold">${varThreshold}</div>
                  <div className="text-xs text-text-3">per day</div>
                </div>
              </div>
            </div>

            <div>
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={emailAlerts}
                  onChange={(e) => setEmailAlerts(e.target.checked)}
                  className="w-4 h-4 text-navy rounded"
                />
                <div>
                  <div className="font-medium text-text-1">Email Notifications</div>
                  <div className="text-sm text-text-2">Get alerts when VaR exceeds threshold</div>
                </div>
              </label>
            </div>

            <div className="bg-base/50 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber mt-0.5" />
                <div className="text-sm text-text-2">
                  We'll monitor your portfolio daily and alert you when the 
                  95% confidence Value at Risk exceeds ${varThreshold}.
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-between">
            <button
              onClick={prevStep}
              className="px-6 py-2 bg-surface text-text-1 border border-border-1 rounded hover:bg-base"
            >
              Back
            </button>
            <button
              onClick={nextStep}
              className="px-6 py-2 bg-navy text-white rounded hover:bg-navy2"
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Complete */}
      {step === 3 && (
        <div className="bg-surface border border-border-1 rounded-lg p-6 text-center">
          <div className="w-16 h-16 bg-green/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-green" />
          </div>
          
          <h2 className="text-2xl font-semibold text-text-1 mb-4">
            Setup Complete!
          </h2>
          
          <p className="text-text-2 mb-6">
            Your portfolio is configured and ready for risk monitoring.
          </p>

          <div className="bg-base/50 rounded-lg p-4 mb-6 text-left">
            <h3 className="font-semibold text-text-1 mb-3">Portfolio Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-text-2">Stocks Added:</span>
                <span className="text-text-1">{selectedStocks.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-2">VaR Threshold:</span>
                <span className="text-gold">${varThreshold}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-2">Email Alerts:</span>
                <span className="text-text-1">{emailAlerts ? 'Enabled' : 'Disabled'}</span>
              </div>
            </div>
          </div>

          <button
            onClick={nextStep}
            className="px-8 py-3 bg-navy text-white rounded-lg hover:bg-navy2 font-semibold"
          >
            Go to Dashboard
          </button>
        </div>
      )}
    </div>
  );
};

export default Onboarding;
