package tn.pfe.model;

import java.util.Date;

import java.util.List;

import org.springframework.data.annotation.Id;

import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.DBRef;


@Document(collection = "Sprints")
public class Sprint {
	@Id
	private String idSprint;
	private String nomSprint;
	private Date dateDebut;
	private Date dateFin;
	private String objective;
    private String projectId; 

	  @DBRef
	    private List<Epic> Epics;
	  @DBRef
	    private Projet projet;




	public String getNomSprint() {
		return nomSprint;
	}

	public void setNomSprint(String nomSprint) {
		this.nomSprint = nomSprint;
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

	public String getObjective() {
		return objective;
	}

	public void setObjective(String objective) {
		this.objective = objective;
	}

	public void setId(String id) {
       this.idSprint=id;		
	}

	public String getProjectId() {
		return projectId;
	}

	public void setProjectId(String projectId) {
		this.projectId = projectId;
	}
	public Projet getProject() {
		return projet;
	}

	public void setProject(Projet projet) {
		this.projet = projet;
	}
	public String getIdSprint() {
		// TODO Auto-generated method stub
		return idSprint;
	}

	public List<Epic> getEpics() {
		// TODO Auto-generated method stub
		return Epics;
	}
	public void setEpics(List<Epic> epics) {
		this.Epics = epics;
	}


}
