package com.agrosphere.backend.repo;

import com.agrosphere.backend.entity.Scheme;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SchemeRepository extends JpaRepository<Scheme, Long> {

    List<Scheme> findByStateContainingIgnoreCase(String state);

    List<Scheme> findByCropsContainingIgnoreCase(String crop);

    Optional<Scheme> findByMySchemeId(String mySchemeId);

    Optional<Scheme> findBySlug(String slug);

    List<Scheme> findAllBySlugIsNotNull();

    @Query("SELECT s FROM Scheme s WHERE " +
           "(s.state IS NULL OR LOWER(s.state) = '' OR LOWER(s.state) = LOWER(:state) OR LOWER(s.state) = 'all') AND " +
           "(s.crops IS NULL OR LOWER(s.crops) = '' OR LOWER(s.crops) = LOWER(:cropType) OR LOWER(s.crops) = 'all')")
    List<Scheme> findCandidateSchemes(@Param("state") String state, @Param("cropType") String cropType);
}

