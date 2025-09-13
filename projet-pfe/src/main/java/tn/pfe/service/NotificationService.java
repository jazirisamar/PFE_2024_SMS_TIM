package tn.pfe.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import tn.pfe.model.Notification;
import tn.pfe.repository.NotificationRepository;

@Service
public class NotificationService {

    @Autowired
    private NotificationRepository notificationRepository;

    public Notification findById(String id) {
        return notificationRepository.findById(id).get();
    }

    // You can add more methods as needed for your application logic
}
