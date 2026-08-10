package com.interviewprep.ai_interview_platform.dto;

public class AnalyticsResponse {

    private double averageScore;
    private double bestScore;
    private long totalInterviews;
    private long currentStreak;

    public AnalyticsResponse() {
    }

    public AnalyticsResponse(
            double averageScore,
            double bestScore,
            long totalInterviews,
            long currentStreak
    ) {
        this.averageScore = averageScore;
        this.bestScore = bestScore;
        this.totalInterviews = totalInterviews;
        this.currentStreak = currentStreak;
    }

    public double getAverageScore() {
        return averageScore;
    }

    public void setAverageScore(double averageScore) {
        this.averageScore = averageScore;
    }

    public double getBestScore() {
        return bestScore;
    }

    public void setBestScore(double bestScore) {
        this.bestScore = bestScore;
    }

    public long getTotalInterviews() {
        return totalInterviews;
    }

    public void setTotalInterviews(long totalInterviews) {
        this.totalInterviews = totalInterviews;
    }

    public long getCurrentStreak() {
        return currentStreak;
    }

    public void setCurrentStreak(long currentStreak) {
        this.currentStreak = currentStreak;
    }

}
