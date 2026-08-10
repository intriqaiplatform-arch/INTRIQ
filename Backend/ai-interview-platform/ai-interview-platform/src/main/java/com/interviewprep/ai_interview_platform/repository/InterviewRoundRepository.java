package com.interviewprep.ai_interview_platform.repository;

import com.interviewprep.ai_interview_platform.entity.InterviewRound;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface InterviewRoundRepository
        extends JpaRepository<InterviewRound, Long> {

    List<InterviewRound> findByInterviewId(Long interviewId);
}
