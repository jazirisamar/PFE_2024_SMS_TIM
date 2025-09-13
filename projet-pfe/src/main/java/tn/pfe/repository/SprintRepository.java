package tn.pfe.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import tn.pfe.model.Sprint;

@Repository
public interface SprintRepository extends MongoRepository<Sprint, String> {
    List<Sprint> findByProjectId(String projectId);

}
