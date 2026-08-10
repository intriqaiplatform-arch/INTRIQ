package com.interviewprep.ai_interview_platform.service;

import com.interviewprep.ai_interview_platform.dto.ProfileRequest;
import com.interviewprep.ai_interview_platform.entity.User;
import com.interviewprep.ai_interview_platform.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
public class ProfileService {

    private final UserRepository userRepository;

    public ProfileService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User getCurrentUser() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        return userRepository.findByEmail(email);
    }

    public User updateProfile(ProfileRequest request) {

        User user = getCurrentUser();

        if (user == null) {
            throw new RuntimeException("User not found");
        }

        if (request.getName() != null &&
                !request.getName().trim().isEmpty()) {

            user.setName(request.getName().trim());
        }

        if (request.getEmail() != null &&
                !request.getEmail().trim().isEmpty()) {

            user.setEmail(request.getEmail().trim());
        }

        return userRepository.save(user);
    }
}
