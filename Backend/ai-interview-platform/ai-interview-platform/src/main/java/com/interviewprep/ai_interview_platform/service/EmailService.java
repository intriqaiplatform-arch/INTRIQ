
package com.interviewprep.ai_interview_platform.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

@Service
public class EmailService {

    @Value("${resend.api.key}")
    private String resendApiKey;

    private final RestTemplate restTemplate = new RestTemplate();

   public boolean sendOtpEmail(String to, String otp) {

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(resendApiKey);

        Map<String, Object> body = Map.of(
                "from", "INTRIQ <onboarding@resend.dev>",
                "to", List.of(to),
                "subject", "INTRIQ - Password Reset Verification",
                "text", "Hello,\n\n"
                        + "Your verification code is: " + otp
                        + "\n\nThis code will expire in 5 minutes.\n\n"
                        + "If you didn't request this password reset, "
                        + "you can safely ignore this email.\n\n"
                        + "Team INTRIQ"
        );

        HttpEntity<Map<String, Object>> request =
                new HttpEntity<>(body, headers);

        try {
    var response = restTemplate.postForEntity(
            "https://api.resend.com/emails",
            request,
            String.class
    );

    return response.getStatusCode().is2xxSuccessful();

} catch (org.springframework.web.client.RestClientException e) {
    System.err.println("RESEND ERROR: " + e.getMessage());
    e.printStackTrace();
    return false;
}
    }
}
