package com.risklens.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.util.List;

@Data
public class PortfolioMetricsResponse {
    private BigDecimal portfolioValue;
    private BigDecimal dailyVar;
    private String riskLevel;
    private BigDecimal sharpeRatio;
    private BigDecimal portfolioBeta;
    private List<HoldingMetrics> holdings;
    
    @Data
    public static class HoldingMetrics {
        private String ticker;
        private Integer quantity;
        private BigDecimal buyPrice;
        private BigDecimal currentPrice;
        private BigDecimal marketValue;
        private BigDecimal weight;
        private BigDecimal beta;
        
        public HoldingMetrics(String ticker, Integer quantity, BigDecimal buyPrice, 
                            BigDecimal currentPrice, BigDecimal marketValue, 
                            BigDecimal weight, BigDecimal beta) {
            this.ticker = ticker;
            this.quantity = quantity;
            this.buyPrice = buyPrice;
            this.currentPrice = currentPrice;
            this.marketValue = marketValue;
            this.weight = weight;
            this.beta = beta;
        }
    }
}
