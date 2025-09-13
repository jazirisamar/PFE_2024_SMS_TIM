package tn.pfe.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;


import org.springframework.stereotype.Service;

import tn.pfe.model.Commentaire;
import tn.pfe.model.Epic;
import tn.pfe.model.Ticket;
import tn.pfe.repository.CommentaireRepository;


@Service
public class CommentaireService {

    @Autowired
    private CommentaireRepository commentaireRepository;
    @Autowired
    private TicketService ticketService;
    public Commentaire addCommentaire(Commentaire commentaire) {
        return commentaireRepository.save(commentaire);
    }
    public List<Commentaire> getCommentairesByTicketId(String ticketId) {
        return commentaireRepository.findByTicketId(ticketId);
    }

    public Commentaire findById(String id) {
        return commentaireRepository.findById(id).get();
    }
    public void addCommentToTicket(String ticketId, Commentaire commentaire) {
        // Ajoutez le commentaire au ticket spécifié
        Ticket ticket = ticketService.getTicketById(ticketId);
        if (ticket != null) {
            List<Commentaire> commentaires = ticket.getCommentaires();
            commentaires.add(commentaire);
            ticket.setCommentaires(commentaires);
            ticketService.addTicket(ticket);
        } else {
            throw new RuntimeException("Le ticket spécifié n'a pas été trouvé.");
        }
        }
    public Commentaire findCommentaireById(String id) {
        return commentaireRepository.findById(id).orElse(null);
    }
    public Commentaire updateCommentaire(String id, Commentaire newCommentaire) {
        Commentaire existingCommentaire = commentaireRepository.findById(id).orElse(null);
        if (existingCommentaire != null) {
            existingCommentaire.setDescription(newCommentaire.getDescription());
            // Update other properties as needed
            return commentaireRepository.save(existingCommentaire);
        } else {
            return null; // Handle error: Commentaire not found
        }
    }
    public void deleteCommentaire(String id) {
        commentaireRepository.deleteById(id);
    }
    public List<Commentaire> getCommantaireByTicketId(String ticketId) {
        return commentaireRepository.findByTicketId(ticketId);
    }
    
    
    
}
