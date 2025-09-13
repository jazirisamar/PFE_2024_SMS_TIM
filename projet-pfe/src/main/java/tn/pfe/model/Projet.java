package tn.pfe.model;

import org.springframework.data.annotation.Id;


import org.springframework.data.mongodb.core.mapping.Document;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import org.springframework.data.mongodb.core.mapping.DBRef;
import java.util.ArrayList;
import java.util.List;

@Document(collection = "projets") 
public class Projet {
    @Id
    private String id;
    private String nomProjet;
    private String type;
    private String role;


    @DBRef
    private List<Membre> membres;
    @DBRef
    private Admin admin;
    @JsonIgnoreProperties("projet")
    public Admin getAdmin() {
		return admin;
	}

	public void setAdmin(Admin admin) {
		this.admin = admin;
	}

	public List<Sprint> getSprints() {
		return Sprints;
	}

	public void setSprints(List<Sprint> sprints) {
		Sprints = sprints;
	}

	public List<Epic> getEpics() {
		return Epics;
	}

	public void setEpics(List<Epic> epics) {
		Epics = epics;
	}

	public void setId(String id) {
		this.id = id;
	}

	@DBRef
    private List<Sprint> Sprints; 
    @DBRef
    private List<Epic> Epics; 

    public Projet() {
        this.membres = new ArrayList<>(); 
    }
    
    // Getters and setters
    public String getNomProjet() {
        return nomProjet;
    }

    public void setNomProjet(String nomProjet) {
        this.nomProjet = nomProjet;
    }



    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    // Ignore the membres field during JSON serialization to avoid infinite recursion
    @JsonIgnoreProperties("projet")
    public List<Membre> getMembres() {
        return membres;
    }

    public void setMembres(List<Membre> membres) {
        this.membres = membres;
    }

    public String getId() {
        return id;
    }

	public void setRole(String role) {
		this.role = role;
	}



 
}
