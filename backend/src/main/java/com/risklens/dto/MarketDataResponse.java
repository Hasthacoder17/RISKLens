package com.risklens.dto;

import lombok.Data;
import java.time.LocalDate;
import java.util.List;

@Data
public class MarketDataResponse {
    private String ticker;
    private List<PriceData> prices;
    
    @Data
    public static class PriceData {
        private LocalDate date;
        private Double adjustedClose;
        
        public PriceData(LocalDate date, Double adjustedClose) {
            this.date = date;
            this.adjustedClose = adjustedClose;
        }
    }
}
