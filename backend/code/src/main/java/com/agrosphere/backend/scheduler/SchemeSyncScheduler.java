package com.agrosphere.backend.scheduler;

import com.agrosphere.backend.service.MySchemeSyncService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class SchemeSyncScheduler {

    private final MySchemeSyncService mySchemeSyncService;

    @Scheduled(cron = "0 0 2 ? * SUN")
    public void syncSchemes() {

        log.info("========== WEEKLY SCHEME SYNC STARTED ==========");

        try {
           // mySchemeSyncService.syncSchemes();
            log.info("========== WEEKLY SCHEME SYNC COMPLETED ==========");
        } catch (Exception e) {
            log.error("Scheduler Error: {}", e.getMessage(), e);
        }
    }
}