package com.notification.controller;

import com.notification.dto.NotificationRequest;
import com.notification.dto.NotificationResponse;
import com.notification.kafka.NotificationProducer;
import com.notification.service.NotificationService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@Slf4j
public class NotificationController {

    @Autowired
    private NotificationService notificationService;

    @Autowired
    private NotificationProducer notificationProducer;

    private String getAuthenticatedUserId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.isAuthenticated()) {
            return (String) authentication.getPrincipal();
        }
        return "unknown";
    }

    @PostMapping("/send")
    public ResponseEntity<String> sendNotification(@RequestBody NotificationRequest request) {
        String userId = getAuthenticatedUserId();
        log.info("User {} received notification request: {}", userId, request);
        try {
            notificationProducer.sendNotification(request);
            return ResponseEntity.ok("Notification queued successfully");
        } catch (Exception e) {
            log.error("Error sending notification: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error sending notification: " + e.getMessage());
        }
    }

    @PostMapping("/alert")
    public ResponseEntity<String> sendAlert(@RequestBody NotificationRequest alertRequest) {
        String userId = getAuthenticatedUserId();
        log.info("User {} received alert request: {}", userId, alertRequest);
        try {
            notificationProducer.sendAlert(alertRequest);
            return ResponseEntity.ok("Alert queued successfully");
        } catch (Exception e) {
            log.error("Error sending alert: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error sending alert: " + e.getMessage());
        }
    }

    @GetMapping("/{notificationId}")
    public ResponseEntity<NotificationResponse> getNotification(@PathVariable Long notificationId) {
        try {
            NotificationResponse response = notificationService.getNotificationById(notificationId);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error retrieving notification: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    @GetMapping("/user/{recipientId}")
    public ResponseEntity<List<NotificationResponse>> getUserNotifications(@PathVariable Long recipientId) {
        log.info("Fetching notifications for user: {}", recipientId);
        try {
            List<NotificationResponse> notifications = notificationService.getNotificationsByRecipientId(recipientId);
            return ResponseEntity.ok(notifications);
        } catch (Exception e) {
            log.error("Error retrieving user notifications: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/user/{recipientId}/unread")
    public ResponseEntity<List<NotificationResponse>> getUnreadNotifications(@PathVariable Long recipientId) {
        log.info("Fetching unread notifications for user: {}", recipientId);
        try {
            List<NotificationResponse> notifications = notificationService.getUnreadNotifications(recipientId);
            return ResponseEntity.ok(notifications);
        } catch (Exception e) {
            log.error("Error retrieving unread notifications: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @PutMapping("/{notificationId}/read")
    public ResponseEntity<String> markAsRead(@PathVariable Long notificationId) {
        try {
            notificationService.markAsRead(notificationId);
            return ResponseEntity.ok("Notification marked as read");
        } catch (Exception e) {
            log.error("Error marking notification as read: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Notification not found");
        }
    }

    @PutMapping("/user/{recipientId}/read-all")
    public ResponseEntity<String> markAllAsRead(@PathVariable Long recipientId) {
        try {
            notificationService.markAllAsRead(recipientId);
            return ResponseEntity.ok("All notifications marked as read");
        } catch (Exception e) {
            log.error("Error marking all notifications as read: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @DeleteMapping("/{notificationId}")
    public ResponseEntity<String> deleteNotification(@PathVariable Long notificationId) {
        try {
            notificationService.deleteNotification(notificationId);
            return ResponseEntity.ok("Notification deleted successfully");
        } catch (Exception e) {
            log.error("Error deleting notification: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Notification not found");
        }
    }

    @GetMapping("/health")
    public ResponseEntity<String> health() {
        return ResponseEntity.ok("Notification Microservice is running");
    }
}

