package com.interviewprep.ai_interview_platform.service;

import com.interviewprep.ai_interview_platform.entity.Interview;
import com.interviewprep.ai_interview_platform.entity.InterviewRound;
import com.interviewprep.ai_interview_platform.repository.InterviewRepository;
import com.interviewprep.ai_interview_platform.repository.InterviewRoundRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InterviewRoundService {

    private final InterviewRepository interviewRepository;
    private final InterviewRoundRepository interviewRoundRepository;

    public InterviewRoundService(
            InterviewRepository interviewRepository,
            InterviewRoundRepository interviewRoundRepository) {

        this.interviewRepository = interviewRepository;
        this.interviewRoundRepository = interviewRoundRepository;
    }

    public String createDefaultRounds(Long interviewId) {

        Interview interview = interviewRepository.findById(interviewId)
                .orElse(null);

        if (interview == null) {
            return "Interview not found";
        }

        InterviewRound technical = new InterviewRound();
        technical.setRoundName("Technical");
        technical.setRoundNumber(1);
        technical.setDuration(30);
        technical.setCompleted(false);
        technical.setInterview(interview);

        InterviewRound coding = new InterviewRound();
        coding.setRoundName("Coding");
        coding.setRoundNumber(2);
        coding.setDuration(45);
        coding.setCompleted(false);
        coding.setInterview(interview);

        InterviewRound hr = new InterviewRound();
        hr.setRoundName("HR");
        hr.setRoundNumber(3);
        hr.setDuration(15);
        hr.setCompleted(false);
        hr.setInterview(interview);

        interviewRoundRepository.save(technical);
        interviewRoundRepository.save(coding);
        interviewRoundRepository.save(hr);

        return "Interview rounds created successfully";
    }

    public List<InterviewRound> getRounds(Long interviewId) {

        return interviewRoundRepository.findByInterviewId(interviewId);
    }
}