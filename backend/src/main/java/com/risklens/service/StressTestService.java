package com.risklens.service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.risklens.dto.PortfolioMetricsResponse;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class StressTestService {

    private final PortfolioService portfolioService;
    private final RiskCalculationService riskCalculationService;

    /**
     * Stress test scenarios for portfolio analysis
     */
    public enum StressScenario {
        CRISIS_2008("2008 Financial Crisis", -40.0),
        COVID_2020("COVID-19 Pandemic", -30.0),
        RATE_HIKE("Interest Rate Hike", -15.0);

        private final String description;
        private final double marketImpact;

        StressScenario(String description, double marketImpact) {
            this.description = description;
            this.marketImpact = marketImpact;
        }

        public String getDescription() { return description; }
        public double getMarketImpact() { return marketImpact; }
    }

    /**
     * Perform stress test on portfolio for given scenario
     */
    public StressTestResult performStressTest(UUID userId, StressScenario scenario) {
        try {
            // Get current portfolio metrics
            PortfolioMetricsResponse currentMetrics = portfolioService.calculatePortfolioMetrics(userId);
            BigDecimal currentPortfolioValue = currentMetrics.getPortfolioValue();
            
            // Calculate stress test impact
            BigDecimal stressLoss = calculateStressLoss(currentMetrics, scenario);
            BigDecimal stressedValue = currentPortfolioValue.subtract(stressLoss);
            BigDecimal stressLossPercentage = stressLoss.divide(
                currentPortfolioValue, 4, RoundingMode.HALF_UP
            ).multiply(BigDecimal.valueOf(100));
            
            // Get current VaR for comparison
            BigDecimal currentVaR = currentMetrics.getDailyVar();
            
            log.info("Stress test completed for user {} with scenario {}: Loss ${} ({}%)", 
                    userId, scenario.getDescription(), stressLoss, stressLossPercentage);
            
            return new StressTestResult(
                scenario,
                currentPortfolioValue,
                stressedValue,
                stressLoss,
                stressLossPercentage,
                currentVaR,
                stressLoss.compareTo(currentVaR.abs()) > 0 // Exceeds VaR?
            );
            
        } catch (Exception e) {
            log.error("Error performing stress test for user " + userId, e);
            throw new RuntimeException("Failed to perform stress test", e);
        }
    }

    /**
     * Calculate stress loss based on scenario and portfolio characteristics
     */
    private BigDecimal calculateStressLoss(PortfolioMetricsResponse metrics, StressScenario scenario) {
        BigDecimal portfolioValue = metrics.getPortfolioValue();
        double baseImpact = scenario.getMarketImpact();
        
        // Adjust impact based on portfolio characteristics
        double adjustedImpact = baseImpact;
        
        switch (scenario) {
            case CRISIS_2008:
                // 2008 crisis affected all sectors, but financials more severely
                adjustedImpact = baseImpact * (1.0 + metrics.getPortfolioBeta().doubleValue() * 0.2);
                break;
                
            case COVID_2020:
                // COVID hit tech and services harder, but some sectors benefited
                adjustedImpact = baseImpact * (1.0 + metrics.getPortfolioBeta().doubleValue() * 0.3);
                break;
                
            case RATE_HIKE:
                // Rate hikes primarily affect tech-heavy portfolios
                adjustedImpact = baseImpact * (1.0 + Math.max(0, metrics.getPortfolioBeta().doubleValue() - 1.0) * 0.5);
                break;
        }
        
        // Calculate the actual loss amount
        BigDecimal lossAmount = portfolioValue.multiply(
            BigDecimal.valueOf(Math.abs(adjustedImpact) / 100.0)
        );
        
        return lossAmount.setScale(2, RoundingMode.HALF_UP);
    }

    /**
     * Get all stress test scenarios for a portfolio
     */
    public Map<String, StressTestResult> getAllStressTests(UUID userId) {
        Map<String, StressTestResult> results = new HashMap<>();
        
        for (StressScenario scenario : StressScenario.values()) {
            try {
                StressTestResult result = performStressTest(userId, scenario);
                results.put(scenario.name(), result);
            } catch (Exception e) {
                log.error("Error performing stress test for scenario " + scenario, e);
                // Continue with other scenarios
            }
        }
        
        return results;
    }

    /**
     * Stress test result data class
     */
    public static class StressTestResult {
        private final StressScenario scenario;
        private final BigDecimal originalValue;
        private final BigDecimal stressedValue;
        private final BigDecimal lossAmount;
        private final BigDecimal lossPercentage;
        private final BigDecimal currentVaR;
        private final boolean exceedsVaR;

        public StressTestResult(StressScenario scenario, BigDecimal originalValue, 
                              BigDecimal stressedValue, BigDecimal lossAmount, 
                              BigDecimal lossPercentage, BigDecimal currentVaR, 
                              boolean exceedsVaR) {
            this.scenario = scenario;
            this.originalValue = originalValue;
            this.stressedValue = stressedValue;
            this.lossAmount = lossAmount;
            this.lossPercentage = lossPercentage;
            this.currentVaR = currentVaR;
            this.exceedsVaR = exceedsVaR;
        }

        // Getters
        public StressScenario getScenario() { return scenario; }
        public BigDecimal getOriginalValue() { return originalValue; }
        public BigDecimal getStressedValue() { return stressedValue; }
        public BigDecimal getLossAmount() { return lossAmount; }
        public BigDecimal getLossPercentage() { return lossPercentage; }
        public BigDecimal getCurrentVaR() { return currentVaR; }
        public boolean exceedsVaR() { return exceedsVaR; }
        public String getScenarioDescription() { return scenario.getDescription(); }
    }
}
