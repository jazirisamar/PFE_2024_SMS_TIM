package tn.pfe.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import tn.pfe.model.Sprint;
import tn.pfe.repository.SprintRepository;

@Service
public class SprintService {

    @Autowired
    private SprintRepository sprintRepository;

    public Sprint findById(String id) {
        return sprintRepository.findById(id).get();
    }
    
    public Sprint addSprint(Sprint sprint) {
        // Associer la sprint au projet en définissant son projectId
        sprint.setProjectId(sprint.getProject().getId());
        return sprintRepository.save(sprint);
    }


    public List<Sprint> getAllSprints() {
        return sprintRepository.findAll();
    }

    public Sprint getSprintById(String id) {
        return sprintRepository.findById(id).orElse(null);
    }
    
    public void deleteSprint(String id) {
        sprintRepository.deleteById(id);
    }
    
    public Sprint updateSprint(String id, Sprint sprint) {
        if (sprintRepository.existsById(id)) {
            sprint.setId(id);
            return sprintRepository.save(sprint);
        } else {
            return null; // Sprint with given id not found
        }
    }
    
    public List<Sprint> getSprintsByProjectId(String projectId) {
        return sprintRepository.findByProjectId(projectId);
    }
}
