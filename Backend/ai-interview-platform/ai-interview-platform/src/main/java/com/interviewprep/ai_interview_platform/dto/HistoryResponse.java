package com.interviewprep.ai_interview_platform.dto;

public class HistoryResponse {

    private Long id;
    private String role;
    private String difficulty;
    private Double score;
    private Integer duration;
    private Integer questions;
    private Integer correct;
    private Integer wrong;
    private String date;

    public HistoryResponse() {
    }

    public HistoryResponse(
            Long id,
            String role,
            String difficulty,
            Double score,
            Integer duration,
            Integer questions,
            Integer correct,
            Integer wrong,
            String date
    ) {
        this.id = id;
        this.role = role;
        this.difficulty = difficulty;
        this.score = score;
        this.duration = duration;
        this.questions = questions;
        this.correct = correct;
        this.wrong = wrong;
        this.date = date;
    }

    public Long getId() {
        return id;
    }

    public String getRole() {
        return role;
    }

    public String getDifficulty() {
        return difficulty;
    }

    public Double getScore() {
        return score;
    }

    public Integer getDuration() {
        return duration;
    }

    public Integer getQuestions() {
        return questions;
    }

    public Integer getCorrect() {
        return correct;
    }

    public Integer getWrong() {
        return wrong;
    }

    public String getDate() {
        return date;
    }
}
