package com.risklens.service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.risklens.dto.MarketDataResponse;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class RiskCalculationService {

    private static final double RISK_FREE_RATE = 0.053; // 5.3% T-bill rate
    private static final int TRADING_DAYS_PER_YEAR = 252;
    private static final double CONFIDENCE_LEVEL = 0.95; // 95% confidence

    private final MarketDataService marketDataService;

    public BigDecimal calculateHistoricalVaR(List<Double> portfolioReturns) {
        if (portfolioReturns.size() < 30) {
            throw new IllegalArgumentException("Insufficient data for VaR calculation (minimum 30 returns required)");
        }

        // Sort returns in ascending order
        List<Double> sortedReturns = new ArrayList<>(portfolioReturns);
        sortedReturns.sort(Double::compareTo);

        // Calculate the percentile index for 95% VaR (5% worst case)
        int percentileIndex = (int) Math.ceil(sortedReturns.size() * (1 - CONFIDENCE_LEVEL)) - 1;
        percentileIndex = Math.max(0, percentileIndex);

        double varReturn = sortedReturns.get(percentileIndex);
        
        log.info("Historical VaR (95%): {}% based on {} returns", varReturn * 100, portfolioReturns.size());
        return BigDecimal.valueOf(varReturn).setScale(4, RoundingMode.HALF_UP);
    }

    public BigDecimal calculateSharpeRatio(List<Double> portfolioReturns) {
        if (portfolioReturns.size() < 30) {
            throw new IllegalArgumentException("Insufficient data for Sharpe ratio calculation (minimum 30 returns required)");
        }

        // Calculate average return
        double meanReturn = portfolioReturns.stream()
                .mapToDouble(Double::doubleValue)
                .average()
                .orElse(0.0);

        // Calculate standard deviation
        double variance = portfolioReturns.stream()
                .mapToDouble(r -> Math.pow(r - meanReturn, 2))
                .average()
                .orElse(0.0);
        double stdDev = Math.sqrt(variance);

        // Annualize returns and standard deviation
        double annualizedReturn = meanReturn * TRADING_DAYS_PER_YEAR;
        double annualizedStdDev = stdDev * Math.sqrt(TRADING_DAYS_PER_YEAR);

        // Calculate Sharpe ratio
        double sharpeRatio = (annualizedReturn - RISK_FREE_RATE) / annualizedStdDev;

        log.info("Sharpe ratio: {} (annualized return: {}%, annualized volatility: {}%)", 
                sharpeRatio, annualizedReturn * 100, annualizedStdDev * 100);
        
        return BigDecimal.valueOf(sharpeRatio).setScale(4, RoundingMode.HALF_UP);
    }

    public BigDecimal calculateBeta(List<Double> assetReturns, List<Double> marketReturns) {
        if (assetReturns.size() != marketReturns.size() || assetReturns.size() < 30) {
            throw new IllegalArgumentException("Asset and market returns must have same size and minimum 30 observations");
        }

        double assetMean = assetReturns.stream().mapToDouble(Double::doubleValue).average().orElse(0.0);
        double marketMean = marketReturns.stream().mapToDouble(Double::doubleValue).average().orElse(0.0);

        // Calculate covariance
        double covariance = 0.0;
        double marketVariance = 0.0;

        for (int i = 0; i < assetReturns.size(); i++) {
            double assetDev = assetReturns.get(i) - assetMean;
            double marketDev = marketReturns.get(i) - marketMean;
            
            covariance += assetDev * marketDev;
            marketVariance += marketDev * marketDev;
        }

        covariance /= (assetReturns.size() - 1);
        marketVariance /= (marketReturns.size() - 1);

        double beta = covariance / marketVariance;

        log.info("Beta: {} (covariance: {}, market variance: {})", beta, covariance, marketVariance);
        return BigDecimal.valueOf(beta).setScale(4, RoundingMode.HALF_UP);
    }

    public List<Double> calculateReturns(List<MarketDataResponse.PriceData> prices) {
        List<Double> returns = new ArrayList<>();
        
        for (int i = 1; i < prices.size(); i++) {
            double previousPrice = prices.get(i - 1).getAdjustedClose();
            double currentPrice = prices.get(i).getAdjustedClose();
            
            if (previousPrice > 0) {
                double returnValue = (currentPrice - previousPrice) / previousPrice;
                returns.add(returnValue);
            }
        }

        return returns;
    }

    public String classifyRiskLevel(BigDecimal varValue, BigDecimal portfolioValue) {
        if (portfolioValue.compareTo(BigDecimal.ZERO) <= 0) {
            return "Moderate Exposure"; // Default for zero/negative portfolio value
        }

        // Calculate VaR as percentage of portfolio value
        BigDecimal varPercentage = varValue.divide(portfolioValue, 4, RoundingMode.HALF_UP)
                .abs();

        // Risk classification thresholds
        if (varPercentage.compareTo(BigDecimal.valueOf(0.02)) <= 0) { // ≤ 2%
            return "Contained Exposure";
        } else if (varPercentage.compareTo(BigDecimal.valueOf(0.05)) <= 0) { // ≤ 5%
            return "Moderate Exposure";
        } else { // > 5%
            return "Elevated Exposure";
        }
    }

    /**
     * Calculate risk level based on VaR percentage of portfolio value
     * Used for dynamic classification in alerts and surveillance logs
     */
    public String calculateRiskLevel(BigDecimal varValue, BigDecimal portfolioValue) {
        return classifyRiskLevel(varValue, portfolioValue);
    }

    /**
     * Legacy method for backward compatibility
     */
    public String calculateRiskLevel(BigDecimal varValue) {
        // Default portfolio value for legacy calculations
        BigDecimal defaultPortfolioValue = BigDecimal.valueOf(125000);
        return calculateRiskLevel(varValue, defaultPortfolioValue);
    }

    public BigDecimal calculatePortfolioBeta(List<BigDecimal> weights, List<BigDecimal> betas) {
        if (weights.size() != betas.size()) {
            throw new IllegalArgumentException("Weights and betas must have same size");
        }

        BigDecimal portfolioBeta = BigDecimal.ZERO;
        for (int i = 0; i < weights.size(); i++) {
            portfolioBeta = portfolioBeta.add(weights.get(i).multiply(betas.get(i)));
        }

        return portfolioBeta.setScale(4, RoundingMode.HALF_UP);
    }

    /**
     * Calculate Pearson Correlation Matrix for portfolio tickers
     * Uses 252-day log returns for correlation calculation
     */
    public Map<String, Map<String, BigDecimal>> calculateCorrelationMatrix(List<String> tickers) {
        try {
            Map<String, List<Double>> returnsMap = new HashMap<>();
            
            // Fetch returns for all tickers
            for (String ticker : tickers) {
                MarketDataResponse marketData = marketDataService.fetchHistoricalPrices(ticker);
                List<Double> returns = calculateReturns(marketData.getPrices());
                
                // Convert to log returns for better statistical properties
                List<Double> logReturns = new ArrayList<>();
                for (Double ret : returns) {
                    logReturns.add(Math.log(1 + ret));
                }
                
                returnsMap.put(ticker, logReturns);
            }
            
            // Calculate correlation matrix
            Map<String, Map<String, BigDecimal>> correlationMatrix = new HashMap<>();
            
            for (String ticker1 : tickers) {
                Map<String, BigDecimal> correlations = new HashMap<>();
                
                for (String ticker2 : tickers) {
                    if (ticker1.equals(ticker2)) {
                        correlations.put(ticker2, BigDecimal.ONE);
                    } else {
                        BigDecimal correlation = calculatePearsonCorrelation(
                            returnsMap.get(ticker1), 
                            returnsMap.get(ticker2)
                        );
                        correlations.put(ticker2, correlation);
                    }
                }
                
                correlationMatrix.put(ticker1, correlations);
            }
            
            log.info("Calculated correlation matrix for {} tickers", tickers.size());
            return correlationMatrix;
            
        } catch (Exception e) {
            log.error("Error calculating correlation matrix", e);
            throw new RuntimeException("Failed to calculate correlation matrix", e);
        }
    }

    /**
     * Calculate Pearson correlation coefficient between two return series
     */
    private BigDecimal calculatePearsonCorrelation(List<Double> returns1, List<Double> returns2) {
        if (returns1.size() != returns2.size() || returns1.size() < 30) {
            return BigDecimal.ZERO; // Insufficient data
        }
        
        int n = returns1.size();
        double sum1 = 0, sum2 = 0, sum1Sq = 0, sum2Sq = 0, sumProduct = 0;
        
        for (int i = 0; i < n; i++) {
            double r1 = returns1.get(i);
            double r2 = returns2.get(i);
            
            sum1 += r1;
            sum2 += r2;
            sum1Sq += r1 * r1;
            sum2Sq += r2 * r2;
            sumProduct += r1 * r2;
        }
        
        double mean1 = sum1 / n;
        double mean2 = sum2 / n;
        
        double numerator = sumProduct - n * mean1 * mean2;
        double denominator1 = sum1Sq - n * mean1 * mean1;
        double denominator2 = sum2Sq - n * mean2 * mean2;
        
        if (denominator1 <= 0 || denominator2 <= 0) {
            return BigDecimal.ZERO;
        }
        
        double correlation = numerator / Math.sqrt(denominator1 * denominator2);
        
        // Clamp correlation to [-1, 1] to handle numerical errors
        correlation = Math.max(-1.0, Math.min(1.0, correlation));
        
        return BigDecimal.valueOf(correlation).setScale(4, RoundingMode.HALF_UP);
    }
}
