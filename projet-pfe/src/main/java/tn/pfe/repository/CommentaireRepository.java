package tn.pfe.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import tn.pfe.model.Commentaire;

@Repository
public interface CommentaireRepository extends MongoRepository<Commentaire, String> {

    List<Commentaire> findByTicketId(String ticketId);
    void deleteById(String id);
}
