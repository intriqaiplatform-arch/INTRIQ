package com.interviewprep.ai_interview_platform.dto;

public class BookmarkResponse {

    private Long id;
    private String question;
    private String role;
    private String difficulty;
    private String savedAt;

    public BookmarkResponse(
            Long id,
            String question,
            String role,
            String difficulty,
            String savedAt
    ) {
        this.id = id;
        this.question = question;
        this.role = role;
        this.difficulty = difficulty;
        this.savedAt = savedAt;
    }

    public Long getId() {
        return id;
    }

    public String getQuestion() {
        return question;
    }

    public String getRole() {
        return role;
    }

    public String getDifficulty() {
        return difficulty;
    }

    public String getSavedAt() {
        return savedAt;
    }
}
