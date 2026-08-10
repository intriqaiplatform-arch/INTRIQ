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

import java.io.IOException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.UUID;

@Component
public class GoogleOAuth2SuccessHandler
        implements AuthenticationSuccessHandler {

    private final UserRepository userRepository;
    private final JwtService jwtService;

    public GoogleOAuth2SuccessHandler(
            UserRepository userRepository,
            JwtService jwtService
    ) {
        this.userRepository = userRepository;
        this.jwtService = jwtService;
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
                    "http://localhost:5173/login?error=google_email_missing"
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

        String token =
                jwtService.generateToken(
                        user.getEmail()
                );

        String redirectUrl =
                "http://localhost:5173/oauth2/callback"
                        + "?token="
                        + URLEncoder.encode(
                        token,
                        StandardCharsets.UTF_8
                )
                        + "&id="
                        + user.getId()
                        + "&name="
                        + URLEncoder.encode(
                        user.getName(),
                        StandardCharsets.UTF_8
                )
                        + "&email="
                        + URLEncoder.encode(
                        user.getEmail(),
                        StandardCharsets.UTF_8
                );
        System.out.println("🔥 REDIRECTING TO: " + redirectUrl);
        response.sendRedirect(redirectUrl);

    }
}