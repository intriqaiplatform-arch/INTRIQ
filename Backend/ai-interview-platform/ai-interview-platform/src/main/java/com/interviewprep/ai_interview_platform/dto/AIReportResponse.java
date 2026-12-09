package com.interviewprep.ai_interview_platform.dto;

import java.util.List;

public class AIReportResponse {

    private List<String> feedback;

    public AIReportResponse() {
    }

    public AIReportResponse(List<String> feedback) {
        this.feedback = feedback;
    }

    public List<String> getFeedback() {
        return feedback;
    }

    public void setFeedback(List<String> feedback) {
        this.feedback = feedback;
    }

}
