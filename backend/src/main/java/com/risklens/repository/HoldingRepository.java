package com.risklens.repository;

import com.risklens.entity.Holding;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface HoldingRepository extends JpaRepository<Holding, UUID> {
    List<Holding> findByPortfolioId(UUID portfolioId);
    Optional<Holding> findByPortfolioIdAndTicker(UUID portfolioId, String ticker);
    void deleteByPortfolioIdAndTicker(UUID portfolioId, String ticker);
}
