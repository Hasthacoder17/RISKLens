package com.risklens.controller;

import com.risklens.service.RiskCalculationService;
import com.risklens.service.StressTestService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
@Slf4j
public class AnalyticsController {

    private final RiskCalculationService riskCalculationService;
    private final StressTestService stressTestService;

    @GetMapping("/correlation")
    public ResponseEntity<Map<String, Map<String, Double>>> getCorrelationMatrix(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam List<String> tickers) {
        try {
            // TODO: Extract actual user ID from JWT token
            UUID userId = UUID.randomUUID(); // Placeholder
            
            // Calculate correlation matrix
            var correlationMatrix = riskCalculationService.calculateCorrelationMatrix(tickers);
            
            // Convert BigDecimal to Double for JSON serialization
            Map<String, Map<String, Double>> doubleMatrix = new java.util.HashMap<>();
            
            for (Map.Entry<String, Map<String, java.math.BigDecimal>> entry : correlationMatrix.entrySet()) {
                Map<String, Double> innerMap = new java.util.HashMap<>();
                for (Map.Entry<String, java.math.BigDecimal> innerEntry : entry.getValue().entrySet()) {
                    innerMap.put(innerEntry.getKey(), innerEntry.getValue().doubleValue());
                }
                doubleMatrix.put(entry.getKey(), innerMap);
            }
            
            return ResponseEntity.ok(doubleMatrix);
            
        } catch (Exception e) {
            log.error("Error calculating correlation matrix", e);
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping("/stress-test")
    public ResponseEntity<Map<String, StressTestService.StressTestResult>> getAllStressTests(
            @AuthenticationPrincipal UserDetails userDetails) {
        try {
            // TODO: Extract actual user ID from JWT token
            UUID userId = UUID.randomUUID(); // Placeholder
            
            Map<String, StressTestService.StressTestResult> stressTests = stressTestService.getAllStressTests(userId);
            
            return ResponseEntity.ok(stressTests);
            
        } catch (Exception e) {
            log.error("Error performing stress tests", e);
            return ResponseEntity.internalServerError().build();
        }
    }

    @PostMapping("/stress-test/{scenario}")
    public ResponseEntity<StressTestService.StressTestResult> performStressTest(
            @PathVariable String scenario,
            @AuthenticationPrincipal UserDetails userDetails) {
        try {
            // TODO: Extract actual user ID from JWT token
            UUID userId = UUID.randomUUID(); // Placeholder
            
            StressTestService.StressScenario stressScenario;
            try {
                stressScenario = StressTestService.StressScenario.valueOf(scenario.toUpperCase());
            } catch (IllegalArgumentException e) {
                return ResponseEntity.badRequest().build();
            }
            
            StressTestService.StressTestResult result = stressTestService.performStressTest(userId, stressScenario);
            
            return ResponseEntity.ok(result);
            
        } catch (Exception e) {
            log.error("Error performing stress test for scenario: " + scenario, e);
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping("/stress-test/scenarios")
    public ResponseEntity<Map<String, Object>> getAvailableScenarios() {
        try {
            Map<String, Object> scenarios = new java.util.HashMap<>();
            
            for (StressTestService.StressScenario scenario : StressTestService.StressScenario.values()) {
                Map<String, Object> scenarioInfo = new java.util.HashMap<>();
                scenarioInfo.put("name", scenario.name());
                scenarioInfo.put("description", scenario.getDescription());
                scenarioInfo.put("marketImpact", scenario.getMarketImpact());
                
                scenarios.put(scenario.name(), scenarioInfo);
            }
            
            return ResponseEntity.ok(scenarios);
            
        } catch (Exception e) {
            log.error("Error getting stress test scenarios", e);
            return ResponseEntity.internalServerError().build();
        }
    }
}
