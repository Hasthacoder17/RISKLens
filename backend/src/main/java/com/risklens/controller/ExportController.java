package com.risklens.controller;

import com.risklens.service.ExcelExportService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.UUID;

@RestController
@RequestMapping("/api/export")
@RequiredArgsConstructor
@Slf4j
public class ExportController {

    private final ExcelExportService excelExportService;

    @GetMapping("/var-history.xlsx")
    public ResponseEntity<ByteArrayResource> downloadVaRHistory(
            @AuthenticationPrincipal UserDetails userDetails) {
        try {
            // TODO: Extract actual user ID from JWT token
            UUID userId = UUID.randomUUID(); // Placeholder
            
            byte[] excelData = excelExportService.generateVaRHistoryExcel(userId);
            
            ByteArrayResource resource = new ByteArrayResource(excelData);
            
            String filename = "risklens_var_history_" + 
                    LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss")) + 
                    ".xlsx";
            
            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + filename + "\"")
                    .contentType(MediaType.parseMediaType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"))
                    .contentLength(excelData.length)
                    .body(resource);
                    
        } catch (IOException e) {
            log.error("Error generating VaR history Excel export", e);
            return ResponseEntity.internalServerError().build();
        }
    }
}
