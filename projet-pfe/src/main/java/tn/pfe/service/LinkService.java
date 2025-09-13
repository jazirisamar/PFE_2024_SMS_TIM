package tn.pfe.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import tn.pfe.model.Ticket;
import tn.pfe.model.Epic;
import tn.pfe.model.Sprint;

@Service
public class LinkService {
    @Autowired
    private SprintService sprintService;
    
    @Autowired
    private EpicService epicService;
    
    @Autowired
    private TicketService ticketService;

    public void linkTicketToEpic(String ticketId, String epicId) {
        Ticket ticket = ticketService.getTicketById(ticketId);
        Epic epic = epicService.getEpicById(epicId);
        if (ticket != null && epic != null) {
            ticket.setEpic(epic);
            ticketService.addTicket(ticket);
        } else {
            throw new RuntimeException("Le ticket ou l'epic spécifiée n'a pas été trouvé.");
        }
    }

    public void linkEpicToSprint(String epicId, String sprintId) {
        Epic epic = epicService.getEpicById(epicId);
        Sprint sprint = sprintService.getSprintById(sprintId);
        if (epic != null && sprint != null) {
            epic.setSprint(sprint);
            epicService.addEpic(epic);
        } else {
            throw new RuntimeException("L'epic ou le sprint spécifié n'a pas été trouvé.");
        }
    }
}
