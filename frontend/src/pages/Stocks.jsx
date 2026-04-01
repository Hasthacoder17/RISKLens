import { Plus, Trash2, TrendingUp } from 'lucide-react';
import { useState } from 'react';

const Stocks = () => {
  const [holdings, setHoldings] = useState([
    { 
      symbol: 'AAPL', 
      name: 'Apple Inc.', 
      quantity: 100, 
      buyPrice: 150.00, 
      currentPrice: 175.50, 
      beta: 1.25,
      change: '+2.3%' 
    },
    { 
      symbol: 'MSFT', 
      name: 'Microsoft Corp.', 
      quantity: 50, 
      buyPrice: 300.00, 
      currentPrice: 380.25, 
      beta: 0.95,
      change: '+1.8%' 
    },
    { 
      symbol: 'GOOGL', 
      name: 'Alphabet Inc.', 
      quantity: 30, 
      buyPrice: 120.00, 
      currentPrice: 142.80, 
      beta: 1.15,
      change: '-0.5%' 
    },
    { 
      symbol: 'AMZN', 
      name: 'Amazon.com Inc.', 
      quantity: 25, 
      buyPrice: 110.00, 
      currentPrice: 145.30, 
      beta: 1.35,
      change: '+3.1%' 
    }
  ]);

  const [newHolding, setNewHolding] = useState({
    ticker: '',
    quantity: '',
    buyPrice: ''
  });

  const addHolding = () => {
    if (newHolding.ticker && newHolding.quantity && newHolding.buyPrice) {
      const holding = {
        symbol: newHolding.ticker.toUpperCase(),
        name: `${newHolding.ticker.toUpperCase()} Inc.`,
        quantity: parseInt(newHolding.quantity),
        buyPrice: parseFloat(newHolding.buyPrice),
        currentPrice: parseFloat(newHolding.buyPrice) * (1 + (Math.random() - 0.5) * 0.2),
        beta: 0.8 + Math.random() * 0.8, // Random beta between 0.8 and 1.6
        change: `${(Math.random() - 0.5) * 6 > 0 ? '+' : ''}${((Math.random() - 0.5) * 6).toFixed(1)}%`
      };
      
      setHoldings([...holdings, holding]);
      setNewHolding({ ticker: '', quantity: '', buyPrice: '' });
    }
  };

  const removeHolding = (symbol) => {
    setHoldings(holdings.filter(h => h.symbol !== symbol));
  };

  const BetaBadge = ({ beta }) => {
    const betaColor = beta > 1.2 ? 'bg-red' : beta > 0.8 ? 'bg-navy' : 'bg-green';
    
    return (
      <div className={`inline-flex items-center gap-1 px-2 py-1 ${betaColor} text-white text-xs font-semibold rounded-full`}>
        <TrendingUp className="w-3 h-3" />
        β {beta.toFixed(2)}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-text-1">Instrument Registry</h1>
        <p className="text-text-2">Manage holdings, update quantities, and view performance</p>
      </div>

      {/* Add New Holding */}
      <div className="bg-surface border border-border-1 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-text-1 mb-4">Add New Holding</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Ticker symbol"
            value={newHolding.ticker}
            onChange={(e) => setNewHolding({...newHolding, ticker: e.target.value.toUpperCase()})}
            className="px-3 py-2 bg-base border border-border-1 rounded text-text-1 font-mono"
          />
          <input
            type="number"
            placeholder="Quantity"
            value={newHolding.quantity}
            onChange={(e) => setNewHolding({...newHolding, quantity: e.target.value})}
            className="px-3 py-2 bg-base border border-border-1 rounded text-text-1"
          />
          <input
            type="number"
            placeholder="Buy price"
            value={newHolding.buyPrice}
            onChange={(e) => setNewHolding({...newHolding, buyPrice: e.target.value})}
            className="px-3 py-2 bg-base border border-border-1 rounded text-text-1"
          />
          <button
            onClick={addHolding}
            className="px-4 py-2 bg-navy text-white rounded hover:bg-navy2 transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Holding
          </button>
        </div>
      </div>

      {/* Current Holdings */}
      <div className="bg-surface border border-border-1 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-text-1 mb-4">Current Holdings</h2>
        <div className="space-y-4">
          {holdings.map((holding) => (
            <div key={holding.symbol} className="bg-base rounded-lg p-4 border border-border-1/50 hover:border-navy/50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div>
                      <div className="font-semibold text-text-1 font-mono">{holding.symbol}</div>
                      <div className="text-sm text-text-2">{holding.name}</div>
                    </div>
                    <BetaBadge beta={holding.beta} />
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                    <div>
                      <span className="text-text-3">Quantity:</span>
                      <div className="font-mono text-text-1">{holding.quantity}</div>
                    </div>
                    <div>
                      <span className="text-text-3">Buy Price:</span>
                      <div className="font-mono text-text-1">${holding.buyPrice.toFixed(2)}</div>
                    </div>
                    <div>
                      <span className="text-text-3">Current Price:</span>
                      <div className="font-mono text-text-1">${holding.currentPrice.toFixed(2)}</div>
                    </div>
                    <div>
                      <span className="text-text-3">P&L:</span>
                      <div className={`font-mono font-semibold ${
                        holding.currentPrice > holding.buyPrice ? 'text-green' : 'text-red'
                      }`}>
                        {holding.currentPrice > holding.buyPrice ? '+' : ''}
                        ${((holding.currentPrice - holding.buyPrice) * holding.quantity).toFixed(2)}
                      </div>
                    </div>
                    <div>
                      <span className="text-text-3">Change:</span>
                      <div className={`font-mono font-semibold ${
                        holding.change.startsWith('+') ? 'text-green' : 'text-red'
                      }`}>
                        {holding.change}
                      </div>
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={() => removeHolding(holding.symbol)}
                  className="p-2 text-red hover:bg-red/10 rounded-lg transition-colors"
                  title="Remove holding"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
          
          {holdings.length === 0 && (
            <div className="text-center py-8">
              <div className="text-text-3 mb-2">No holdings yet</div>
              <div className="text-xs text-text-4">Add your first holding above to get started</div>
            </div>
          )}
        </div>
      </div>

      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-surface border border-border-1 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-text-3 mb-2">Total Value</h3>
          <div className="text-2xl font-bold text-gold font-mono">
            ${holdings.reduce((sum, h) => sum + (h.currentPrice * h.quantity), 0).toFixed(2)}
          </div>
        </div>
        
        <div className="bg-surface border border-border-1 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-text-3 mb-2">Total P&L</h3>
          <div className={`text-2xl font-bold font-mono ${
            holdings.reduce((sum, h) => sum + ((h.currentPrice - h.buyPrice) * h.quantity), 0) > 0 
              ? 'text-green' : 'text-red'
          }`}>
            {holdings.reduce((sum, h) => sum + ((h.currentPrice - h.buyPrice) * h.quantity), 0) > 0 ? '+' : ''}
            ${holdings.reduce((sum, h) => sum + ((h.currentPrice - h.buyPrice) * h.quantity), 0).toFixed(2)}
          </div>
        </div>
        
        <div className="bg-surface border border-border-1 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-text-3 mb-2">Avg Beta</h3>
          <div className="text-2xl font-bold text-text-1 font-mono">
            {holdings.length > 0 
              ? (holdings.reduce((sum, h) => sum + h.beta, 0) / holdings.length).toFixed(2)
              : '0.00'
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stocks;
