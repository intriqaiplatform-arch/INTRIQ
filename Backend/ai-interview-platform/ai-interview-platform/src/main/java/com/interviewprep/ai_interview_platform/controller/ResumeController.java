package com.interviewprep.ai_interview_platform.controller;

import com.interviewprep.ai_interview_platform.service.ResumeService;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/resume")
public class ResumeController {

    private final ResumeService resumeService;

    public ResumeController(ResumeService resumeService) {
        this.resumeService = resumeService;
    }

    @PostMapping("/upload/{userId}")
    public String uploadResume(
            @PathVariable Long userId,
            @RequestParam("file") MultipartFile file) throws Exception {

        return resumeService.uploadResume(userId, file);
    }
}
