package com.risklens.service;

import com.risklens.dto.MarketDataResponse;
import com.risklens.dto.PortfolioMetricsResponse;
import com.risklens.entity.Holding;
import com.risklens.entity.Portfolio;
import com.risklens.entity.User;
import com.risklens.repository.HoldingRepository;
import com.risklens.repository.PortfolioRepository;
import com.risklens.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class PortfolioService {

    private final MarketDataService marketDataService;
    private final RiskCalculationService riskCalculationService;
    private final UserRepository userRepository;
    private final PortfolioRepository portfolioRepository;
    private final HoldingRepository holdingRepository;

    public PortfolioMetricsResponse calculatePortfolioMetrics(UUID userId) {
        try {
            User user = userRepository.findById(userId)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            Portfolio portfolio = portfolioRepository.findByUserId(userId)
                    .orElseThrow(() -> new RuntimeException("Portfolio not found"));
            
            List<Holding> holdings = holdingRepository.findByPortfolioId(portfolio.getId());
            
            if (holdings.isEmpty()) {
                return createEmptyPortfolioResponse();
            }

            // Fetch current prices and calculate metrics
            List<PortfolioMetricsResponse.HoldingMetrics> holdingMetrics = new ArrayList<>();
            BigDecimal totalPortfolioValue = BigDecimal.ZERO;
            List<BigDecimal> weights = new ArrayList<>();
            List<BigDecimal> betas = new ArrayList<>();
            List<Double> portfolioReturns = new ArrayList<>();

            // Get S&P 500 data for beta calculation
            MarketDataResponse sp500Data = marketDataService.fetchHistoricalPrices("^GSPC");
            List<Double> sp500Returns = riskCalculationService.calculateReturns(sp500Data.getPrices());

            for (Holding holding : holdings) {
                Double currentPrice = marketDataService.getCurrentPrice(holding.getTicker());
                if (currentPrice == null) {
                    log.warn("Could not fetch current price for {}", holding.getTicker());
                    continue;
                }

                BigDecimal marketValue = BigDecimal.valueOf(currentPrice)
                        .multiply(BigDecimal.valueOf(holding.getQuantity()));
                
                // Get historical data for risk calculations
                MarketDataResponse historicalData = marketDataService.fetchHistoricalPrices(holding.getTicker());
                List<Double> assetReturns = riskCalculationService.calculateReturns(historicalData.getPrices());
                
                // Calculate beta
                BigDecimal beta = riskCalculationService.calculateBeta(assetReturns, sp500Returns);
                
                // Add to portfolio returns (weighted)
                if (!portfolioReturns.isEmpty() || assetReturns.size() > 0) {
                    if (portfolioReturns.isEmpty()) {
                        portfolioReturns = assetReturns;
                    } else {
                        // Simple combination of returns for now
                        for (int i = 0; i < Math.min(portfolioReturns.size(), assetReturns.size()); i++) {
                            portfolioReturns.set(i, (portfolioReturns.get(i) + assetReturns.get(i)) / 2);
                        }
                    }
                }

                totalPortfolioValue = totalPortfolioValue.add(marketValue);
                
                PortfolioMetricsResponse.HoldingMetrics metrics = new PortfolioMetricsResponse.HoldingMetrics(
                    holding.getTicker(),
                    holding.getQuantity(),
                    holding.getBuyPrice(),
                    BigDecimal.valueOf(currentPrice),
                    marketValue,
                    BigDecimal.ZERO, // Will calculate after total value is known
                    beta
                );
                
                holdingMetrics.add(metrics);
                betas.add(beta);
            }

            // Calculate weights
            for (PortfolioMetricsResponse.HoldingMetrics metrics : holdingMetrics) {
                BigDecimal weight = metrics.getMarketValue().divide(totalPortfolioValue, 4, RoundingMode.HALF_UP);
                metrics.setWeight(weight);
                weights.add(weight);
            }

            // Calculate portfolio metrics
            BigDecimal dailyVar = portfolioReturns.isEmpty() ? 
                    BigDecimal.ZERO : 
                    riskCalculationService.calculateHistoricalVaR(portfolioReturns);
            
            BigDecimal sharpeRatio = portfolioReturns.isEmpty() ? 
                    BigDecimal.ZERO : 
                    riskCalculationService.calculateSharpeRatio(portfolioReturns);
            
            BigDecimal portfolioBeta = riskCalculationService.calculatePortfolioBeta(weights, betas);
            
            String riskLevel = riskCalculationService.classifyRiskLevel(dailyVar, totalPortfolioValue);

            PortfolioMetricsResponse response = new PortfolioMetricsResponse();
            response.setPortfolioValue(totalPortfolioValue);
            response.setDailyVar(dailyVar.multiply(totalPortfolioValue)); // Convert to dollar amount
            response.setRiskLevel(riskLevel);
            response.setSharpeRatio(sharpeRatio);
            response.setPortfolioBeta(portfolioBeta);
            response.setHoldings(holdingMetrics);

            log.info("Calculated portfolio metrics for user {}: VaR={}, Sharpe={}, Beta={}", 
                    userId, response.getDailyVar(), sharpeRatio, portfolioBeta);

            return response;

        } catch (Exception e) {
            log.error("Error calculating portfolio metrics for user " + userId, e);
            throw new RuntimeException("Failed to calculate portfolio metrics", e);
        }
    }

    public Holding addHolding(UUID userId, String ticker, Integer quantity, BigDecimal buyPrice) {
        try {
            User user = userRepository.findById(userId)
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            Portfolio portfolio = portfolioRepository.findByUserId(userId)
                    .orElseGet(() -> {
                        Portfolio newPortfolio = new Portfolio(user);
                        return portfolioRepository.save(newPortfolio);
                    });

            Holding holding = new Holding(portfolio, ticker, quantity, buyPrice);
            return holdingRepository.save(holding);

        } catch (Exception e) {
            log.error("Error adding holding for user " + userId, e);
            throw new RuntimeException("Failed to add holding", e);
        }
    }

    public void removeHolding(UUID userId, String ticker) {
        try {
            Portfolio portfolio = portfolioRepository.findByUserId(userId)
                    .orElseThrow(() -> new RuntimeException("Portfolio not found"));
            
            Holding holding = holdingRepository.findByPortfolioIdAndTicker(portfolio.getId(), ticker)
                    .orElseThrow(() -> new RuntimeException("Holding not found"));
            
            holdingRepository.delete(holding);

        } catch (Exception e) {
            log.error("Error removing holding for user " + userId, e);
            throw new RuntimeException("Failed to remove holding", e);
        }
    }

    private PortfolioMetricsResponse createEmptyPortfolioResponse() {
        PortfolioMetricsResponse response = new PortfolioMetricsResponse();
        response.setPortfolioValue(BigDecimal.ZERO);
        response.setDailyVar(BigDecimal.ZERO);
        response.setRiskLevel("Contained Exposure");
        response.setSharpeRatio(BigDecimal.ZERO);
        response.setPortfolioBeta(BigDecimal.ZERO);
        response.setHoldings(new ArrayList<>());
        return response;
    }
}
