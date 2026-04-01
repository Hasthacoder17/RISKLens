package com.risklens.service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.UUID;

import org.apache.poi.ss.usermodel.BorderStyle;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.FillPatternType;
import org.apache.poi.ss.usermodel.Font;
import org.apache.poi.ss.usermodel.IndexedColors;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;

import com.risklens.entity.VarSnapshot;
import com.risklens.repository.VarSnapshotRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class ExcelExportService {

    private final VarSnapshotRepository varSnapshotRepository;
    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ofPattern("MMM dd, yyyy");

    public byte[] generateVaRHistoryExcel(UUID userId) throws IOException {
        List<VarSnapshot> snapshots = varSnapshotRepository.findByPortfolioIdOrderBySnapshotDateDesc(userId);
        
        try (Workbook workbook = new XSSFWorkbook();
             ByteArrayOutputStream outputStream = new ByteArrayOutputStream()) {
            
            // Create styles
            CellStyle headerStyle = createHeaderStyle(workbook);
            CellStyle dateStyle = createDateStyle(workbook);
            CellStyle currencyStyle = createCurrencyStyle(workbook);
            CellStyle percentageStyle = createPercentageStyle(workbook);
            CellStyle riskLevelStyle = createRiskLevelStyle(workbook);
            
            // Create summary sheet
            createSummarySheet(workbook, snapshots, headerStyle, currencyStyle, riskLevelStyle);
            
            // Create detailed data sheet
            createDetailedDataSheet(workbook, snapshots, headerStyle, dateStyle, currencyStyle, percentageStyle, riskLevelStyle);
            
            workbook.write(outputStream);
            return outputStream.toByteArray();
            
        } catch (Exception e) {
            log.error("Error generating Excel export for user " + userId, e);
            throw new IOException("Failed to generate Excel export", e);
        }
    }

    private void createSummarySheet(Workbook workbook, List<VarSnapshot> snapshots, 
                                   CellStyle headerStyle, CellStyle currencyStyle, CellStyle riskLevelStyle) {
        Sheet sheet = workbook.createSheet("VaR Summary");
        
        // Title
        Row titleRow = sheet.createRow(0);
        Cell titleCell = titleRow.createCell(0);
        titleCell.setCellValue("RiskLens - Value at Risk History Summary");
        titleCell.setCellStyle(headerStyle);
        
        // Summary metrics
        if (!snapshots.isEmpty()) {
            int rowNum = 3;
            
            // Current VaR
            Row currentRow = sheet.createRow(rowNum++);
            createLabelCell(currentRow, 0, "Current VaR (95%):", headerStyle);
            createCurrencyCell(currentRow, 1, snapshots.get(0).getVarValue().doubleValue(), currencyStyle);
            
            // Average VaR
            double avgVaR = snapshots.stream()
                    .mapToDouble(s -> s.getVarValue().doubleValue())
                    .average()
                    .orElse(0.0);
            Row avgRow = sheet.createRow(rowNum++);
            createLabelCell(avgRow, 0, "Average VaR:", headerStyle);
            createCurrencyCell(avgRow, 1, avgVaR, currencyStyle);
            
            // Max VaR
            double maxVaR = snapshots.stream()
                    .mapToDouble(s -> Math.abs(s.getVarValue().doubleValue()))
                    .max()
                    .orElse(0.0);
            Row maxRow = sheet.createRow(rowNum++);
            createLabelCell(maxRow, 0, "Maximum VaR:", headerStyle);
            createCurrencyCell(maxRow, 1, -maxVaR, currencyStyle);
            
            // Current Risk Level
            Row riskRow = sheet.createRow(rowNum++);
            createLabelCell(riskRow, 0, "Current Risk Level:", headerStyle);
            createTextCell(riskRow, 1, snapshots.get(0).getRiskLevel(), riskLevelStyle);
            
            // Data range
            Row rangeRow = sheet.createRow(rowNum++);
            createLabelCell(rangeRow, 0, "Data Range:", headerStyle);
            LocalDate startDate = snapshots.get(snapshots.size() - 1).getSnapshotDate();
            LocalDate endDate = snapshots.get(0).getSnapshotDate();
            createTextCell(rangeRow, 1, 
                    String.format("%s - %s", 
                            startDate.format(DATE_FORMATTER), 
                            endDate.format(DATE_FORMATTER)), 
                    headerStyle);
        }
        
        // Auto-size columns
        sheet.autoSizeColumn(0);
        sheet.autoSizeColumn(1);
    }

    private void createDetailedDataSheet(Workbook workbook, List<VarSnapshot> snapshots,
                                       CellStyle headerStyle, CellStyle dateStyle, 
                                       CellStyle currencyStyle, CellStyle percentageStyle,
                                       CellStyle riskLevelStyle) {
        Sheet sheet = workbook.createSheet("VaR History");
        
        // Create header row
        Row headerRow = sheet.createRow(0);
        String[] headers = {"Date", "VaR ($)", "Sharpe Ratio", "Risk Level", "VaR % Change"};
        
        for (int i = 0; i < headers.length; i++) {
            Cell cell = headerRow.createCell(i);
            cell.setCellValue(headers[i]);
            cell.setCellStyle(headerStyle);
        }
        
        // Create data rows
        int rowNum = 1;
        Double previousVaR = null;
        
        for (VarSnapshot snapshot : snapshots) {
            Row row = sheet.createRow(rowNum);
            
            // Date
            Cell dateCell = row.createCell(0);
            dateCell.setCellValue(snapshot.getSnapshotDate().format(DATE_FORMATTER));
            dateCell.setCellStyle(dateStyle);
            
            // VaR
            createCurrencyCell(row, 1, snapshot.getVarValue().doubleValue(), currencyStyle);
            
            // Sharpe Ratio
            createNumberCell(row, 2, snapshot.getSharpeRatio().doubleValue(), percentageStyle);
            
            // Risk Level
            createTextCell(row, 3, snapshot.getRiskLevel(), riskLevelStyle);
            
            // VaR % Change
            if (previousVaR != null) {
                double change = (snapshot.getVarValue().doubleValue() - previousVaR) / Math.abs(previousVaR);
                createNumberCell(row, 4, change, percentageStyle);
            }
            
            previousVaR = snapshot.getVarValue().doubleValue();
            rowNum++;
        }
        
        // Auto-size columns
        for (int i = 0; i < headers.length; i++) {
            sheet.autoSizeColumn(i);
        }
    }

    private CellStyle createHeaderStyle(Workbook workbook) {
        CellStyle style = workbook.createCellStyle();
        style.setFillForegroundColor(IndexedColors.GREY_25_PERCENT.getIndex());
        style.setFillPattern(FillPatternType.SOLID_FOREGROUND);
        style.setFont(createBoldFont(workbook));
        style.setBorderTop(BorderStyle.THIN);
        style.setBorderBottom(BorderStyle.THIN);
        style.setBorderLeft(BorderStyle.THIN);
        style.setBorderRight(BorderStyle.THIN);
        return style;
    }

    private CellStyle createDateStyle(Workbook workbook) {
        CellStyle style = workbook.createCellStyle();
        style.setFont(createFont(workbook));
        return style;
    }

    private CellStyle createCurrencyStyle(Workbook workbook) {
        CellStyle style = workbook.createCellStyle();
        style.setFont(createFont(workbook));
        style.setDataFormat((short) 8); // Currency format
        return style;
    }

    private CellStyle createPercentageStyle(Workbook workbook) {
        CellStyle style = workbook.createCellStyle();
        style.setFont(createFont(workbook));
        style.setDataFormat((short) 10); // Percentage format
        return style;
    }

    private CellStyle createRiskLevelStyle(Workbook workbook) {
        CellStyle style = workbook.createCellStyle();
        style.setFont(createFont(workbook));
        return style;
    }

    private Font createBoldFont(Workbook workbook) {
        Font font = workbook.createFont();
        font.setBold(true);
        font.setFontHeightInPoints((short) 12);
        return font;
    }

    private Font createFont(Workbook workbook) {
        Font font = workbook.createFont();
        font.setFontHeightInPoints((short) 11);
        return font;
    }

    private void createLabelCell(Row row, int column, String value, CellStyle style) {
        Cell cell = row.createCell(column);
        cell.setCellValue(value);
        cell.setCellStyle(style);
    }

    private void createTextCell(Row row, int column, String value, CellStyle style) {
        Cell cell = row.createCell(column);
        cell.setCellValue(value);
        cell.setCellStyle(style);
    }

    private void createCurrencyCell(Row row, int column, double value, CellStyle style) {
        Cell cell = row.createCell(column);
        cell.setCellValue(value);
        cell.setCellStyle(style);
    }

    private void createNumberCell(Row row, int column, double value, CellStyle style) {
        Cell cell = row.createCell(column);
        cell.setCellValue(value);
        cell.setCellStyle(style);
    }
}
