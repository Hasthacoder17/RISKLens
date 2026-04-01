import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, Shield, BarChart3, ArrowRight } from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-void">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy/20 to-void" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 bg-navy rounded-2xl flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-gold" />
              </div>
            </div>
            
            <h1 className="text-5xl font-bold text-text-1 mb-6">
              RiskLens
              <span className="block text-2xl font-normal text-text-2 mt-2">
                Portfolio Risk Intelligence Platform
              </span>
            </h1>
            
            <p className="text-xl text-text-2 mb-8 max-w-3xl mx-auto">
              Real-time portfolio risk monitoring with professional-grade VaR calculations, 
              scenario analysis, and intelligent alert systems for modern investors.
            </p>
            
            <button
              onClick={() => window.location.href = 'http://localhost:8080/oauth2/authorization/google'}
              className="inline-flex items-center gap-3 px-8 py-4 bg-navy text-white rounded-lg hover:bg-navy2 transition-colors text-lg font-semibold"
            >
              Sign in with Google
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text-1 mb-4">
              Professional Risk Management
            </h2>
            <p className="text-lg text-text-2">
              Enterprise-grade risk analytics designed for sophisticated investors
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-surface border border-border-1 rounded-lg p-6">
              <div className="w-12 h-12 bg-navy rounded-lg flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-gold" />
              </div>
              <h3 className="text-xl font-semibold text-text-1 mb-3">
                Value at Risk (VaR)
              </h3>
              <p className="text-text-2">
                Historical Simulation VaR with 95% confidence level using 252 trading days of data
              </p>
            </div>
            
            <div className="bg-surface border border-border-1 rounded-lg p-6">
              <div className="w-12 h-12 bg-navy rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-gold" />
              </div>
              <h3 className="text-xl font-semibold text-text-1 mb-3">
                Scenario Engine
              </h3>
              <p className="text-text-2">
                What-if analysis with dynamic weight adjustments and real-time risk recalculation
              </p>
            </div>
            
            <div className="bg-surface border border-border-1 rounded-lg p-6">
              <div className="w-12 h-12 bg-navy rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-gold" />
              </div>
              <h3 className="text-xl font-semibold text-text-1 mb-3">
                Smart Alerts
              </h3>
              <p className="text-text-2">
                Automated risk monitoring with customizable thresholds and email notifications
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-text-1 mb-4">
            Ready to Transform Your Risk Management?
          </h2>
          <p className="text-lg text-text-2 mb-8">
            Join thousands of investors using RiskLens for portfolio intelligence
          </p>
          <button
            onClick={() => window.location.href = 'http://localhost:8080/oauth2/authorization/google'}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gold text-navy rounded-lg hover:bg-gold/90 transition-colors text-lg font-semibold"
          >
            Get Started Now
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default Landing;
