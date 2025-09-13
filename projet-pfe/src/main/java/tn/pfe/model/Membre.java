package tn.pfe.model;

import org.springframework.data.mongodb.core.mapping.DBRef;


import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "Membres")
public class Membre extends User {
    
    @DBRef
    private Projet projet;
    
    private String role;
    private String attribution;
    
    

	public Projet getProjet() {
        return projet;
    }

    public void setProjet(Projet projet) {
        this.projet = projet;

    }

	public String getRole() {
		return role;

   }
	public String getAttribution() {
		return attribution;

	}

	public void setRole(String role) {
		this.role = role;
	}
	public enum Role{
		SCRUMMASTER,
		MEMBERSCRUM,
		MEMBERKANBAN,
	}
}

