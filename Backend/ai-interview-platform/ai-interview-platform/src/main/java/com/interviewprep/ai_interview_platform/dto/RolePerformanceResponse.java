package com.interviewprep.ai_interview_platform.dto;

public class RolePerformanceResponse {

    private String role;
    private Double averageScore;

    public RolePerformanceResponse() {
    }

    public RolePerformanceResponse(String role, Double averageScore) {
        this.role = role;
        this.averageScore = averageScore;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public Double getAverageScore() {
        return averageScore;
    }

    public void setAverageScore(Double averageScore) {
        this.averageScore = averageScore;
    }
}