package tn.pfe.model;

import java.util.Date;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.DBRef;


import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "Commentaires")
public class Commentaire {
	@Id
	private String idCommentaire;
	private String description;
	private Date date;
	private String ticketId;
	@DBRef
	private Ticket Ticket;
	
	


	public String getIdCommentaire() {
		return idCommentaire;
	}

	public void setidCommentaire(String id) {
		this.idCommentaire = id;
	}

	public Ticket getTicket() {
		return Ticket;
	}

	public void setTicket(Ticket ticket) {
		Ticket = ticket;
	}



	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getId() {
		return ticketId;
	}

	public void setId(String ticketId) {
		this.ticketId = ticketId;
	}

	public Date getDate() {
		return date;
	}

	public void setDate(Date date) {
		this.date = date;
	}





	// Getters and Setters
}
