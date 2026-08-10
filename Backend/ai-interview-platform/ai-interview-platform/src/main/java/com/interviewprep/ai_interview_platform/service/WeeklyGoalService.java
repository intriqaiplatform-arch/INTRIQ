package com.interviewprep.ai_interview_platform.service;

import com.interviewprep.ai_interview_platform.dto.WeeklyGoalRequest;
import com.interviewprep.ai_interview_platform.dto.WeeklyGoalResponse;
import com.interviewprep.ai_interview_platform.entity.User;
import com.interviewprep.ai_interview_platform.entity.WeeklyGoal;
import com.interviewprep.ai_interview_platform.repository.InterviewRepository;
import com.interviewprep.ai_interview_platform.repository.UserRepository;
import com.interviewprep.ai_interview_platform.repository.WeeklyGoalRepository;
import org.springframework.stereotype.Service;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Service
public class WeeklyGoalService {

    private final WeeklyGoalRepository weeklyGoalRepository;
    private final InterviewRepository interviewRepository;
    private final UserRepository userRepository;


    public WeeklyGoalService(
            WeeklyGoalRepository weeklyGoalRepository,
            InterviewRepository interviewRepository,
            UserRepository userRepository
    ) {

        this.weeklyGoalRepository = weeklyGoalRepository;
        this.interviewRepository = interviewRepository;
        this.userRepository = userRepository;

    }


    public WeeklyGoalResponse getWeeklyGoal(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found")
                );


        WeeklyGoal goal =
                weeklyGoalRepository
                        .findByUserId(userId)
                        .orElseGet(() -> {

                            WeeklyGoal newGoal = new WeeklyGoal();

                            newGoal.setTarget(5);

                            newGoal.setDays("Mon,Wed,Fri");

                            newGoal.setPracticeTime("19:00");

                            newGoal.setUser(user);

                            return weeklyGoalRepository.save(newGoal);

                        });


        LocalDate today = LocalDate.now();

        LocalDate monday =
                today.with(DayOfWeek.MONDAY);

        LocalDate nextMonday =
                monday.plusWeeks(1);


        LocalDateTime start =
                monday.atStartOfDay();

        LocalDateTime end =
                nextMonday.atStartOfDay();


        long completed =
                interviewRepository
                        .countByUserIdAndCompletedTrueAndStartTimeGreaterThanEqualAndStartTimeLessThan(
                                userId,
                                start,
                                end
                        );


        int target = goal.getTarget();


        int percentage = target == 0
                ? 0
                : (int) Math.min(
                Math.round(
                        completed * 100.0 / target
                ),
                100
        );


        long remaining =
                Math.max(
                        target - completed,
                        0
                );


        WeeklyGoalResponse response =
                new WeeklyGoalResponse();

        response.setTarget(target);

        response.setCompleted(completed);

        response.setPercentage(percentage);

        response.setRemaining(remaining);

        response.setDays(goal.getDays());

        response.setPracticeTime(goal.getPracticeTime());


        return response;

    }


    public WeeklyGoalResponse saveWeeklyGoal(
            Long userId,
            WeeklyGoalRequest request
    ) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found")
                );


        WeeklyGoal goal =
                weeklyGoalRepository
                        .findByUserId(userId)
                        .orElseGet(WeeklyGoal::new);


        goal.setUser(user);

        goal.setTarget(request.getTarget());

        goal.setDays(request.getDays());

        goal.setPracticeTime(
                request.getPracticeTime()
        );


        weeklyGoalRepository.save(goal);


        return getWeeklyGoal(userId);

    }

}