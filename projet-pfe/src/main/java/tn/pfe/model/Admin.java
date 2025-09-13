package tn.pfe.model;

import java.util.ArrayList;
import java.util.List;

import org.springframework.data.mongodb.core.mapping.DBRef;
import org.springframework.data.mongodb.core.mapping.Document;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Document(collection = "admins")
public class Admin extends User {

    @DBRef
    private List<Projet> projets = new ArrayList<>();

    private boolean enabled = true;

    @JsonIgnoreProperties("admin")
    public List<Projet> getProjets() {
        return projets;
    }

    public void setProjets(List<Projet> projets) {
        this.projets = projets;
    }

    public void addProjet(Projet projet) {
        this.projets.add(projet);
    }

    public void removeProjet(Projet projet) {
        this.projets.remove(projet);
    }

    public Admin() {
        super();
    }

    public void setEnabled(boolean enabled) {
        this.enabled = enabled;
    }
}
