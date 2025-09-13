package tn.pfe.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import tn.pfe.model.Commentaire;
import tn.pfe.model.Epic;
import tn.pfe.model.Ticket;
import tn.pfe.service.CommentaireService;
import tn.pfe.service.TicketService;

import java.util.Date;
import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/tickets")
public class TicketController {

    @Autowired
    private TicketService ticketService;
    @Autowired
    private TicketService epicService;
    @Autowired
    private CommentaireService commentaireService;

    @PostMapping("/insert")
    public ResponseEntity<Ticket> addTicket(@RequestBody Ticket ticket) {
        Ticket newTicket = ticketService.addTicket(ticket);
        return ResponseEntity.status(HttpStatus.CREATED).body(newTicket);
    }

    @GetMapping("/find/{id}")
    public ResponseEntity<Ticket> getTicketById(@PathVariable String id) {
        Ticket ticket = ticketService.getTicketById(id);
        if (ticket != null) {
            return ResponseEntity.ok(ticket);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/all")
    public ResponseEntity<List<Ticket>> getAllTickets() {
        List<Ticket> tickets = ticketService.getAllTickets();
        tickets.forEach(ticket -> {
            List<Commentaire> commentaires = commentaireService.getCommentairesByTicketId(ticket.getId());
            ticket.setCommentaires(commentaires);  // Assuming your Ticket model has a setCommentaires method
        });
        return ResponseEntity.ok(tickets);
    }


    @PutMapping("/update/{id}")
    public ResponseEntity<Ticket> updateTicket(@PathVariable String id, @RequestBody Ticket newTicket) {
        Ticket updatedTicket = ticketService.updateTicket(id, newTicket);
        if (updatedTicket != null) {
            return ResponseEntity.ok(updatedTicket);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/updates/{id}")
    public ResponseEntity<Ticket> updateTicketStatus(@PathVariable String id, @RequestBody String newStatus) {
        Ticket updatedTicket = ticketService.updateTicketStatus(id, newStatus);
        if (updatedTicket != null) {
            return ResponseEntity.ok(updatedTicket);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTicket(@PathVariable String id) {
        ticketService.deleteTicket(id);
        return ResponseEntity.noContent().build();
    }

   

    @GetMapping("/assigned/{email}")
    public ResponseEntity<List<Ticket>> getTicketsByAssignedMember(@PathVariable String email) {
        List<Ticket> tickets = ticketService.findTicketsByAssignedMember(email);
        return ResponseEntity.ok(tickets);
    }

    @GetMapping("/{ticketId}")
    public ResponseEntity<List<Commentaire>> getCommentairesByTicketId(@PathVariable String ticketId) {
        try {
            List<Commentaire> commentaires = commentaireService.getCommentairesByTicketId(ticketId);
            if (commentaires.isEmpty()) {
                return ResponseEntity.noContent().build();
            }
            return ResponseEntity.ok(commentaires);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().build();
        }
    }



    @PostMapping("/{ticketId}/comments")
    public ResponseEntity<Commentaire> addCommentaire(
            @PathVariable String ticketId,
            @RequestBody Commentaire commentaire) {
        try {
            Ticket ticket = ticketService.getTicketById(ticketId);
            if (ticket == null) {
                return ResponseEntity.notFound().build();
            }

            commentaire.setTicket(ticket);
            commentaire.setId(ticketId); 
            commentaire.setDate(new Date()); // Utilisez java.util.Date pour obtenir la date actuelle
            Commentaire addedCommentaire = commentaireService.addCommentaire(commentaire);
            return ResponseEntity.status(HttpStatus.CREATED).body(addedCommentaire);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().build();
        }
    }
 
}
