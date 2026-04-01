package com.risklens;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class RiskLensApplication {

    public static void main(String[] args) {
        SpringApplication.run(RiskLensApplication.class, args);
    }

}
