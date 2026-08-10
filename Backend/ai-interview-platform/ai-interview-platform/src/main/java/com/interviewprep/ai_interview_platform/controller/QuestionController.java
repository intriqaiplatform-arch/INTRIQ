package com.interviewprep.ai_interview_platform.controller;
import com.interviewprep.ai_interview_platform.dto.QuestionResponse;
import com.interviewprep.ai_interview_platform.entity.Question;
import java.util.List;
import com.interviewprep.ai_interview_platform.service.QuestionService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/questions")
public class QuestionController {

    private final QuestionService questionService;

    public QuestionController(QuestionService questionService) {
        this.questionService = questionService;
    }

    @PostMapping("/generate/{interviewId}")
    public String generateQuestions(@PathVariable Long interviewId) {

        return questionService.generateQuestions(interviewId);
    }
    @GetMapping("/interview/{interviewId}")
    public List<QuestionResponse> getQuestions(@PathVariable Long interviewId) {

        return questionService.getQuestionsByInterview(interviewId);
    }
    @GetMapping("/round/{roundId}")
    public List<QuestionResponse> getQuestionsByRound(
            @PathVariable Long roundId) {

        return questionService.getQuestionsByRound(roundId);
    }
    @PostMapping("/generate-round/{roundId}")
    public String generateQuestionsForRound(
            @PathVariable Long roundId) {

        return questionService.generateQuestionsForRound(roundId);
    }
}