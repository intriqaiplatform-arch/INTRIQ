package com.interviewprep.ai_interview_platform.repository;

import com.interviewprep.ai_interview_platform.entity.WeeklyGoal;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface WeeklyGoalRepository
        extends JpaRepository<WeeklyGoal, Long> {

    Optional<WeeklyGoal> findByUserId(Long userId);

}
