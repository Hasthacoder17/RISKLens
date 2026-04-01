package com.risklens.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "alert_history")
public class AlertHistory {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private LocalDateTime triggeredAt;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal varValue;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal threshold;

    public AlertHistory() {}

    public AlertHistory(User user, BigDecimal varValue, BigDecimal threshold) {
        this.user = user;
        this.varValue = varValue;
        this.threshold = threshold;
        this.triggeredAt = LocalDateTime.now();
    }

    // Getters and setters
    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public LocalDateTime getTriggeredAt() { return triggeredAt; }
    public void setTriggeredAt(LocalDateTime triggeredAt) { this.triggeredAt = triggeredAt; }

    public BigDecimal getVarValue() { return varValue; }
    public void setVarValue(BigDecimal varValue) { this.varValue = varValue; }

    public BigDecimal getThreshold() { return threshold; }
    public void setThreshold(BigDecimal threshold) { this.threshold = threshold; }
}
