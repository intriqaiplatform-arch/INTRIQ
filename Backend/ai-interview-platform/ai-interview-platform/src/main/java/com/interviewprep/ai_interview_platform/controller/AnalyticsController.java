package com.interviewprep.ai_interview_platform.controller;

import com.interviewprep.ai_interview_platform.dto.AnalyticsResponse;
import com.interviewprep.ai_interview_platform.service.AnalyticsService;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.interviewprep.ai_interview_platform.dto.ScoreHistoryResponse;
import com.interviewprep.ai_interview_platform.dto.AIInsightsResponse;
import com.interviewprep.ai_interview_platform.dto.RolePerformanceResponse;
import com.interviewprep.ai_interview_platform.dto.DifficultyBreakdownResponse;
import com.interviewprep.ai_interview_platform.dto.AchievementResponse;
import com.interviewprep.ai_interview_platform.dto.SkillRadarResponse;
@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    public AnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    @GetMapping("/{userId}")
    public AnalyticsResponse analytics(
            @PathVariable Long userId
    ) {

        return analyticsService.getAnalytics(userId);

    }
    @GetMapping("/score-history/{userId}")
    public List<ScoreHistoryResponse> getScoreHistory(
            @PathVariable Long userId
    ) {

        return analyticsService.getScoreHistory(userId);

    }
    @GetMapping("/insights/{userId}")
    public AIInsightsResponse getAIInsights(
            @PathVariable Long userId
    ) {

        System.out.println("INSIGHTS API HIT");

        return analyticsService.getAIInsights(userId);

    }
    @GetMapping("/role-performance/{userId}")
    public List<RolePerformanceResponse> getRolePerformance(
            @PathVariable Long userId
    ) {

        return analyticsService.getRolePerformance(userId);

    }
    @GetMapping("/difficulty-breakdown/{userId}")
    public List<DifficultyBreakdownResponse> getDifficultyBreakdown(
            @PathVariable Long userId
    ) {

        return analyticsService.getDifficultyBreakdown(userId);

    }
    @GetMapping("/achievements/{userId}")
    public List<AchievementResponse> getAchievements(
            @PathVariable Long userId
    ){

        return analyticsService.getAchievements(userId);

    }
    @GetMapping("/skill-radar/{userId}")
    public List<SkillRadarResponse> getSkillRadar(
            @PathVariable Long userId
    ) throws Exception {

        System.out.println("===== SKILL RADAR API HIT =====");

        return analyticsService.getSkillRadar(userId);
    }
}