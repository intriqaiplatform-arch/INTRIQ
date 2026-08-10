package com.interviewprep.ai_interview_platform.service;

import com.interviewprep.ai_interview_platform.dto.AnalyticsResponse;
import com.interviewprep.ai_interview_platform.entity.Interview;
import com.interviewprep.ai_interview_platform.repository.InterviewRepository;
import org.springframework.stereotype.Service;
import java.time.format.DateTimeFormatter;
import java.util.stream.Collectors;
import com.interviewprep.ai_interview_platform.dto.ScoreHistoryResponse;
import com.interviewprep.ai_interview_platform.ai.AIService;
import com.interviewprep.ai_interview_platform.dto.AIInsightsResponse;
import com.interviewprep.ai_interview_platform.dto.RolePerformanceResponse;
import java.util.Map;
import com.interviewprep.ai_interview_platform.dto.DifficultyBreakdownResponse;
import java.util.ArrayList;
import com.interviewprep.ai_interview_platform.dto.AchievementResponse;
import java.util.List;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.interviewprep.ai_interview_platform.dto.SkillRadarResponse;

@Service
public class AnalyticsService {

    private final InterviewRepository interviewRepository;
    private final AIService aiService;
    public AnalyticsService(
            InterviewRepository interviewRepository,
            AIService aiService
    ) {
        this.interviewRepository = interviewRepository;
        this.aiService = aiService;
    }

    public AnalyticsResponse getAnalytics(Long userId) {

        List<Interview> interviews =
                interviewRepository.findByUserIdAndCompletedTrue(userId);

        if (interviews.isEmpty()) {

            return new AnalyticsResponse(
                    0,
                    0,
                    0,
                    0
            );

        }

        double averageScore =
                interviews.stream()
                        .mapToDouble(Interview::getPercentage)
                        .average()
                        .orElse(0);

        double bestScore =
                interviews.stream()
                        .mapToDouble(Interview::getPercentage)
                        .max()
                        .orElse(0);

        long totalInterviews = interviews.size();

        long streak = 0;

        for (int i = interviews.size() - 1; i >= 0; i--) {

            if (interviews.get(i).getPercentage() >= 70) {

                streak++;

            } else {

                break;

            }

        }

        return new AnalyticsResponse(

                averageScore,
                bestScore,
                totalInterviews,
                streak

        );

    }
    public List<ScoreHistoryResponse> getScoreHistory(Long userId) {

        List<Interview> interviews =
                interviewRepository
                        .findByUserIdAndCompletedTrueOrderByStartTimeDesc(userId);
        DateTimeFormatter formatter =
                DateTimeFormatter.ofPattern("HH:mm");

        return interviews
                .stream()
                .sorted((a, b) ->
                        a.getStartTime().compareTo(b.getStartTime()))
                .map(interview ->

                        new ScoreHistoryResponse(

                                interview
                                        .getStartTime()
                                        .format(formatter),

                                interview.getPercentage()

                        )

                )
                .collect(Collectors.toList());

    }
    public AIInsightsResponse getAIInsights(Long userId) {

        List<Interview> interviews =
                interviewRepository.findByUserIdAndCompletedTrue(userId);

        if (interviews.isEmpty()) {

            return new AIInsightsResponse(
                    List.of("No interview data available.")
            );

        }

        StringBuilder prompt = new StringBuilder();

        prompt.append("""
You are an interview performance coach.

Based on the interview history below, generate exactly 4 short insights.

Rules:
- Maximum 1 sentence each.
- Be encouraging.
- Mention strengths.
- Mention weaknesses.
- Suggest one improvement.
- Do not use markdown.
- Return only the 4 insights separated by new lines.

Interview History:

""");

        for (Interview interview : interviews) {

            prompt.append(
                    "Role: " + interview.getRole()
                            + ", Difficulty: " + interview.getDifficulty()
                            + ", Score: " + interview.getPercentage()
                            + "%\n"
            );

        }

        String result =
                aiService.generateQuestions(prompt.toString());

        List<String> insights =
                List.of(result.split("\n"));

        return new AIInsightsResponse(insights);

    }
    public List<RolePerformanceResponse> getRolePerformance(Long userId) {

        List<Interview> interviews =
                interviewRepository.findByUserIdAndCompletedTrue(userId);

        Map<String, Double> averages =
                interviews.stream()
                        .collect(Collectors.groupingBy(
                                Interview::getRole,
                                Collectors.averagingDouble(Interview::getPercentage)
                        ));

        return averages.entrySet()
                .stream()
                .map(entry -> new RolePerformanceResponse(
                        entry.getKey(),
                        Math.round(entry.getValue() * 10.0) / 10.0
                ))
                .collect(Collectors.toList());

    }
    public List<DifficultyBreakdownResponse> getDifficultyBreakdown(Long userId) {

        List<Interview> interviews =
                interviewRepository.findByUserIdAndCompletedTrue(userId);

        Map<String, Long> data =
                interviews.stream()
                        .collect(Collectors.groupingBy(
                                Interview::getDifficulty,
                                Collectors.counting()
                        ));

        return data.entrySet()
                .stream()
                .map(entry -> new DifficultyBreakdownResponse(
                        entry.getKey(),
                        entry.getValue()
                ))
                .collect(Collectors.toList());

    }
    public List<AchievementResponse> getAchievements(Long userId) {

        List<Interview> interviews =
                interviewRepository.findByUserIdAndCompletedTrue(userId);

        long total = interviews.size();

        double best = interviews.stream()
                .mapToDouble(Interview::getPercentage)
                .max()
                .orElse(0);

        List<AchievementResponse> achievements = new ArrayList<>();

        achievements.add(

                new AchievementResponse(

                        "🏆 First Interview",

                        "Complete your first interview",

                        total >= 1

                )

        );

        achievements.add(

                new AchievementResponse(

                        "🔥 5 Interviews",

                        "Complete five interviews",

                        total >= 5

                )

        );

        achievements.add(

                new AchievementResponse(

                        "💯 90% Club",

                        "Score above 90%",

                        best >= 90

                )

        );

        achievements.add(

                new AchievementResponse(

                        "🎯 Interview Master",

                        "Complete ten interviews",

                        total >= 10

                )

        );

        return achievements;

    }
    public List<SkillRadarResponse> getSkillRadar(Long userId) throws Exception {

        List<Interview> interviews =
                interviewRepository.findByUserIdAndCompletedTrue(userId);

        StringBuilder prompt = new StringBuilder();

        prompt.append("""
You are an interview assessment expert.

Analyze the interview history below.

Return ONLY valid JSON.

Example:

[
{
"skill":"Technical Knowledge",
"score":82
},
{
"skill":"Problem Solving",
"score":74
},
{
"skill":"Confidence",
"score":90
},
{
"skill":"Consistency",
"score":78
},
{
"skill":"Interview Readiness",
"score":85
}

]

Interview History:

""");

        for (Interview interview : interviews) {

            prompt.append(

                    "Role: "
                            + interview.getRole()

                            + ", Difficulty: "
                            + interview.getDifficulty()

                            + ", Score: "
                            + interview.getPercentage()

                            + "%\n"

            );

        }

        String response =
                aiService.generateQuestions(prompt.toString());

        ObjectMapper mapper = new ObjectMapper();

        JsonNode array =
                mapper.readTree(response);

        List<SkillRadarResponse> radar =
                new ArrayList<>();

        for (JsonNode node : array) {

            radar.add(

                    new SkillRadarResponse(

                            node.get("skill").asText(),

                            node.get("score").asDouble()

                    )

            );

        }

        return radar;

    }
}