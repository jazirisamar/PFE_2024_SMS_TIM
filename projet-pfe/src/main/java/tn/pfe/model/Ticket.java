package tn.pfe.model;

import java.util.Date;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.DBRef;

import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "Tickets")
public class Ticket {
	@Id
	private String id;
	private String description;
	private String type;
	private Date dateDebut;
	private Date dateFin;
	private String priority;
	private String status;
	private String assignedTo;
	private String epicId;
	  @DBRef
	    private Epic epic;
	  @DBRef
	    private List<Commentaire>Commentaires;
	

	public String getDescription() {
		return description;
	}

	public void setDescription(String Description) {
		this.description = Description;
	}

	public String getType() {
		return type;
	}

	public void setType(String type) {
		this.type = type;
	}

	public Date getDateDebut() {
		return dateDebut;
	}

	public void setDateDebut(Date dateDebut) {
		this.dateDebut = dateDebut;
	}

	public Date getDateFin() {
		return dateFin;
	}

	public void setDateFin(Date dateFin) {
		this.dateFin = dateFin;
	}

	public String getpriority() {
		return priority;
	}

	public void setpriority(String priority) {
		this.priority = priority;
	}

	public void setEpic(Epic epic2) {
        this.epic=epic2;		
	}

	public void setCommentaires(List<Commentaire> commentaires2) {
		this.Commentaires=commentaires2;
		
	}

	public List<Commentaire> getCommentaires() {
		return Commentaires;
	}

	public String getAssignedTo() {
		return assignedTo;
	}

	public void setAssignedTo(String assignedTo) {
		this.assignedTo = assignedTo;
	}

	public String getEpicId() {
		return epicId;
	}

	public void setEpicId(String idEpic) {
		this.epicId = idEpic;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}
	public String getId() {
		return id;
	}

	public void setId(String id) {
		this.id = id;
	}
	
	
}
