package com.risklens.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "var_snapshots")
public class VarSnapshot {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "portfolio_id", nullable = false)
    private Portfolio portfolio;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal varValue;

    @Column(nullable = false, precision = 8, scale = 4)
    private BigDecimal sharpeRatio;

    @Column(nullable = false)
    private String riskLevel;

    @Column(nullable = false)
    private LocalDate snapshotDate;

    public VarSnapshot() {}

    public VarSnapshot(Portfolio portfolio, BigDecimal varValue, BigDecimal sharpeRatio, String riskLevel, LocalDate snapshotDate) {
        this.portfolio = portfolio;
        this.varValue = varValue;
        this.sharpeRatio = sharpeRatio;
        this.riskLevel = riskLevel;
        this.snapshotDate = snapshotDate;
    }

    // Getters and setters
    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public Portfolio getPortfolio() { return portfolio; }
    public void setPortfolio(Portfolio portfolio) { this.portfolio = portfolio; }

    public BigDecimal getVarValue() { return varValue; }
    public void setVarValue(BigDecimal varValue) { this.varValue = varValue; }

    public BigDecimal getSharpeRatio() { return sharpeRatio; }
    public void setSharpeRatio(BigDecimal sharpeRatio) { this.sharpeRatio = sharpeRatio; }

    public String getRiskLevel() { return riskLevel; }
    public void setRiskLevel(String riskLevel) { this.riskLevel = riskLevel; }

    public LocalDate getSnapshotDate() { return snapshotDate; }
    public void setSnapshotDate(LocalDate snapshotDate) { this.snapshotDate = snapshotDate; }
}
