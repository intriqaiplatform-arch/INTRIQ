package com.interviewprep.ai_interview_platform.controller;
import com.interviewprep.ai_interview_platform.dto.AnswerResponse;
import java.util.List;
import com.interviewprep.ai_interview_platform.dto.AnswerRequest;
import com.interviewprep.ai_interview_platform.service.AnswerService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/answers")
public class AnswerController {

    private final AnswerService answerService;

    public AnswerController(AnswerService answerService) {
        this.answerService = answerService;
    }

    @PostMapping("/submit")
    public String submitAnswer(@RequestBody AnswerRequest request) {

        return answerService.submitAnswer(request);
    }
    @GetMapping("/results/{interviewId}")
    public List<AnswerResponse> getInterviewResults(@PathVariable Long interviewId) {

        return answerService.getInterviewResults(interviewId);

    }
    @GetMapping("/question/{questionId}")
    public String getAnswer(@PathVariable Long questionId) {

        return answerService.getAnswerByQuestion(questionId);

    }
}