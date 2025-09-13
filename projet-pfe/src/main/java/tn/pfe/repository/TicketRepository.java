package tn.pfe.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import tn.pfe.model.Ticket;

@Repository
public interface TicketRepository extends MongoRepository<Ticket, String> {
	List<Ticket> findByEpicId(String epicId);

    List<Ticket> findByAssignedTo(String assignedMemberEmail);
	
}
