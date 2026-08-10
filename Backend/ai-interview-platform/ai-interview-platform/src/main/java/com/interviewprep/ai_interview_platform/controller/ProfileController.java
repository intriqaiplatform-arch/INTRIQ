package com.interviewprep.ai_interview_platform.controller;

import com.interviewprep.ai_interview_platform.dto.ProfileRequest;
import com.interviewprep.ai_interview_platform.entity.User;
import com.interviewprep.ai_interview_platform.service.ProfileService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {

    private final ProfileService profileService;

    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }

    @GetMapping
    public User getProfile() {

        return profileService.getCurrentUser();
    }

    @PutMapping
    public User updateProfile(
            @RequestBody ProfileRequest request) {

        return profileService.updateProfile(request);
    }
}
