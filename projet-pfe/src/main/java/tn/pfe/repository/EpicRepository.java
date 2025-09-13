package tn.pfe.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import tn.pfe.model.Epic;

@Repository
public interface EpicRepository extends MongoRepository<Epic, String> {
    List<Epic> findBySprintId(String sprintId);
}