package tn.pfe.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import tn.pfe.model.Projet;

@Repository
public interface ProjetRepository extends MongoRepository<Projet, String> {
	Optional<Projet> findById(List<String> emails);
    Optional<Projet> findByNomProjet(String nomProjet);

}
