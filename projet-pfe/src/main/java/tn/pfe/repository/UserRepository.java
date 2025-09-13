package tn.pfe.repository;


import org.springframework.data.mongodb.repository.MongoRepository;

import org.springframework.stereotype.Repository;

import tn.pfe.model.User;

@Repository
public interface UserRepository extends MongoRepository<User, String> {
    // Ajoutez des méthodes personnalisées si nécessaire
    User findByEmail(String email);



}
