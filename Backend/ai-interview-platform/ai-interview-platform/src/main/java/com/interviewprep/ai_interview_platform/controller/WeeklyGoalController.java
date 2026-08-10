package com.interviewprep.ai_interview_platform.controller;

import com.interviewprep.ai_interview_platform.dto.WeeklyGoalRequest;
import com.interviewprep.ai_interview_platform.dto.WeeklyGoalResponse;
import com.interviewprep.ai_interview_platform.service.WeeklyGoalService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/weekly-goal")
public class WeeklyGoalController {

    private final WeeklyGoalService weeklyGoalService;


    public WeeklyGoalController(
            WeeklyGoalService weeklyGoalService
    ) {

        this.weeklyGoalService = weeklyGoalService;

    }


    @GetMapping("/{userId}")
    public WeeklyGoalResponse getWeeklyGoal(
            @PathVariable Long userId
    ) {

        return weeklyGoalService.getWeeklyGoal(userId);

    }


    @PutMapping("/{userId}")
    public WeeklyGoalResponse saveWeeklyGoal(
            @PathVariable Long userId,
            @RequestBody WeeklyGoalRequest request
    ) {

        return weeklyGoalService.saveWeeklyGoal(
                userId,
                request
        );

    }

}
