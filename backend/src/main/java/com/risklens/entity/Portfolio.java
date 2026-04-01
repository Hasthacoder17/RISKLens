package com.risklens.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "portfolios")
public class Portfolio {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @OneToMany(mappedBy = "portfolio", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private java.util.List<Holding> holdings;

    @OneToMany(mappedBy = "portfolio", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private java.util.List<VarSnapshot> varSnapshots;

    public Portfolio() {}

    public Portfolio(User user) {
        this.user = user;
        this.createdAt = LocalDateTime.now();
    }

    // Getters and setters
    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public java.util.List<Holding> getHoldings() { return holdings; }
    public void setHoldings(java.util.List<Holding> holdings) { this.holdings = holdings; }

    public java.util.List<VarSnapshot> getVarSnapshots() { return varSnapshots; }
    public void setVarSnapshots(java.util.List<VarSnapshot> varSnapshots) { this.varSnapshots = varSnapshots; }
}
