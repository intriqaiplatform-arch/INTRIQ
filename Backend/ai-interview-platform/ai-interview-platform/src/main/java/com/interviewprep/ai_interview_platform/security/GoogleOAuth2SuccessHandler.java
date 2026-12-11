package com.interviewprep.ai_interview_platform.security;

import com.interviewprep.ai_interview_platform.entity.User;
import com.interviewprep.ai_interview_platform.repository.UserRepository;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;
import com.interviewprep.ai_interview_platform.service.RefreshTokenService;

import java.io.IOException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.UUID;
import org.springframework.http.ResponseCookie;
import java.time.Duration;
@Component
public class GoogleOAuth2SuccessHandler
        implements AuthenticationSuccessHandler {

    private final UserRepository userRepository;
   
    private final RefreshTokenService refreshTokenService;

   public GoogleOAuth2SuccessHandler(
        UserRepository userRepository,
        JwtService jwtService,
        RefreshTokenService refreshTokenService) {
    this.userRepository = userRepository;
    this.refreshTokenService = refreshTokenService;
}
    @Override
    public void onAuthenticationSuccess(
            HttpServletRequest request,
            HttpServletResponse response,
            Authentication authentication
    ) throws IOException, ServletException {
        System.out.println("🔥 GOOGLE SUCCESS HANDLER REACHED");
        OAuth2User googleUser =
                (OAuth2User) authentication.getPrincipal();

        String email =
                googleUser.getAttribute("email");

        String name =
                googleUser.getAttribute("name");
        System.out.println("🔥 GOOGLE EMAIL: " + email);
        System.out.println("🔥 GOOGLE NAME: " + name);

        if (email == null) {

            response.sendRedirect(
        "https://intriq-dhzf.netlify.app/login?error=google_email_missing"
);

            return;
        }

        User user =
                userRepository.findByEmail(email);

        if (user == null) {

            user = new User();

            user.setName(
                    name != null
                            ? name
                            : "Google User"
            );

            user.setEmail(email);

            user.setPassword(
                    UUID.randomUUID().toString()
            );

            userRepository.save(user);
        }

        
                String refreshToken = refreshTokenService.createRefreshToken(
        user, Duration.ofDays(30)
);

ResponseCookie refreshCookie = ResponseCookie.from(
        "INTRIQ_REFRESH", refreshToken
)
        .httpOnly(true)
        .secure(true)
        .sameSite("None")
        .path("/api/auth")
        .maxAge(Duration.ofDays(30))
        .build();

response.addHeader("Set-Cookie", refreshCookie.toString());

    String redirectUrl =
        "https://intriq-dhzf.netlify.app/oauth2/callback"
                + "?id=" + user.getId()
                + "&name=" + URLEncoder.encode(
                        user.getName(),
                        StandardCharsets.UTF_8
                )
                + "&email=" + URLEncoder.encode(
                        user.getEmail(),
                        StandardCharsets.UTF_8
                );
        System.out.println("🔥 REDIRECTING TO: " + redirectUrl);
        response.sendRedirect(redirectUrl);

    }
}