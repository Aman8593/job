package com.notification.service;

import com.notification.dto.NotificationRequest;
import com.notification.dto.NotificationResponse;
import com.notification.entity.Notification;
import com.notification.repository.NotificationRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Slf4j
public class NotificationService {

    @Autowired
    private NotificationRepository notificationRepository;

    @Autowired(required = false)
    private JavaMailSender mailSender;

    @Value("${spring.mail.from:noreply@hirehub.com}")
    private String fromEmail;

    public void sendEmailNotification(NotificationRequest request) {
        try {
            Notification notification = new Notification();
            notification.setRecipientId(request.getRecipientId());
            notification.setRecipientEmail(request.getRecipientEmail());
            notification.setNotificationType(request.getNotificationType());
            notification.setSubject(request.getSubject());
            notification.setMessage(request.getMessage());

            if (mailSender != null) {
                sendEmail(request.getRecipientEmail(), request.getSubject(), request.getMessage());
                notification.setIsSent(true);
                notification.setSentAt(LocalDateTime.now());
                log.info("Email sent to: {}", request.getRecipientEmail());
            } else {
                log.warn("Mail sender not configured, saving notification without sending");
            }

            notificationRepository.save(notification);
            log.info("Notification saved to database: {}", request.getRecipientEmail());
        } catch (Exception e) {
            log.error("Error sending email notification to {}: {}", request.getRecipientEmail(), e.getMessage());
            throw new RuntimeException("Failed to send notification", e);
        }
    }

    public void sendAlert(NotificationRequest alertRequest) {
        try {
            Notification alert = new Notification();
            alert.setRecipientId(alertRequest.getRecipientId());
            alert.setRecipientEmail(alertRequest.getRecipientEmail());
            alert.setNotificationType("ALERT");
            alert.setSubject(alertRequest.getSubject());
            alert.setMessage(alertRequest.getMessage());

            if (mailSender != null) {
                sendEmail(alertRequest.getRecipientEmail(), 
                         "[ALERT] " + alertRequest.getSubject(), 
                         alertRequest.getMessage());
                alert.setIsSent(true);
                alert.setSentAt(LocalDateTime.now());
                log.info("Alert sent to: {}", alertRequest.getRecipientEmail());
            } else {
                log.warn("Mail sender not configured, saving alert without sending");
            }

            notificationRepository.save(alert);
            log.info("Alert saved to database: {}", alertRequest.getRecipientEmail());
        } catch (Exception e) {
            log.error("Error sending alert to {}: {}", alertRequest.getRecipientEmail(), e.getMessage());
            throw new RuntimeException("Failed to send alert", e);
        }
    }

    private void sendEmail(String to, String subject, String body) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(to);
            message.setSubject(subject);
            message.setText(body);
            mailSender.send(message);
        } catch (Exception e) {
            log.error("Error sending email: {}", e.getMessage());
            throw new RuntimeException("Failed to send email", e);
        }
    }

    public NotificationResponse getNotificationById(Long id) {
        return notificationRepository.findById(id)
                .map(this::convertToResponse)
                .orElseThrow(() -> new RuntimeException("Notification not found"));
    }

    public List<NotificationResponse> getNotificationsByRecipientId(Long recipientId) {
        return notificationRepository.findByRecipientId(recipientId)
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    public List<NotificationResponse> getUnreadNotifications(Long recipientId) {
        return notificationRepository.findByRecipientIdAndIsRead(recipientId, false)
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    public void markAsRead(Long notificationId) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new RuntimeException("Notification not found"));
        notification.setIsRead(true);
        notificationRepository.save(notification);
        log.info("Notification marked as read: {}", notificationId);
    }

    public void markAllAsRead(Long recipientId) {
        List<Notification> unreadNotifications = notificationRepository
                .findByRecipientIdAndIsRead(recipientId, false);
        unreadNotifications.forEach(notification -> notification.setIsRead(true));
        notificationRepository.saveAll(unreadNotifications);
        log.info("All notifications marked as read for user: {}", recipientId);
    }

    public void deleteNotification(Long notificationId) {
        notificationRepository.deleteById(notificationId);
        log.info("Notification deleted: {}", notificationId);
    }

    private NotificationResponse convertToResponse(Notification notification) {
        return new NotificationResponse(
                notification.getId(),
                notification.getRecipientId(),
                notification.getRecipientEmail(),
                notification.getNotificationType(),
                notification.getSubject(),
                notification.getMessage(),
                notification.getIsRead(),
                notification.getIsSent(),
                notification.getSentAt(),
                notification.getCreatedAt(),
                notification.getUpdatedAt()
        );
    }
}

