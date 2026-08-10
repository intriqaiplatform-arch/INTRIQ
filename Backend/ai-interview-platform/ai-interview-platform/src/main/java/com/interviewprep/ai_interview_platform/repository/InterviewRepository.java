package com.interviewprep.ai_interview_platform.repository;

import com.interviewprep.ai_interview_platform.entity.Interview;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.time.LocalDateTime;

public interface InterviewRepository extends JpaRepository<Interview, Long> {
    long countByUserIdAndCompletedTrue(Long userId);

    List<Interview> findByUserIdAndCompletedTrue(Long userId);

    List<Interview> findTop5ByUserIdAndCompletedTrueOrderByStartTimeDesc(Long userId);

    List<Interview> findByUserIdAndCompletedTrueOrderByStartTimeDesc(Long userId);
    long countByUserIdAndCompletedTrueAndStartTimeGreaterThanEqualAndStartTimeLessThan(
            Long userId,
            java.time.LocalDateTime start,
            java.time.LocalDateTime end
    );
}
