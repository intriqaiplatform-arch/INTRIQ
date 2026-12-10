package com.interviewprep.ai_interview_platform.ai;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AIService {

    @Value("${groq.api.key}")
    private String apiKey;
    private final RestTemplate restTemplate = new RestTemplate();

    public String generateQuestions(String prompt) {

        try {

            String url = "https://api.groq.com/openai/v1/chat/completions";

            HttpHeaders headers = new HttpHeaders();

            headers.setContentType(MediaType.APPLICATION_JSON);

            headers.setBearerAuth(apiKey);



            Map<String, Object> body = new HashMap<>();

            body.put("model", "openai/gpt-oss-120b");

            body.put(
                    "messages",
                    List.of(
                            Map.of(
                                    "role", "user",
                                    "content", prompt
                            )
                    )
            );

            HttpEntity<Map<String, Object>> entity =
                    new HttpEntity<>(body, headers);

            ResponseEntity<String> response =
                    restTemplate.exchange(
                            url,
                            HttpMethod.POST,
                            entity,
                            String.class
                    );

            ObjectMapper mapper = new ObjectMapper();

            JsonNode json =
                    mapper.readTree(response.getBody());

            return json
                    .get("choices")
                    .get(0)
                    .get("message")
                    .get("content")
                    .asText();

        } catch (Exception e) {

            e.printStackTrace();

            throw new RuntimeException(
                    "Unable to connect to OpenRouter: " + e.getMessage()
            );

        }

    }
    public String analyzeResume(String resumeText) {

        String prompt = """
You are an expert ATS Resume Reviewer.

Analyze the following resume carefully.

SCORING RULES:
- Every score must be an integer from 0 to 100.
- 0 means extremely poor.
- 50 means average.
- 100 means excellent.
- Never return scores above 100.
- Do not multiply scores by 10 or 100.
- Return realistic scores based only on the resume content.

Return ONLY valid JSON with no markdown formatting.

{
  "overallScore": 0,
  "atsScore": 0,
  "grammarScore": 0,
  "formattingScore": 0,

  "skillsFound": [],

  "missingSkills": [],

  "strengths": [],

  "weaknesses": [],

  "suggestions": []
}

Resume:

""" + resumeText;

        return generateQuestions(prompt);

    }
    public String getPracticeFeedback(

            String question,

            String answer

    ) {

        String prompt = """

You are an expert technical interviewer.

Evaluate the candidate's answer.

Give feedback in the following format.

Score: x/10

Strengths:
• ...

Improvements:
• ...

Ideal Answer:
...

Question:

""" + question + """

Candidate Answer:

""" + answer;

        return generateQuestions(prompt);

    }
}