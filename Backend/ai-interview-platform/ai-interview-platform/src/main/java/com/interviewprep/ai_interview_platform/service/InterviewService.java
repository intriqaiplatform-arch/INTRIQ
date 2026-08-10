package com.interviewprep.ai_interview_platform.service;
import com.interviewprep.ai_interview_platform.dto.TimerResponse;
import java.time.Duration;
import java.time.LocalDateTime;
import com.interviewprep.ai_interview_platform.entity.User;
import com.interviewprep.ai_interview_platform.repository.UserRepository;
import com.interviewprep.ai_interview_platform.dto.InterviewRequest;
import com.interviewprep.ai_interview_platform.entity.Interview;
import com.interviewprep.ai_interview_platform.repository.InterviewRepository;
import org.springframework.stereotype.Service;
import com.interviewprep.ai_interview_platform.repository.AnswerRepository;
import com.interviewprep.ai_interview_platform.entity.Answer;
import java.util.List;
import com.interviewprep.ai_interview_platform.dto.CreateInterviewResponse;
import com.interviewprep.ai_interview_platform.dto.InterviewSummaryResponse;
import com.interviewprep.ai_interview_platform.dto.HistoryResponse;
import java.time.format.DateTimeFormatter;
import com.interviewprep.ai_interview_platform.dto.AIReportResponse;
import com.interviewprep.ai_interview_platform.ai.AIService;
@Service
public class InterviewService {
    private final AIService aiService;
    private final InterviewRepository interviewRepository;
    private final AnswerRepository answerRepository;
    private final UserRepository userRepository;
    private final QuestionService questionService;
    private final NotificationService notificationService;
    public InterviewService(
            InterviewRepository interviewRepository,
            UserRepository userRepository,
            AnswerRepository answerRepository,
            QuestionService questionService,
            AIService aiService,
            NotificationService notificationService
    ) {

        this.interviewRepository = interviewRepository;
        this.userRepository = userRepository;
        this.answerRepository = answerRepository;
        this.questionService = questionService;
        this.aiService = aiService;
        this.notificationService = notificationService;
    }

