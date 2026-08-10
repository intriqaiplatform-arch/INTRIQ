package com.interviewprep.ai_interview_platform.controller;

import com.interviewprep.ai_interview_platform.dto.DashboardResponse;
import com.interviewprep.ai_interview_platform.service.DashboardService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.interviewprep.ai_interview_platform.dto.RecentInterviewResponse;
import java.util.List;
import com.interviewprep.ai_interview_platform.dto.ProgressResponse;
import com.interviewprep.ai_interview_platform.dto.RecommendedLearningResponse;
@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping
    public DashboardResponse getDashboard() {
        return dashboardService.getDashboardData();
    }

    @GetMapping("/recent")
    public List<RecentInterviewResponse> getRecentInterviews() {

        return dashboardService.getRecentInterviews();

    }
    @GetMapping("/progress")
    public List<ProgressResponse> getProgress() {

        return dashboardService.getTopProgressData();

    }
    @GetMapping("/progress/all")
    public List<ProgressResponse> getAllProgress() {

        return dashboardService.getProgressData();

    }
    @GetMapping("/recommendations")
    public List<RecommendedLearningResponse> getRecommendations() {

        return dashboardService.getRecommendedLearning();

    }
}
