package tn.pfe.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import tn.pfe.model.Notification;

@Repository
public interface NotificationRepository extends MongoRepository<Notification, String> {
    // Ajoutez des méthodes personnalisées si nécessaire
}
