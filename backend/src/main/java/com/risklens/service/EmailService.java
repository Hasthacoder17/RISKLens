package com.risklens.service;

import com.risklens.entity.User;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username:noreply@risklens.com}")
    private String fromEmail;

    @Value("${app.frontend.url:http://localhost:5173}")
    private String frontendUrl;

    public void sendVaRAlert(User user, BigDecimal currentVaR, BigDecimal threshold) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(user.getEmail());
            message.setSubject("🚨 RiskLens VaR Alert - Portfolio Risk Threshold Exceeded");
            
            String emailBody = buildVaRAlertEmail(user.getName(), currentVaR, threshold);
            message.setText(emailBody);
            
            mailSender.send(message);
            
            log.info("VaR alert email sent to {}: VaR ${} exceeds threshold ${}", 
                    user.getEmail(), currentVaR, threshold);
                    
        } catch (Exception e) {
            log.error("Failed to send VaR alert email to " + user.getEmail(), e);
        }
    }

    public void sendTestEmail(User user) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(user.getEmail());
            message.setSubject("✅ RiskLens - Test Email");
            
            String emailBody = buildTestEmail(user.getName());
            message.setText(emailBody);
            
            mailSender.send(message);
            
            log.info("Test email sent to {}", user.getEmail());
            
        } catch (Exception e) {
            log.error("Failed to send test email to " + user.getEmail(), e);
        }
    }

    private String buildVaRAlertEmail(String userName, BigDecimal currentVaR, BigDecimal threshold) {
        return String.format(
            "Dear %s,\n\n" +
            "🚨 RISK ALERT - Your portfolio has exceeded the configured Value at Risk (VaR) threshold.\n\n" +
            "📊 Current VaR (95% confidence): $%s\n" +
            "⚠️  Your threshold: $%s\n" +
            "📈 Exceeded by: $%s\n\n" +
            "This means that with 95% confidence, your portfolio could lose more than $%s in a single trading day.\n\n" +
            "🔍 Recommended actions:\n" +
            "• Review your portfolio allocation\n" +
            "• Consider reducing position sizes in volatile assets\n" +
            "• Check your risk settings in RiskLens\n\n" +
            "📱 Login to RiskLens: %s/dashboard\n" +
            "📧 Update alert preferences: %s/alerts\n\n" +
            "Stay safe,\n" +
            "RiskLens Team\n\n" +
            "---\n" +
            "This is an automated message. Please do not reply to this email.",
            userName,
            currentVaR.abs().toString(),
            threshold.toString(),
            currentVaR.abs().subtract(threshold).toString(),
            currentVaR.abs().toString(),
            frontendUrl,
            frontendUrl
        );
    }

    private String buildTestEmail(String userName) {
        return String.format(
            "Dear %s,\n\n" +
            "✅ This is a test email from RiskLens to confirm your email settings are working correctly.\n\n" +
            "📊 Your portfolio monitoring is active and we'll alert you if:\n" +
            "• Value at Risk exceeds your threshold\n" +
            "• Risk level changes significantly\n" +
            "• Portfolio requires attention\n\n" +
            "📱 Access your dashboard: %s/dashboard\n" +
            "⚙️  Configure alerts: %s/alerts\n\n" +
            "If you didn't request this test, you can safely ignore this email.\n\n" +
            "Best regards,\n" +
            "RiskLens Team\n\n" +
            "---\n" +
            "This is an automated message. Please do not reply to this email.",
            userName,
            frontendUrl,
            frontendUrl
        );
    }
}
