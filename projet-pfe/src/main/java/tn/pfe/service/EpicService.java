package tn.pfe.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import tn.pfe.model.Epic;
import tn.pfe.model.Sprint;
import tn.pfe.repository.EpicRepository;

@Service
public class EpicService {

    @Autowired
    private EpicRepository epicRepository;

    public Epic findById(String id) {
        return epicRepository.findById(id).orElse(null);
    }

    
    public Epic addEpic(Epic epic) {
    	epic.setSprintId(epic.getSprint().getIdSprint());
        return epicRepository.save(epic);
    }

    public List<Epic> getAllEpics() {
        return epicRepository.findAll();
    }

    public Epic getEpicById(String id) {
        return epicRepository.findById(id).orElse(null);
    }
    public List<Epic> getEpicsBySprintId(String sprintId) {
        return epicRepository.findBySprintId(sprintId);
    }
    public void deleteEpic(String id) {
        epicRepository.deleteById(id);
    }

    public Epic updateEpic(String id, Epic epic) {
        if (epicRepository.existsById(id)) {
            epic.setIdEpic(id);
            return epicRepository.save(epic);
        } else {
            return null; // Epic with given id not found
        }
    }

}
