package tn.pfe.model;

import org.springframework.data.annotation.Id;


import org.springframework.data.mongodb.core.mapping.DBRef;
import org.springframework.data.mongodb.core.mapping.Document;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Date;
import java.util.List;

@Document(collection = "epics")
public class Epic {
	@Id
	private String idEpic;
	private String description;
	private Date dateDebut;
	private Date dateFin;
	private String sprintId;
	  @DBRef
	    private List<Ticket> Tickets; 
	  @DBRef
	    private Sprint sprint;
	  
	  
	public String getIdEpic() {
		return idEpic;
	}
	public void setIdEpic(String idEpic) {
		this.idEpic = idEpic;
	}
	
	public String getDescription() {
		return description;
	}
	public Sprint getSprint() {
		return sprint;
	}
	

	public void setDescription(String description) {
		this.description = description;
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

	

	public void setSprint(Sprint sprint2) {
		this.sprint=sprint2;
		
	}

	public String getSprintId() {
		return sprintId;
	}

	public void setSprintId(String sprintId) {
		this.sprintId = sprintId;
	}




}
