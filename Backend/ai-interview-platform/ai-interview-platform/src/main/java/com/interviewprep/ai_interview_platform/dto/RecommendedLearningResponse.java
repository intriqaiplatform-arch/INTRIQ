package com.interviewprep.ai_interview_platform.dto;

public class RecommendedLearningResponse {

    private String title;

    public RecommendedLearningResponse() {
    }

    public RecommendedLearningResponse(String title) {
        this.title = title;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }
}