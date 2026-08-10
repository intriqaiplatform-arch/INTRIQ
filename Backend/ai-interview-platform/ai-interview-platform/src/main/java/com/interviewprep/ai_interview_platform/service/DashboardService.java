package com.interviewprep.ai_interview_platform.service;

import com.interviewprep.ai_interview_platform.dto.DashboardResponse;
import com.interviewprep.ai_interview_platform.entity.Interview;
import com.interviewprep.ai_interview_platform.repository.InterviewRepository;
import org.springframework.stereotype.Service;
import com.interviewprep.ai_interview_platform.dto.RecentInterviewResponse;
import java.util.ArrayList;
import com.interviewprep.ai_interview_platform.entity.User;
import com.interviewprep.ai_interview_platform.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import java.util.List;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.HashSet;
import java.util.Set;
import com.interviewprep.ai_interview_platform.dto.ProgressResponse;
import com.interviewprep.ai_interview_platform.repository.AnswerRepository;
import java.util.Map;
import java.util.HashMap;
import com.interviewprep.ai_interview_platform.dto.RecommendedLearningResponse;
@Service
public class DashboardService {

    private final InterviewRepository interviewRepository;
    private final UserRepository userRepository;
    private final AnswerRepository answerRepository;
    public DashboardService(
            InterviewRepository interviewRepository,
            UserRepository userRepository,
            AnswerRepository answerRepository) {

        this.interviewRepository = interviewRepository;
        this.userRepository = userRepository;
        this.answerRepository = answerRepository;
    }
    private User getCurrentUser() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        return userRepository.findByEmail(email);

    }
    private int calculateCurrentStreak(User user) {

        List<Interview> interviews =
                interviewRepository.findByUserIdAndCompletedTrueOrderByStartTimeDesc(
                        user.getId()
                );

        if (interviews.isEmpty()) {
            return 0;
        }

        Set<LocalDate> completedDays = new HashSet<>();

        for (Interview interview : interviews) {
            completedDays.add(interview.getStartTime().toLocalDate());
        }

        LocalDate today = LocalDate.now();

        if (!completedDays.contains(today)
                && !completedDays.contains(today.minusDays(1))) {
            return 0;
        }

        LocalDate currentDay =
                completedDays.contains(today)
                        ? today
                        : today.minusDays(1);

        int streak = 0;

        while (completedDays.contains(currentDay)) {

            streak++;

            currentDay = currentDay.minusDays(1);

        }

        return streak;
    }
    public DashboardResponse getDashboardData() {

        User user = getCurrentUser();

        List<Interview> interviews =
                interviewRepository.findByUserIdAndCompletedTrue(user.getId());

        DashboardResponse response = new DashboardResponse();

        if (interviews.isEmpty()) {
            return response;
        }

        double totalPercentage = 0;
        int totalQuestionsSolved = 0;

        LocalDate startOfWeek = LocalDate.now().with(java.time.DayOfWeek.MONDAY);

        int interviewsThisWeek = 0;
        int questionsSolvedThisWeek = 0;
        double totalScoreThisWeek = 0;
        for (Interview interview : interviews) {

            if (interview.getPercentage() != null) {
                totalPercentage += interview.getPercentage();
            }

            totalQuestionsSolved +=
                    (int) answerRepository.countByQuestionInterviewId(
                            interview.getId()
                    );
            if (!interview.getStartTime().toLocalDate().isBefore(startOfWeek)) {

                interviewsThisWeek++;

                questionsSolvedThisWeek +=
                        (int) answerRepository.countByQuestionInterviewId(
                                interview.getId()
                        );

                if (interview.getPercentage() != null) {
                    totalScoreThisWeek += interview.getPercentage();
                }

            }
        }

        response.setAverageScore(
                totalPercentage / interviews.size()
        );

        response.setInterviewsTaken(
                interviewRepository.countByUserIdAndCompletedTrue(user.getId())
        );

        response.setQuestionsSolved(
                totalQuestionsSolved
        );
        response.setCurrentStreak(
                calculateCurrentStreak(user)
        );
        response.setInterviewsThisWeek(interviewsThisWeek);

        response.setQuestionsSolvedThisWeek(questionsSolvedThisWeek);

        int averageScoreThisWeek = 0;

        if (interviewsThisWeek > 0) {

            averageScoreThisWeek =
                    (int) (totalScoreThisWeek / interviewsThisWeek);

        }

        response.setAverageScoreIncrease(averageScoreThisWeek);
        return response;
    }
    public List<RecentInterviewResponse> getRecentInterviews() {

        User user = getCurrentUser();



        List<Interview> interviews =
                interviewRepository.findTop5ByUserIdAndCompletedTrueOrderByStartTimeDesc(
                        user.getId()
                );

        List<RecentInterviewResponse> response = new ArrayList<>();

        for (Interview interview : interviews) {

            RecentInterviewResponse item = new RecentInterviewResponse();

            item.setRole(interview.getRole());
            item.setDifficulty(interview.getDifficulty());
            item.setPercentage(interview.getPercentage());
            System.out.println("Start Time = " + interview.getStartTime());
            item.setInterviewDate(interview.getStartTime());

            response.add(item);
        }

        return response;
    }
    public List<ProgressResponse> getProgressData() {

        User user = getCurrentUser();

        List<Interview> interviews =
                interviewRepository.findByUserIdAndCompletedTrue(user.getId());

        Map<String, List<Double>> roleScores = new HashMap<>();

        for (Interview interview : interviews) {

            if (interview.getPercentage() == null) {
                continue;
            }

            roleScores
                    .computeIfAbsent(interview.getRole(), k -> new ArrayList<>())
                    .add(interview.getPercentage());

        }

        List<ProgressResponse> progressList = new ArrayList<>();

        for (Map.Entry<String, List<Double>> entry : roleScores.entrySet()) {

            double total = 0;

            for (Double score : entry.getValue()) {
                total += score;
            }

            ProgressResponse item = new ProgressResponse();

            item.setRole(entry.getKey());

            item.setProgress(total / entry.getValue().size());

            progressList.add(item);

        }
        progressList.sort(
                (a, b) -> Double.compare(
                        b.getProgress(),
                        a.getProgress()
                )
        );

        return progressList;
    }
    public List<ProgressResponse> getTopProgressData() {

        return getProgressData()
                .stream()
                .limit(5)
                .toList();

    }
    public List<RecommendedLearningResponse> getRecommendedLearning() {

        User user = getCurrentUser();

        List<Interview> interviews =
                interviewRepository.findByUserIdAndCompletedTrue(user.getId());

        Map<String, List<Double>> roleScores = new HashMap<>();

        for (Interview interview : interviews) {

            if (interview.getRole() == null ||
                    interview.getPercentage() == null) {
                continue;
            }

            roleScores
                    .computeIfAbsent(
                            interview.getRole(),
                            key -> new ArrayList<>()
                    )
                    .add(interview.getPercentage());
        }

        if (roleScores.isEmpty()) {

            return List.of(
                    new RecommendedLearningResponse(
                            "Start your first mock interview"
                    ),
                    new RecommendedLearningResponse(
                            "Practice common interview questions"
                    ),
                    new RecommendedLearningResponse(
                            "Improve your interview fundamentals"
                    ),
                    new RecommendedLearningResponse(
                            "Build confidence with mock interviews"
                    )
            );
        }

        String weakestRole = null;
        double weakestScore = Double.MAX_VALUE;

        for (Map.Entry<String, List<Double>> entry :
                roleScores.entrySet()) {

            double total = 0;

            for (Double score : entry.getValue()) {
                total += score;
            }

            double average =
                    total / entry.getValue().size();

            if (average < weakestScore) {

                weakestScore = average;
                weakestRole = entry.getKey();

            }
        }

        List<String> topics =
                getTopicsForRole(weakestRole);

        List<RecommendedLearningResponse> recommendations =
                new ArrayList<>();

        for (String topic : topics) {

            recommendations.add(
                    new RecommendedLearningResponse(topic)
            );

        }

        return recommendations;
    }
    private List<String> getTopicsForRole(String role) {

        String normalizedRole =
                role.toLowerCase();

        if (normalizedRole.contains("java")) {

            return List.of(
                    "Java Collections Framework",
                    "Java Exception Handling",
                    "Java Multithreading",
                    "Java OOP Concepts"
            );
        }

        if (normalizedRole.contains("backend")) {

            return List.of(
                    "REST API Design",
                    "Spring Boot",
                    "Spring Boot Security",
                    "Database & JPA"
            );
        }

        if (normalizedRole.contains("game")) {

            return List.of(
                    "Game Design Fundamentals",
                    "Level Design",
                    "Game Economy & Progression",
                    "Player Experience & Game Balancing"
            );
        }

        if (normalizedRole.contains("software")) {

            return List.of(
                    "Object-Oriented Programming",
                    "Data Structures & Algorithms",
                    "Database Fundamentals",
                    "Software Design Patterns"
            );
        }

        return List.of(
                "Problem Solving",
                "Technical Interview Fundamentals",
                "Communication Skills",
                "Common Interview Questions"
        );
    }
}
