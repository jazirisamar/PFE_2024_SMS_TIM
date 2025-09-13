package tn.pfe.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import org.springframework.stereotype.Repository;

import tn.pfe.model.Membre;
import tn.pfe.model.Projet;

@Repository
public interface MembreRepository extends MongoRepository<Membre, String> {
    // Ajoutez des méthodes personnalisées si nécessaire
    Membre findByMail(String email);
    List<Membre> findByEmail(String email);
    List<Membre> findByProjet_Id(String projetId);


}
