package com.interviewprep.ai_interview_platform.controller;
import com.interviewprep.ai_interview_platform.dto.TimerResponse;
import com.interviewprep.ai_interview_platform.dto.InterviewRequest;
import com.interviewprep.ai_interview_platform.service.InterviewService;
import org.springframework.web.bind.annotation.*;
import com.interviewprep.ai_interview_platform.dto.CreateInterviewResponse;
import com.interviewprep.ai_interview_platform.dto.InterviewSummaryResponse;
import com.interviewprep.ai_interview_platform.dto.HistoryResponse;
import java.util.List;
import com.interviewprep.ai_interview_platform.entity.Interview;
import com.interviewprep.ai_interview_platform.dto.AIReportResponse;
@RestController
@RequestMapping("/api/interviews")
public class InterviewController {

    private final InterviewService interviewService;

    public InterviewController(InterviewService interviewService) {
        this.interviewService = interviewService;
    }

    @PostMapping("/create")
    public CreateInterviewResponse createInterview(
            @RequestBody InterviewRequest request) {

        return interviewService.createInterview(request);

    }
    @PostMapping("/{interviewId}/start")
    public String startInterview(
            @PathVariable Long interviewId) {

        interviewService.startInterview(interviewId);

        return "Interview started";
    }

    @GetMapping("/{interviewId}/timer")
    public TimerResponse getRemainingTime(
            @PathVariable Long interviewId) {

        return interviewService.getRemainingTime(interviewId);
    }
    @GetMapping("/{interviewId}")
    public InterviewSummaryResponse getInterviewSummary(
            @PathVariable Long interviewId) {

        return interviewService.getInterviewSummary(interviewId);

    }
    @PostMapping("/{interviewId}/finish")
    public String finishInterview(
            @PathVariable Long interviewId) {

        return interviewService.finishInterview(interviewId);
    }
    @GetMapping("/history/{userId}")

    public List<HistoryResponse> history(

            @PathVariable Long userId

    ){

        return interviewService.getHistory(userId);

    }
    @GetMapping("/{interviewId}/feedback")
    public AIReportResponse getFeedback(

            @PathVariable Long interviewId

    ){

        return interviewService.getInterviewFeedback(interviewId);

    }

}