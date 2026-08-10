package com.interviewprep.ai_interview_platform.controller;

import com.interviewprep.ai_interview_platform.ai.AIService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AIController {

    private final AIService aiService;

    public AIController(AIService aiService) {
        this.aiService = aiService;
    }

    @GetMapping("/api/ai/test")
    public String testAI() {

        return aiService.generateQuestions(
                "Generate 5 Java interview questions for a fresher."
        );
    }
}