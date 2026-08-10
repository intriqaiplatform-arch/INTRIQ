package com.interviewprep.ai_interview_platform.controller;

import com.interviewprep.ai_interview_platform.entity.InterviewRound;
import com.interviewprep.ai_interview_platform.service.InterviewRoundService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/interview-rounds")
public class InterviewRoundController {

    private final InterviewRoundService interviewRoundService;

    public InterviewRoundController(
            InterviewRoundService interviewRoundService) {

        this.interviewRoundService = interviewRoundService;
    }

    @PostMapping("/create/{interviewId}")
    public String createRounds(
            @PathVariable Long interviewId) {

        return interviewRoundService.createDefaultRounds(interviewId);
    }

    @GetMapping("/{interviewId}")
    public List<InterviewRound> getRounds(
            @PathVariable Long interviewId) {

        return interviewRoundService.getRounds(interviewId);
    }
}
