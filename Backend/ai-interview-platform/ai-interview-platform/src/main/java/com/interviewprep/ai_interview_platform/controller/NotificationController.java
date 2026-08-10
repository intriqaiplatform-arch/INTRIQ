package com.interviewprep.ai_interview_platform.controller;

import com.interviewprep.ai_interview_platform.entity.Notification;
import com.interviewprep.ai_interview_platform.service.NotificationService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(
            NotificationService notificationService) {

        this.notificationService =
                notificationService;
    }


    @GetMapping
    public List<Notification> getNotifications() {

        return notificationService
                .getNotifications();
    }


    @GetMapping("/unread-count")
    public long getUnreadCount() {

        return notificationService
                .getUnreadCount();
    }


    @PutMapping("/{id}/read")
    public void markAsRead(
            @PathVariable Long id) {

        notificationService
                .markAsRead(id);
    }


    @PutMapping("/read-all")
    public void markAllAsRead() {

        notificationService
                .markAllAsRead();
    }
}
