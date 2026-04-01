package com.risklens.repository;

import com.risklens.entity.VarSnapshot;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface VarSnapshotRepository extends JpaRepository<VarSnapshot, UUID> {
    List<VarSnapshot> findByPortfolioIdOrderBySnapshotDateDesc(UUID portfolioId);
    List<VarSnapshot> findByPortfolioIdAndSnapshotDateBetweenOrderBySnapshotDateDesc(
        UUID portfolioId, LocalDate startDate, LocalDate endDate);
    Optional<VarSnapshot> findByPortfolioIdAndSnapshotDate(UUID portfolioId, LocalDate snapshotDate);
}