    public CreateInterviewResponse createInterview(InterviewRequest request) {

        Interview interview = new Interview();
        User user = userRepository.findById(request.getUserId())
                .orElse(null);

        if (user == null) {

            CreateInterviewResponse response = new CreateInterviewResponse();
            response.setMessage("User not found");

            return response;
        }

        interview.setRole(request.getRole());
        interview.setDifficulty(request.getDifficulty());
        interview.setExperience(request.getExperience());
        interview.setQuestionCount(request.getQuestionCount());
        interview.setInterviewType(request.getInterviewType());
        interview.setDuration(request.getDuration());
        interview.setStartTime(null);
        interview.setEndTime(null);
        interview.setCompleted(false);
        interview.setUser(user);
        interviewRepository.save(interview);

        CreateInterviewResponse response = new CreateInterviewResponse();

        response.setMessage("Interview created successfully");
        response.setInterviewId(interview.getId());

        return response;
    }
    public TimerResponse getRemainingTime(Long interviewId) {

        Interview interview = interviewRepository.findById(interviewId)
                .orElse(null);

        if (interview == null) {
            return null;
        }

        TimerResponse response = new TimerResponse();

        long seconds =
                java.time.Duration.between(
                        LocalDateTime.now(),
                        interview.getEndTime()
                ).getSeconds();

        if (seconds <= 0) {

            if (!interview.isCompleted()) {
                finishInterview(interviewId);
            }

            response.setRemainingSeconds(0);
            response.setCompleted(true);

        } else {

            response.setRemainingSeconds(seconds);
            response.setCompleted(false);

        }

        return response;
    }
    public String finishInterview(Long interviewId) {

        Interview interview = interviewRepository.findById(interviewId)
                .orElse(null);

        if (interview == null) {
            return "Interview not found";
        }
        if (interview.isCompleted()) {
            return "Interview already completed";
        }

        List<Answer> answers =
                answerRepository.findByQuestionInterviewId(interviewId);

        if (answers.isEmpty()) {

            interview.setScore(0);
            interview.setCorrectAnswers(0);
            interview.setWrongAnswers(0);
            interview.setPercentage(0.0);
            interview.setCompleted(true);

            interviewRepository.save(interview);

            notificationService.createNotification(
                    interview.getUser(),
                    "🎯 Interview Completed",
                    "Your " + interview.getRole()
                            + " interview has been completed successfully.",
                    "INTERVIEW"
            );

            return "Interview finished successfully";
        }

        int totalScore = 0;
        int correctAnswers = 0;
        int wrongAnswers = 0;

        for (Answer answer : answers) {

            int score = answer.getScore() == null ? 0 : answer.getScore();

            totalScore += score;

            if (score >= 6) {
                correctAnswers++;
            } else {
                wrongAnswers++;
            }
        }

        double percentage =
                (totalScore * 100.0) / (answers.size() * 10);

        interview.setScore(totalScore);
        interview.setCorrectAnswers(correctAnswers);
        interview.setWrongAnswers(wrongAnswers);
        interview.setPercentage(percentage);
        interview.setCompleted(true);

        interviewRepository.save(interview);

        notificationService.createNotification(
                interview.getUser(),
                "🎯 Interview Completed",
                "Your " + interview.getRole()
                        + " interview has been completed successfully.",
                "INTERVIEW"
        );

        return "Interview finished successfully";
    }
    public void startInterview(Long interviewId) {

        Interview interview = interviewRepository.findById(interviewId)
                .orElseThrow(() -> new RuntimeException("Interview not found"));

        interview.setStartTime(LocalDateTime.now());

        interview.setEndTime(
                LocalDateTime.now().plusMinutes(interview.getDuration())
        );

        interviewRepository.save(interview);
    }
    public InterviewSummaryResponse getInterviewSummary(Long interviewId) {

        Interview interview = interviewRepository.findById(interviewId)
                .orElse(null);

        if (interview == null) {
            return null;
        }

        InterviewSummaryResponse response =
                new InterviewSummaryResponse();
        response.setRole(interview.getRole());
        response.setDifficulty(interview.getDifficulty());
        response.setQuestionCount(interview.getQuestionCount());
        response.setDuration(interview.getDuration());
        response.setScore(interview.getScore());
        response.setCorrectAnswers(interview.getCorrectAnswers());
        response.setWrongAnswers(interview.getWrongAnswers());
        response.setPercentage(interview.getPercentage());

        return response;
    }
    public List<HistoryResponse> getHistory(Long userId){

        List<Interview> interviews =
                interviewRepository
                        .findByUserIdAndCompletedTrueOrderByStartTimeDesc(userId);

        DateTimeFormatter formatter =
                DateTimeFormatter.ofPattern("dd MMM yyyy");

        return interviews.stream()

                .map(interview ->

                        new HistoryResponse(

                                interview.getId(),

                                interview.getRole(),

                                interview.getDifficulty(),

                                interview.getPercentage(),

                                interview.getDuration(),

                                interview.getQuestionCount(),

                                interview.getCorrectAnswers(),

                                interview.getWrongAnswers(),

                                interview
                                        .getStartTime()
                                        .format(formatter)

                        )

                )

                .toList();

    }
    public Interview getInterviewById(Long interviewId) {

        return interviewRepository
                .findById(interviewId)
                .orElseThrow(() -> new RuntimeException("Interview not found"));

    }
    public AIReportResponse getInterviewFeedback(Long interviewId) {

        Interview interview =
                interviewRepository.findById(interviewId)
                        .orElseThrow(() ->
                                new RuntimeException("Interview not found"));

        String prompt = """
You are a senior technical interview coach.

Analyze this interview.

Role: %s
Difficulty: %s
Questions: %d
Correct Answers: %d
Wrong Answers: %d
Score: %.0f%%

Return exactly:

- 2 strengths
- 2 improvements
- 1 final recommendation

Rules:

- Maximum 1 sentence each.
- Professional.
- Encouraging.
- No markdown.
- Return each point on a new line.
"""
                .formatted(

                        interview.getRole(),

                        interview.getDifficulty(),

                        interview.getQuestionCount(),

                        interview.getCorrectAnswers(),

                        interview.getWrongAnswers(),

                        interview.getPercentage()

                );

        String response =
                aiService.generateQuestions(prompt);

        return new AIReportResponse(

                List.of(response.split("\n"))

        );

    }
}
