package com.interviewprep.ai_interview_platform.repository;
import java.util.Optional;

import com.interviewprep.ai_interview_platform.entity.Answer;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AnswerRepository extends JpaRepository<Answer, Long> {
    Optional<Answer> findByQuestionId(Long questionId);

    List<Answer> findByQuestionInterviewId(Long interviewId);
    long countByQuestionInterviewId(Long interviewId);
}