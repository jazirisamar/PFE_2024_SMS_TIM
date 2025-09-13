package tn.pfe.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import tn.pfe.model.Sprint;
import tn.pfe.model.Epic;
import tn.pfe.model.Projet;
import tn.pfe.service.EpicService;
import tn.pfe.service.SprintService;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/sprints")
public class SprintController {

    @Autowired
    private SprintService sprintService;

    @Autowired
    private EpicService epicService;

    @GetMapping
    public List<Sprint> getAllSprints() {
        return sprintService.getAllSprints();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Sprint> getSprintById(@PathVariable String id) {
        Sprint sprint = sprintService.getSprintById(id);
        if (sprint == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(sprint);
    }

    @PostMapping
    public Sprint createSprint(@RequestBody Sprint sprint) {
        return sprintService.addSprint(sprint);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Sprint> updateSprint(@PathVariable String id, @RequestBody Sprint sprint) {
        Sprint updatedSprint = sprintService.updateSprint(id, sprint);
        if (updatedSprint == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(updatedSprint);
    }

    @DeleteMapping("/{id}")
    public void deleteSprint(@PathVariable String id) {
        sprintService.deleteSprint(id);
    }
    

   
    @GetMapping("/sprints/{sprintId}") // Modification de l'annotation pour rendre la méthode unique
    public ResponseEntity<List<Epic>> getEpicsBySprintId(@PathVariable String sprintId) {
        try {
            List<Epic> epics = epicService.getEpicsBySprintId(sprintId);
            if (epics.isEmpty()) {
                return ResponseEntity.noContent().build();
            }
            return ResponseEntity.ok(epics);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().build();
        }
    }
    @PostMapping("/{sprintId}")

    public ResponseEntity<Epic> addEpic(
            @PathVariable String sprintId,
            @RequestBody Epic epic) {
        try {
            Sprint sprint = sprintService.findById(sprintId);
            
            if (sprint == null) {
                return ResponseEntity.notFound().build();
            }

            epic.setSprint(sprint);

            Epic addedEpic = epicService.addEpic(epic);

            return ResponseEntity.ok(addedEpic);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().build();
        }
    }
}
