package com.interviewprep.ai_interview_platform.service;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.scheduling.annotation.Async;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    @Async
    public void sendOtpEmail(String to, String otp) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(to);

        message.setSubject("INTRIQ - Password Reset Verification");

        message.setText(
                "Hello,\n\n" +
                        "Your verification code is: " + otp +
                        "\n\nThis code will expire in 5 minutes.\n\n" +
                        "If you didn't request this password reset, you can safely ignore this email.\n\n" +
                        "Team INTRIQ"
        );

        mailSender.send(message);
    }
}