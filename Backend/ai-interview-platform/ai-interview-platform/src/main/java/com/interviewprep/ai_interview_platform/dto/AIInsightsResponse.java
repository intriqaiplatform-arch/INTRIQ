package com.interviewprep.ai_interview_platform.dto;

import java.util.List;

public class AIInsightsResponse {

    private List<String> insights;

    public AIInsightsResponse() {
    }

    public AIInsightsResponse(List<String> insights) {
        this.insights = insights;
    }

    public List<String> getInsights() {
        return insights;
    }

    public void setInsights(List<String> insights) {
        this.insights = insights;
    }
}
