package tn.pfe.service;



import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import tn.pfe.model.Commentaire;
import tn.pfe.model.Epic;
import tn.pfe.model.Sprint;
import tn.pfe.model.Ticket;
import tn.pfe.repository.CommentaireRepository;
import tn.pfe.repository.EpicRepository;
import tn.pfe.repository.TicketRepository;
import java.util.Optional;

import java.util.List;

@Service
public class TicketService {

    @Autowired
    private TicketRepository ticketRepository;
    @Autowired
    private CommentaireRepository commentaireRepository;
  

    public Ticket findById(String id) {
        return ticketRepository.findById(id).orElse(null);
    }

    public Ticket addTicket(Ticket ticket) {
        return ticketRepository.save(ticket);
    }

    public List<Ticket> getAllTickets() {
        return ticketRepository.findAll();
    }

    public Ticket getTicketById(String id) {
        return ticketRepository.findById(id).orElse(null);
    }

 
    public List<Ticket> findTicketsByAssignedMember(String email) {
        // Implémentez la logique pour récupérer les tickets assignés à un membre par son email
        return ticketRepository.findByAssignedTo(email);
    }
    public void deleteTicket(String id) {
        ticketRepository.deleteById(id);
    }
    public List<Ticket> getTicketsByEpicId(String EpicId) {
        return ticketRepository.findByEpicId(EpicId);
    }

    public Ticket updateTicket(String id, Ticket newTicket) {
        Optional<Ticket> optionalTicket = ticketRepository.findById(id);
        if (optionalTicket.isPresent()) {
            Ticket existingTicket = optionalTicket.get();
            // Mettez à jour les champs du ticket existant avec les nouvelles valeurs
            existingTicket.setDateDebut(newTicket.getDateDebut());
            existingTicket.setDateFin(newTicket.getDateFin());
            existingTicket.setDescription(newTicket.getDescription());
            existingTicket.setpriority(newTicket.getpriority());
            existingTicket.setStatus(newTicket.getStatus());
            // Autres champs à mettre à jour selon votre modèle de données
            
            // Enregistrez les modifications dans la base de données
            return ticketRepository.save(existingTicket);
        } else {
            return null;
        }
    }
    public Ticket updateTicketStatus(String id, String newStatus) {
        Optional<Ticket> optionalTicket = ticketRepository.findById(id);
        if (optionalTicket.isPresent()) {
            Ticket existingTicket = optionalTicket.get();
            // Mettez à jour uniquement le statut du ticket existant
            existingTicket.setStatus(newStatus);
            // Enregistrez les modifications dans la base de données
            return ticketRepository.save(existingTicket);
        } else {
            return null;
        }
        
    }
    public List<Ticket> findTicketsByAssignedMembers(String email) {
        List<Ticket> tickets = ticketRepository.findByAssignedTo(email);
        for (Ticket ticket : tickets) {
            List<Commentaire> commentaires = commentaireRepository.findByTicketId(ticket.getId());
            ticket.setCommentaires(commentaires);
        }
        return tickets;
    }
    
 



  
}
