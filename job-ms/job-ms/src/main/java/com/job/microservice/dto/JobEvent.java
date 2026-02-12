package com.job.microservice.dto;

public class JobEvent {
    private String eventId;
    private String eventType;
    private String description;
    private Long jobId;
    private Long companyId;
    private String timestamp;
    private String action;
    private String jobTitle;
    private String status;

    public JobEvent() {}

    public JobEvent(String eventId, String eventType, String description, Long jobId, 
                    Long companyId, String timestamp, String action, String jobTitle, String status) {
        this.eventId = eventId;
        this.eventType = eventType;
        this.description = description;
        this.jobId = jobId;
        this.companyId = companyId;
        this.timestamp = timestamp;
        this.action = action;
        this.jobTitle = jobTitle;
        this.status = status;
    }

    public String getEventId() {
        return eventId;
    }

    public void setEventId(String eventId) {
        this.eventId = eventId;
    }

    public String getEventType() {
        return eventType;
    }

    public void setEventType(String eventType) {
        this.eventType = eventType;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Long getJobId() {
        return jobId;
    }

    public void setJobId(Long jobId) {
        this.jobId = jobId;
    }

    public Long getCompanyId() {
        return companyId;
    }

    public void setCompanyId(Long companyId) {
        this.companyId = companyId;
    }

    public String getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(String timestamp) {
        this.timestamp = timestamp;
    }

    public String getAction() {
        return action;
    }

    public void setAction(String action) {
        this.action = action;
    }

    public String getJobTitle() {
        return jobTitle;
    }

    public void setJobTitle(String jobTitle) {
        this.jobTitle = jobTitle;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
