package com.interviewprep.ai_interview_platform.service;
import com.interviewprep.ai_interview_platform.service.ResumeParserService;
import com.interviewprep.ai_interview_platform.entity.Resume;
import com.interviewprep.ai_interview_platform.entity.User;
import com.interviewprep.ai_interview_platform.repository.ResumeRepository;
import com.interviewprep.ai_interview_platform.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import com.interviewprep.ai_interview_platform.ai.AIService;
@Service
public class ResumeService {

    private final ResumeRepository resumeRepository;
    private final UserRepository userRepository;
    private final ResumeParserService resumeParserService;
    private final AIService aiService;
    public ResumeService(
            ResumeRepository resumeRepository,
            UserRepository userRepository,
            ResumeParserService resumeParserService,
            AIService aiService) {

        this.resumeRepository = resumeRepository;
        this.userRepository = userRepository;
        this.resumeParserService = resumeParserService;
        this.aiService = aiService;
    }
    public String uploadResume(Long userId, MultipartFile file) throws IOException {

        User user = userRepository.findById(userId).orElse(null);

        if (user == null) {
            return "User not found";
        }

        // Create uploads folder if it doesn't exist
        String uploadDirectory = System.getProperty("user.dir") + "/uploads";

        File uploadDir = new File(uploadDirectory);

        if (!uploadDir.exists()) {
            uploadDir.mkdirs();
        }

        String filePath = uploadDirectory + "/" + file.getOriginalFilename();
        System.out.println("Upload Directory: " + uploadDirectory);
        System.out.println("Saving file to: " + filePath);
        file.transferTo(new File(filePath));

        // Save details in database
        Resume resume = resumeRepository.findByUserId(userId)
                .orElse(new Resume());

        resume.setFileName(file.getOriginalFilename());
        resume.setFileType(file.getContentType());
        resume.setFilePath(filePath);
        resume.setUser(user);

        String resumeText = resumeParserService.extractText(filePath);

        resume.setExtractedText(resumeText);

        resumeRepository.save(resume);

        String aiResponse =
                aiService.analyzeResume(resumeText);

        System.out.println("========== AI RESPONSE ==========");
        System.out.println(aiResponse);
        System.out.println("=================================");

        return aiResponse;
    }
}
