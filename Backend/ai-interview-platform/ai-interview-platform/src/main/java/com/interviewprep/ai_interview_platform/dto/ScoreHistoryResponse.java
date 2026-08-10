package com.interviewprep.ai_interview_platform.dto;

public class ScoreHistoryResponse {

    private String date;
    private Double score;

    public ScoreHistoryResponse() {
    }

    public ScoreHistoryResponse(String date, Double score) {
        this.date = date;
        this.score = score;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public Double getScore() {
        return score;
    }

    public void setScore(Double score) {
        this.score = score;
    }

}
