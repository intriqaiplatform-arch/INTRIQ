package com.interviewprep.ai_interview_platform.dto;

public class SkillRadarResponse {

    private String skill;
    private Double score;

    public SkillRadarResponse() {
    }

    public SkillRadarResponse(String skill, Double score) {
        this.skill = skill;
        this.score = score;
    }

    public String getSkill() {
        return skill;
    }

    public void setSkill(String skill) {
        this.skill = skill;
    }

    public Double getScore() {
        return score;
    }

    public void setScore(Double score) {
        this.score = score;
    }

}
