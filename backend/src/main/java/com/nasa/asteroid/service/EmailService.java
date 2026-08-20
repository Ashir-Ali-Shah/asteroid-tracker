package com.nasa.asteroid.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;
    private final Logger logger = LoggerFactory.getLogger(EmailService.class);

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendVerificationEmail(String toEmail, String code) {
        // Log to console for local testing without SMTP configuration
        logger.info("\n\n=======================================================\n" +
                    "[ PLANETARY DEFENSE HUB ] 2FA VERIFICATION CODE\n" +
                    "Email: " + toEmail + "\n" +
                    "Code:  " + code + "\n" +
                    "=======================================================\n\n");

        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom("planetary-defense@example.com"); // Usually configured to match SMTP username
            message.setTo(toEmail);
            message.setSubject("[ PLANETARY DEFENSE HUB ] Access Verification Code");
            message.setText("Agent,\n\n" +
                    "Your clearance request requires two-factor authentication.\n\n" +
                    "Your verification code is: " + code + "\n\n" +
                    "Enter this code to initialize your account. If you did not request this, ignore this transmission.");
            
            mailSender.send(message);
        } catch (Exception e) {
            logger.warn("Could not send email to {}. If running locally without SMTP credentials, rely on the console log. Error: {}", toEmail, e.getMessage());
        }
    }
}
