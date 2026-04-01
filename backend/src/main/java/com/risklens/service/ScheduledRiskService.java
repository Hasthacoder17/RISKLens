package com.risklens.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.util.List;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import com.risklens.entity.AlertConfig;
import com.risklens.entity.AlertHistory;
import com.risklens.entity.User;
import com.risklens.entity.VarSnapshot;
import com.risklens.repository.AlertConfigRepository;
import com.risklens.repository.AlertHistoryRepository;
import com.risklens.repository.UserRepository;
import com.risklens.repository.VarSnapshotRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class ScheduledRiskService {

    private final PortfolioService portfolioService;
    private final UserRepository userRepository;
    private final VarSnapshotRepository varSnapshotRepository;
    private final AlertConfigRepository alertConfigRepository;
    private final AlertHistoryRepository alertHistoryRepository;
    private final EmailService emailService;

    @Scheduled(cron = "0 30 16 * * MON-FRI", zone = "America/New_York")
    public void dailyVaRCalculation() {
        log.info("Starting daily VaR calculation at {}", ZonedDateTime.now(ZoneId.of("America/New_York")));
        
        try {
            List<User> users = userRepository.findAll();
            
            for (User user : users) {
                try {
                    // Calculate current portfolio metrics
                    var portfolioMetrics = portfolioService.calculatePortfolioMetrics(user.getId());
                    
                    // Save VaR snapshot
                    VarSnapshot snapshot = new VarSnapshot();
                    // Note: We need to get the actual portfolio entity
                    // For now, we'll save without portfolio reference
                    snapshot.setVarValue(portfolioMetrics.getDailyVar());
                    snapshot.setSharpeRatio(portfolioMetrics.getSharpeRatio());
                    snapshot.setRiskLevel(portfolioMetrics.getRiskLevel());
                    snapshot.setSnapshotDate(LocalDate.now());
                    
                    varSnapshotRepository.save(snapshot);
                    
                    // Check for alert conditions
                    checkAlertConditions(user, portfolioMetrics.getDailyVar());
                    
                    log.info("VaR snapshot saved for user {}: ${}", user.getId(), portfolioMetrics.getDailyVar());
                    
                } catch (Exception e) {
                    log.error("Error processing VaR calculation for user " + user.getId(), e);
                }
            }
            
            log.info("Completed daily VaR calculation for {} users", users.size());
            
        } catch (Exception e) {
            log.error("Error in daily VaR calculation", e);
        }
    }

    private void checkAlertConditions(User user, BigDecimal currentVaR) {
        try {
            AlertConfig alertConfig = alertConfigRepository.findByUserId(user.getId())
                    .orElse(null);
            
            if (alertConfig == null || !alertConfig.getEmailEnabled()) {
                return;
            }
            
            // Check if current VaR exceeds threshold
            if (currentVaR.abs().compareTo(alertConfig.getThreshold()) > 0) {
                // Create alert history record
                AlertHistory alertHistory = new AlertHistory();
                alertHistory.setUser(user);
                alertHistory.setVarValue(currentVaR);
                alertHistory.setThreshold(alertConfig.getThreshold());
                alertHistoryRepository.save(alertHistory);
                
                // Send email alert
                emailService.sendVaRAlert(user, currentVaR, alertConfig.getThreshold());
                
                log.info("VaR alert triggered for user {}: VaR ${} exceeds threshold ${}", 
                        user.getId(), currentVaR, alertConfig.getThreshold());
            }
            
        } catch (Exception e) {
            log.error("Error checking alert conditions for user " + user.getId(), e);
        }
    }
}
