package tn.pfe.controller;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import tn.pfe.service.LinkService;

@RestController
@RequestMapping("/api/link")
public class LinkController {

    @Autowired
    private LinkService linkService;

    @PostMapping("/ticket-to-epic")
    public void linkTicketToEpic(@RequestParam("ticketId") String ticketId, @RequestParam("epicId") String epicId) {
        linkService.linkTicketToEpic(ticketId, epicId);
    }

    @PostMapping("/epic-to-sprint")
    public void linkEpicToSprint(@RequestParam("epicId") String epicId, @RequestParam("sprintId") String sprintId) {
        linkService.linkEpicToSprint(epicId, sprintId);
    }
}

