package com.interviewprep.ai_interview_platform.service;

import com.interviewprep.ai_interview_platform.entity.Notification;
import com.interviewprep.ai_interview_platform.entity.User;
import com.interviewprep.ai_interview_platform.repository.NotificationRepository;
import com.interviewprep.ai_interview_platform.repository.UserRepository;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    public NotificationService(
            NotificationRepository notificationRepository,
            UserRepository userRepository) {

        this.notificationRepository = notificationRepository;
        this.userRepository = userRepository;
    }


    private User getCurrentUser() {

        Authentication authentication =
                SecurityContextHolder
                        .getContext()
                        .getAuthentication();

        String email = authentication.getName();

        return userRepository.findByEmail(email);
    }


    public List<Notification> getNotifications() {

        User user = getCurrentUser();

        return notificationRepository
                .findByUserIdOrderByCreatedAtDesc(
                        user.getId()
                );
    }


    public long getUnreadCount() {

        User user = getCurrentUser();

        return notificationRepository
                .countByUserIdAndReadFalse(
                        user.getId()
                );
    }


    public void markAsRead(Long notificationId) {

        User user = getCurrentUser();

        Notification notification =
                notificationRepository
                        .findById(notificationId)
                        .orElseThrow(
                                () -> new RuntimeException(
                                        "Notification not found"
                                )
                        );

        // Make sure this notification belongs
        // to the currently logged-in user.

        if (!notification.getUser().getId()
                .equals(user.getId())) {

            throw new RuntimeException(
                    "Unauthorized notification access"
            );
        }

        notification.setRead(true);

        notificationRepository.save(notification);
    }


    public void markAllAsRead() {

        User user = getCurrentUser();

        List<Notification> notifications =
                notificationRepository
                        .findByUserIdOrderByCreatedAtDesc(
                                user.getId()
                        );

        for (Notification notification : notifications) {

            notification.setRead(true);

        }

        notificationRepository.saveAll(notifications);
    }


    public Notification createNotification(
            User user,
            String title,
            String message,
            String type) {

        Notification notification =
                new Notification();

        notification.setUser(user);

        notification.setTitle(title);

        notification.setMessage(message);

        notification.setType(type);

        notification.setRead(false);

        notification.setCreatedAt(
                LocalDateTime.now()
        );

        return notificationRepository.save(
                notification
        );
    }
}
