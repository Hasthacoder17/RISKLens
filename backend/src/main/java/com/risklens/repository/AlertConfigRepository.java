package com.risklens.repository;

import com.risklens.entity.AlertConfig;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface AlertConfigRepository extends JpaRepository<AlertConfig, UUID> {
    Optional<AlertConfig> findByUserId(UUID userId);
}
