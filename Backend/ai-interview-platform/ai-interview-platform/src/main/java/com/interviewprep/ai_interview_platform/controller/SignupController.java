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
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import java.time.Duration;
import com.interviewprep.ai_interview_platform.service.RefreshTokenService;
@RestController
@RequestMapping("/api/auth")
public class SignupController {

    private final AuthService authService;
private final RefreshTokenService refreshTokenService;
    public SignupController(
        AuthService authService,
        RefreshTokenService refreshTokenService) {

    this.authService = authService;
    this.refreshTokenService = refreshTokenService;
}

    @PostMapping("/signup")
    public String signup(@Valid @RequestBody SignupRequest request) {

        return authService.signup(request);
    }
   
@PostMapping("/login")
public ResponseEntity<LoginResponse> login(
        @RequestBody LoginRequest request) {

    System.out.println("LOGIN API HIT");

    LoginResponse loginResponse = authService.login(request);

    String refreshToken = authService.createRefreshToken(
            loginResponse.getEmail(),
            request.isRememberMe()
    );

    ResponseCookie.ResponseCookieBuilder cookieBuilder =
            ResponseCookie.from("INTRIQ_REFRESH", refreshToken)
                    .httpOnly(true)
                    .secure(true)
                    .sameSite("None")
                    .path("/api/auth");

    if (request.isRememberMe()) {
        cookieBuilder.maxAge(Duration.ofDays(30));
    }

    return ResponseEntity.ok()
            .header(HttpHeaders.SET_COOKIE, cookieBuilder.build().toString())
            .body(loginResponse);
}

@PostMapping("/refresh")
public ResponseEntity<LoginResponse> refresh(
        @CookieValue(
                name = "INTRIQ_REFRESH",
                required = false
        ) String refreshToken) {

    if (refreshToken == null || refreshToken.isBlank()) {
        return ResponseEntity
                .status(HttpServletResponse.SC_UNAUTHORIZED)
                .build();
    }

    LoginResponse response =
            authService.refreshLogin(refreshToken);

    return ResponseEntity.ok(response);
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
public ResponseEntity<String> logout(
        HttpServletRequest request,
        @CookieValue(
                name = "INTRIQ_REFRESH",
                required = false
        ) String refreshToken) {

    // Revoke the refresh token
    refreshTokenService.revokeRefreshToken(refreshToken);

    // Invalidate the existing session, if present
    HttpSession session = request.getSession(false);

    if (session != null) {
        session.invalidate();
    }

    // Clear the refresh-token cookie
    ResponseCookie clearCookie = ResponseCookie
            .from("INTRIQ_REFRESH", "")
            .httpOnly(true)
            .secure(true)
            .sameSite("None")
            .path("/api/auth")
            .maxAge(Duration.ZERO)
            .build();

    return ResponseEntity.ok()
            .header(HttpHeaders.SET_COOKIE, clearCookie.toString())
            .body("Logged out successfully");
}
}