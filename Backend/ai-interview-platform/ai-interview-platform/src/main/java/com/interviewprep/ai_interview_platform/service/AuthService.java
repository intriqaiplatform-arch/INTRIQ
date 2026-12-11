package com.interviewprep.ai_interview_platform.service;
import com.interviewprep.ai_interview_platform.security.JwtService;
import com.interviewprep.ai_interview_platform.dto.LoginRequest;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import com.interviewprep.ai_interview_platform.repository.UserRepository;
import com.interviewprep.ai_interview_platform.dto.SignupRequest;
import com.interviewprep.ai_interview_platform.entity.User;
import org.springframework.stereotype.Service;
import com.interviewprep.ai_interview_platform.dto.ForgotPasswordRequest;
import com.interviewprep.ai_interview_platform.dto.VerifyOtpRequest;
import com.interviewprep.ai_interview_platform.dto.ResetPasswordRequest;
import com.interviewprep.ai_interview_platform.dto.LoginResponse;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import com.interviewprep.ai_interview_platform.entity.RefreshToken;
import org.springframework.transaction.annotation.Transactional;
@Service
public class AuthService {
    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final EmailService emailService;


    private final OtpService otpService;
    private final RefreshTokenService refreshTokenService;
   public AuthService(UserRepository userRepository,
                   BCryptPasswordEncoder passwordEncoder,
                   JwtService jwtService,
                   EmailService emailService,
                   OtpService otpService,
                   RefreshTokenService refreshTokenService) {

    this.userRepository = userRepository;
    this.passwordEncoder = passwordEncoder;
    this.jwtService = jwtService;
    this.emailService = emailService;
    this.otpService = otpService;
    this.refreshTokenService = refreshTokenService;
}
    public String signup(SignupRequest request){
        User existingUser = userRepository.findByEmail(request.getEmail());

        if (existingUser != null) {
            return "Email already exists";
        }
        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        userRepository.save(user);
        return "User registered successfully";
    }
    public LoginResponse login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail());

        if (user == null) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Invalid email or password"
            );
        }

        boolean passwordMatches =
                passwordEncoder.matches(
                        request.getPassword(),
                        user.getPassword()
                );

        if (!passwordMatches) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Invalid email or password"
            );
        }

        String token = jwtService.generateToken(user.getEmail());

        return new LoginResponse(
                token,
                user.getId(),
                user.getName(),
                user.getEmail()
        );
    }
    public String forgotPassword(ForgotPasswordRequest request) {

        User user = userRepository.findByEmail(request.getEmail());

        if (user == null) {

            return "User not found";

        }

        String otp = otpService.generateOtp(request.getEmail());

boolean emailSent = emailService.sendOtpEmail(
        request.getEmail(),
        otp
);

if (!emailSent) {
    otpService.clearOtp(request.getEmail());
    return "Unable to send OTP. Please try again later.";
}

return "OTP sent successfully";
    }
    public String resetPassword(ResetPasswordRequest request) {

        User user = userRepository.findByEmail(request.getEmail());

        if (user == null) {

            return "User not found";

        }

        user.setPassword(

                passwordEncoder.encode(request.getPassword())

        );

        userRepository.save(user);

        otpService.clearOtp(request.getEmail());

        return "Password reset successfully";

    }
    public String verifyOtp(VerifyOtpRequest request) {

        boolean valid = otpService.verifyOtp(
                request.getEmail(),
                request.getOtp()
        );

        if (!valid) {

            return "Invalid or expired OTP";

        }

        otpService.clearOtp(request.getEmail());

        return "OTP verified successfully";

    }
    public String createRefreshToken(String email, boolean rememberMe) {

    User user = userRepository.findByEmail(email);

    if (user == null) {
        throw new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "User not found"
        );
    }

    java.time.Duration validity = rememberMe
        ? java.time.Duration.ofDays(30)
        : java.time.Duration.ofHours(12);

    return refreshTokenService.createRefreshToken(user, validity);
}
@Transactional(readOnly = true)
public LoginResponse refreshLogin(String rawToken) {

    try {
        RefreshToken refreshToken =
                refreshTokenService.verifyRefreshToken(rawToken);

        User user = refreshToken.getUser();

        String newAccessToken =
                jwtService.generateToken(user.getEmail());

        return new LoginResponse(
                newAccessToken,
                user.getId(),
                user.getName(),
                user.getEmail()
        );

    } catch (IllegalArgumentException e) {

        throw new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "Refresh session expired. Please sign in again."
        );
    }
}
}