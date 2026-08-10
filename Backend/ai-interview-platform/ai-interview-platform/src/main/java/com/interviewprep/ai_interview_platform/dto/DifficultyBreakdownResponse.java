package com.interviewprep.ai_interview_platform.dto;

public class DifficultyBreakdownResponse {

    private String difficulty;
    private Long count;

    public DifficultyBreakdownResponse() {
    }

    public DifficultyBreakdownResponse(String difficulty, Long count) {
        this.difficulty = difficulty;
        this.count = count;
    }

    public String getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(String difficulty) {
        this.difficulty = difficulty;
    }

    public Long getCount() {
        return count;
    }

    public void setCount(Long count) {
        this.count = count;
    }
}
