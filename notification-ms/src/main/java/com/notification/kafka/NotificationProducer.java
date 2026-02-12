package com.notification.kafka;

import com.notification.dto.NotificationRequest;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.kafka.support.KafkaHeaders;
import org.springframework.messaging.Message;
import org.springframework.messaging.support.MessageBuilder;
import org.springframework.stereotype.Service;

@Service
@Slf4j
public class NotificationProducer {

    private final KafkaTemplate<String, NotificationRequest> kafkaTemplate;

    public NotificationProducer(KafkaTemplate<String, NotificationRequest> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void sendNotification(NotificationRequest notificationRequest) {
        log.info("Sending notification to Kafka topic: {}", notificationRequest);

        Message<NotificationRequest> message = MessageBuilder
                .withPayload(notificationRequest)
                .setHeader(KafkaHeaders.TOPIC, "notification-topic")
                .build();

        kafkaTemplate.send(message);
        log.info("Notification sent successfully: {}", notificationRequest);
    }

    public void sendAlert(NotificationRequest alertRequest) {
        log.info("Sending alert to Kafka topic: {}", alertRequest);

        Message<NotificationRequest> message = MessageBuilder
                .withPayload(alertRequest)
                .setHeader(KafkaHeaders.TOPIC, "alert-topic")
                .build();

        kafkaTemplate.send(message);
        log.info("Alert sent successfully: {}", alertRequest);
    }
}

