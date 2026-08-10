package com.interviewprep.ai_interview_platform.controller;
import jakarta.validation.Valid;
import com.interviewprep.ai_interview_platform.dto.SignupRequest;
import com.interviewprep.ai_interview_platform.dto.LoginRequest;
import com.interviewprep.ai_interview_platform.dto.LoginResponse;
import com.interviewprep.ai_interview_platform.service.AuthService;
import org.springframework.web.bind.annotation.*;
import com.interviewprep.ai_interview_platform.dto.ForgotPasswordRequest;
import com.interviewprep.ai_interview_platform.dto.VerifyOtpRequest;
import com.interviewprep.ai_interview_platform.dto.ResetPasswordRequest;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
@RestController
@RequestMapping("/api/auth")
public class SignupController {

    private final AuthService authService;

    public SignupController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/signup")
    public String signup(@Valid @RequestBody SignupRequest request) {

        return authService.signup(request);
    }
    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request) {
        System.out.println("LOGIN API HIT");
        return authService.login(request);
    }
    @PostMapping("/forgot-password")
    public String forgotPassword(
            @RequestBody ForgotPasswordRequest request) {

        return authService.forgotPassword(request);

    }
    @PostMapping("/verify-otp")
    public String verifyOtp(
            @RequestBody VerifyOtpRequest request
    ) {

        return authService.verifyOtp(request);

    }
    @PostMapping("/reset-password")
    public String resetPassword(

            @RequestBody ResetPasswordRequest request

    ) {

        return authService.resetPassword(request);

    }
    @PostMapping("/logout")
    public ResponseEntity<String> logout(HttpServletRequest request) {

        HttpSession session = request.getSession(false);

        if (session != null) {
            session.invalidate();
        }

        return ResponseEntity.ok("Logged out successfully");
    }
}