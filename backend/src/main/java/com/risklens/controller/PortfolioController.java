package com.risklens.controller;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.risklens.dto.PortfolioMetricsResponse;
import com.risklens.service.MarketDataService;
import com.risklens.service.PortfolioService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@RestController
@RequestMapping("/api/portfolio")
@RequiredArgsConstructor
@Slf4j
public class PortfolioController {

    private final PortfolioService portfolioService;
    private final MarketDataService marketDataService;

    @GetMapping("/metrics")
    public ResponseEntity<PortfolioMetricsResponse> getPortfolioMetrics(
            @AuthenticationPrincipal UserDetails userDetails) {
        try {
            // TODO: Extract user ID from JWT token
            UUID userId = UUID.randomUUID(); // Placeholder
            
            PortfolioMetricsResponse response = portfolioService.calculatePortfolioMetrics(userId);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error fetching portfolio metrics", e);
            return ResponseEntity.internalServerError().build();
        }
    }

    @PostMapping("/holdings")
    public ResponseEntity<String> addHolding(
            @RequestBody AddHoldingRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        try {
            log.info("Adding holding: {} shares of {} at ${}",
                    request.quantity(), request.ticker(), request.buyPrice());
            
            // TODO: Extract user ID from JWT token
            UUID userId = UUID.randomUUID(); // Placeholder
            
            portfolioService.addHolding(userId, request.ticker(),
                    request.quantity(), request.buyPrice());
            
            return ResponseEntity.ok("Holding added successfully");
        } catch (Exception e) {
            log.error("Error adding holding", e);
            return ResponseEntity.internalServerError().body("Failed to add holding");
        }
    }

    @DeleteMapping("/holdings/{ticker}")
    public ResponseEntity<String> removeHolding(
            @PathVariable String ticker,
            @AuthenticationPrincipal UserDetails userDetails) {
        try {
            log.info("Removing holding: {}", ticker);
            
            // TODO: Extract user ID from JWT token
            UUID userId = UUID.randomUUID(); // Placeholder
            
            portfolioService.removeHolding(userId, ticker);
            
            return ResponseEntity.ok("Holding removed successfully");
        } catch (Exception e) {
            log.error("Error removing holding", e);
            return ResponseEntity.internalServerError().body("Failed to remove holding");
        }
    }

    @PostMapping("/simulate")
    public ResponseEntity<PortfolioMetricsResponse> simulatePortfolio(
            @RequestBody SimulationRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        try {
            log.info("Running simulation with weights: {}", request.weights());
            
            // TODO: Implement simulation logic with new weights
            // For now, return current metrics as simulation result
            UUID userId = UUID.randomUUID(); // Placeholder
            PortfolioMetricsResponse response = portfolioService.calculatePortfolioMetrics(userId);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error running simulation", e);
            return ResponseEntity.internalServerError().build();
        }
    }

    // DTOs for request bodies
    public record AddHoldingRequest(
        String ticker,
        Integer quantity,
        BigDecimal buyPrice
    ) {}

    public record SimulationRequest(
        java.util.List<Double> weights
    ) {}

    @GetMapping("/summary")
    public ResponseEntity<Map<String, Object>> getMarketSummary(
            @AuthenticationPrincipal UserDetails userDetails) {
        try {
            // TODO: Extract actual user ID from JWT token
            UUID userId = UUID.randomUUID(); // Placeholder
            
            Map<String, Object> summary = new HashMap<>();
            
            // Top 10 global indices
            Map<String, Map<String, Object>> indices = new HashMap<>();
            String[] indexTickers = {"^GSPC", "^IXIC", "^FTSE", "^DJI", "^N225", "^HSI", "^AXJO", "^SSMI", "^GDAXI", "^BVSP"};
            String[] indexNames = {"S&P 500", "Nasdaq", "FTSE 100", "Dow Jones", "Nikkei 225", "Hang Seng", "ASX 200", "SMI", "DAX", "Bovespa"};
            
            for (int i = 0; i < indexTickers.length; i++) {
                try {
                    Double currentPrice = marketDataService.getCurrentPrice(indexTickers[i]);
                    if (currentPrice != null) {
                        Map<String, Object> indexData = new HashMap<>();
                        indexData.put("name", indexNames[i]);
                        indexData.put("ticker", indexTickers[i]);
                        indexData.put("price", currentPrice);
                        indexData.put("change", (Math.random() - 0.5) * 4); // Mock change percentage
                        indices.put(indexTickers[i], indexData);
                    }
                } catch (Exception e) {
                    log.warn("Failed to fetch data for index: " + indexTickers[i]);
                }
            }
            
            // User's current holdings with 24h changes
            Map<String, Map<String, Object>> holdings = new HashMap<>();
            try {
                PortfolioMetricsResponse portfolioMetrics = portfolioService.calculatePortfolioMetrics(userId);
                if (portfolioMetrics.getHoldings() != null) {
                    for (var holding : portfolioMetrics.getHoldings()) {
                        Map<String, Object> holdingData = new HashMap<>();
                        holdingData.put("ticker", holding.getTicker());
                        holdingData.put("currentPrice", holding.getCurrentPrice());
                        holdingData.put("change", (Math.random() - 0.5) * 6); // Mock change percentage
                        holdingData.put("beta", holding.getBeta());
                        holdings.put(holding.getTicker(), holdingData);
                    }
                }
            } catch (Exception e) {
                log.warn("Failed to fetch user holdings data");
            }
            
            summary.put("indices", indices);
            summary.put("holdings", holdings);
            summary.put("lastUpdated", System.currentTimeMillis());
            
            return ResponseEntity.ok(summary);
            
        } catch (Exception e) {
            log.error("Error fetching market summary", e);
            return ResponseEntity.internalServerError().build();
        }
    }
}
