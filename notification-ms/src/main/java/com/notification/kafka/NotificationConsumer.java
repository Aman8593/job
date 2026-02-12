package com.notification.kafka;

import com.notification.dto.NotificationRequest;
import com.notification.service.NotificationService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
@Slf4j
public class NotificationConsumer {

    private final NotificationService notificationService;

    public NotificationConsumer(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @KafkaListener(topics = "notification-topic", groupId = "notification-group", 
                   containerFactory = "kafkaListenerContainerFactory")
    public void consume(NotificationRequest notificationRequest) {
        log.info("Consuming notification from Kafka topic: {}", notificationRequest);
        try {
            notificationService.sendEmailNotification(notificationRequest);
            log.info("Notification processed successfully: {}", notificationRequest.getRecipientEmail());
        } catch (Exception e) {
            log.error("Error processing notification: {}", notificationRequest, e);
        }
    }

    @KafkaListener(topics = "alert-topic", groupId = "alert-group", 
                   containerFactory = "kafkaListenerContainerFactory")
    public void consumeAlert(NotificationRequest alertRequest) {
        log.info("Consuming alert from Kafka topic: {}", alertRequest);
        try {
            notificationService.sendAlert(alertRequest);
            log.info("Alert processed successfully: {}", alertRequest.getRecipientEmail());
        } catch (Exception e) {
            log.error("Error processing alert: {}", alertRequest, e);
        }
    }
}

