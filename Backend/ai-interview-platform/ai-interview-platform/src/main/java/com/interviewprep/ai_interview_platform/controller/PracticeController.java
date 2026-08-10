package com.interviewprep.ai_interview_platform.controller;

import com.interviewprep.ai_interview_platform.ai.AIService;
import com.interviewprep.ai_interview_platform.dto.PracticeRequest;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/practice")
public class PracticeController {

    private final AIService aiService;

    public PracticeController(AIService aiService) {
        this.aiService = aiService;
    }

    @PostMapping("/feedback")
    public String getFeedback(
            @RequestBody PracticeRequest request
    ) {

        return aiService.getPracticeFeedback(

                request.getQuestion(),

                request.getAnswer()

        );

    }

}