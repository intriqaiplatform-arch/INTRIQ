package com.interviewprep.ai_interview_platform.repository;

import com.interviewprep.ai_interview_platform.entity.Question;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface QuestionRepository extends JpaRepository<Question, Long> {

    List<Question> findByInterviewId(Long interviewId);
    List<Question> findByInterviewRoundId(Long roundId);
    void deleteByInterviewRoundId(Long roundId);
}
