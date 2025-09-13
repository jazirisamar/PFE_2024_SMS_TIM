package tn.pfe.controller;

import java.util.List;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import tn.pfe.model.Epic;
import tn.pfe.model.Sprint;
import tn.pfe.model.Ticket;
import tn.pfe.service.EpicService;
import tn.pfe.service.SprintService;
import tn.pfe.service.TicketService;

@RestController
@RequestMapping("/api/epics")
@CrossOrigin(origins = "http://localhost:3000")
public class EpicController {
    @Autowired
    private EpicService epicService;
    @Autowired
    private SprintService sprintService;
    @Autowired
    private TicketService ticketService;


    @GetMapping("/{id}")
    public ResponseEntity<Epic> getEpicById(@PathVariable String id) {
        return ResponseEntity.ok(epicService.getEpicById(id));
    }

    @PostMapping
    public ResponseEntity<Epic> createEpic(@RequestBody Epic epic) {
        return ResponseEntity.ok(epicService.addEpic(epic));
    }

   /* @PostMapping("/{epicId}/sprint/{sprintId}")
    public ResponseEntity<Epic> linkEpicToSprint(@PathVariable String epicId, @PathVariable String sprintId) {
        Epic epic = epicService.getEpicById(epicId);
        Sprint sprint = sprintService.getSprintById(sprintId);
        epic.setSprint(sprint);
        return ResponseEntity.ok(epicService.addEpic(epic));
    }*/
    @GetMapping("/epics/{idEpic}")
    public ResponseEntity<List<Ticket>> getTicketsByEpicId(@PathVariable String idEpic) {
        try {
            List<Ticket> tickets = ticketService.getTicketsByEpicId(idEpic);
            if (tickets.isEmpty()) {
                return ResponseEntity.noContent().build();
            }
            return ResponseEntity.ok(tickets);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().build();
        }
    }

    @PostMapping("/{epicId}")
    public ResponseEntity<Ticket> addTicket(
            @PathVariable String epicId,
            @RequestBody Ticket ticket) {
        try {
            Epic epic = epicService.findById(epicId);
            
            if (epic == null) {
                return ResponseEntity.notFound().build();
            }

            ticket.setEpic(epic);

            Ticket addedTicket = ticketService.addTicket(ticket);

            return ResponseEntity.ok(addedTicket);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().build();
        }
    }
    @PutMapping("/{id}")
    public ResponseEntity<Epic> updateEpic(@PathVariable String id, @RequestBody Epic epic) {
        Epic updatedEpic = epicService.updateEpic(id, epic);
        if (updatedEpic != null) {
            return ResponseEntity.ok(updatedEpic);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEpic(@PathVariable String id) {
        epicService.deleteEpic(id);
        return ResponseEntity.noContent().build();
    }
}
