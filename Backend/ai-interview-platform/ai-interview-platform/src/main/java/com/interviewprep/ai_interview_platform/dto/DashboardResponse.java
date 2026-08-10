package com.interviewprep.ai_interview_platform.dto;

public class DashboardResponse {

    private double averageScore;
    private long interviewsTaken;
    private int questionsSolved;
    private int currentStreak;
    private int averageScoreIncrease;
    private int interviewsThisWeek;
    private int questionsSolvedThisWeek;
    public double getAverageScore() {
        return averageScore;
    }

    public void setAverageScore(double averageScore) {
        this.averageScore = averageScore;
    }

    public long getInterviewsTaken() {
        return interviewsTaken;
    }

    public void setInterviewsTaken(long interviewsTaken) {
        this.interviewsTaken = interviewsTaken;
    }

    public int getQuestionsSolved() {
        return questionsSolved;
    }

    public void setQuestionsSolved(int questionsSolved) {
        this.questionsSolved = questionsSolved;
    }

    public int getCurrentStreak() {
        return currentStreak;
    }

    public void setCurrentStreak(int currentStreak) {
        this.currentStreak = currentStreak;
    }
    public int getAverageScoreIncrease() {
        return averageScoreIncrease;
    }

    public void setAverageScoreIncrease(int averageScoreIncrease) {
        this.averageScoreIncrease = averageScoreIncrease;
    }

    public int getInterviewsThisWeek() {
        return interviewsThisWeek;
    }

    public void setInterviewsThisWeek(int interviewsThisWeek) {
        this.interviewsThisWeek = interviewsThisWeek;
    }

    public int getQuestionsSolvedThisWeek() {
        return questionsSolvedThisWeek;
    }

    public void setQuestionsSolvedThisWeek(int questionsSolvedThisWeek) {
        this.questionsSolvedThisWeek = questionsSolvedThisWeek;
    }
}
