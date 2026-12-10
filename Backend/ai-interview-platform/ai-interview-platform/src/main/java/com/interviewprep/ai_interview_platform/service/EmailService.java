
package com.interviewprep.ai_interview_platform.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Service
public class EmailService {

    @Value("${google.script.url}")
    private String googleScriptUrl;

    @Value("${intriq.shared.secret}")
    private String sharedSecret;

private final RestTemplate restTemplate = new RestTemplate();

    public boolean sendOtpEmail(String to, String otp) {

        Map<String, String> body = Map.of(
                "secret", sharedSecret,
                "email", to,
                "otp", otp
        );

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<Map<String, String>> request =
                new HttpEntity<>(body, headers);

        try {
        ResponseEntity<String> responseEntity = restTemplate.exchange(
        googleScriptUrl,
        HttpMethod.POST,
        request,
        String.class
);
if (responseEntity.getStatusCode().is3xxRedirection()) {
    String redirectUrl = responseEntity.getHeaders().getLocation().toString();

    responseEntity = restTemplate.getForEntity(
            redirectUrl,
            String.class
    );
}

System.out.println("GOOGLE SCRIPT STATUS: " + responseEntity.getStatusCode());
System.out.println("GOOGLE SCRIPT HEADERS: " + responseEntity.getHeaders());
System.out.println("GOOGLE SCRIPT BODY: " + responseEntity.getBody());

String response = responseEntity.getBody();

            System.out.println("GOOGLE SCRIPT RESPONSE: " + response);

return response != null && response.contains("\"success\":true");

        } catch (org.springframework.web.client.RestClientException e) {
            System.err.println("GOOGLE SCRIPT EMAIL ERROR: " + e.getMessage());
            e.printStackTrace();
            return false;
        }
    }
}
