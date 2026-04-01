package com.risklens.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.risklens.dto.MarketDataResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class MarketDataService {

    private final HttpClient httpClient = HttpClient.newHttpClient();
    private final ObjectMapper objectMapper = new ObjectMapper();

    public MarketDataResponse fetchHistoricalPrices(String ticker) throws IOException, InterruptedException {
        String url = String.format("https://query1.finance.yahoo.com/v8/finance/chart/%s?range=1y&interval=1d", ticker);
        
        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(url))
                .header("User-Agent", "Mozilla/5.0")
                .build();

        HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
        
        if (response.statusCode() != 200) {
            throw new RuntimeException("Failed to fetch data for " + ticker + ": " + response.statusCode());
        }

        return parseYahooFinanceResponse(ticker, response.body());
    }

    private MarketDataResponse parseYahooFinanceResponse(String ticker, String jsonResponse) throws IOException {
        JsonNode root = objectMapper.readTree(jsonResponse);
        JsonNode chart = root.path("chart");
        JsonNode result = chart.path("result");
        
        if (result.isEmpty()) {
            throw new RuntimeException("No data found for " + ticker);
        }

        JsonNode firstResult = result.get(0);
        JsonNode timestamps = firstResult.path("timestamp");
        JsonNode indicators = firstResult.path("indicators");
        JsonNode adjClose = indicators.path("adjclose").path("adjclose");

        List<MarketDataResponse.PriceData> priceData = new ArrayList<>();
        
        // Get last 252 trading days (approximately 1 year)
        int startIndex = Math.max(0, timestamps.size() - 252);
        
        for (int i = startIndex; i < timestamps.size(); i++) {
            long timestamp = timestamps.get(i).asLong();
            LocalDate date = Instant.ofEpochSecond(timestamp).atZone(ZoneId.systemDefault()).toLocalDate();
            double price = adjClose.get(i).asDouble();
            
            priceData.add(new MarketDataResponse.PriceData(date, price));
        }

        MarketDataResponse response = new MarketDataResponse();
        response.setTicker(ticker);
        response.setPrices(priceData);
        
        log.info("Fetched {} price points for {}", priceData.size(), ticker);
        return response;
    }

    public Double getCurrentPrice(String ticker) throws IOException, InterruptedException {
        // For current price, we can use the most recent data from historical prices
        MarketDataResponse historicalData = fetchHistoricalPrices(ticker);
        if (historicalData.getPrices().isEmpty()) {
            return null;
        }
        
        // Return the most recent price
        return historicalData.getPrices().get(historicalData.getPrices().size() - 1).getAdjustedClose();
    }
}
