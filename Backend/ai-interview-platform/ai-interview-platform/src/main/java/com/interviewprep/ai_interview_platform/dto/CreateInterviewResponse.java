package com.interviewprep.ai_interview_platform.dto;

public class CreateInterviewResponse {

    private String message;
    private Long interviewId;

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public Long getInterviewId() {
        return interviewId;
    }

    public void setInterviewId(Long interviewId) {
        this.interviewId = interviewId;
    }
}
