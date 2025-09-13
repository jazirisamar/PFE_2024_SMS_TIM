package tn.pfe.controller;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.RequestEntity;

import tn.pfe.model.Admin;
import tn.pfe.model.Membre;
import tn.pfe.model.Projet;
import tn.pfe.model.Sprint;
import tn.pfe.model.User;
import tn.pfe.service.AdminService;
import tn.pfe.service.ProjetService;
import tn.pfe.service.SprintService;
import tn.pfe.service.UserService;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/projets")
public class ProjetController {
    @Autowired
    private ProjetService projetService;
    
    @Autowired
    private AdminService Adminservice;
    @Autowired
    private  SprintService sprintService;
    @Autowired
    private UserService userService; 

    
    @GetMapping("/all")
    public List<Projet> getProjets() {
        return projetService.getProjets();
    }
    @PostMapping("/insert")
    public ResponseEntity<Projet> insert(@RequestBody Projet projet) {
        try {
            // Add the project
            Projet projetInserted = projetService.addProjet(projet);
            // Retrieve the ID of the inserted project
            String projectId = projetInserted.getId();
            
            // Return the inserted project with its unique project ID
            return ResponseEntity.ok(projetInserted);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }







    @PostMapping("/{projectId}/membres/register")
    public ResponseEntity<Projet> registerMembers(
            @PathVariable String projectId,
            @RequestBody List<String> emails,
            @RequestParam String role) {
        try {
            // Créez une liste contenant le même rôle pour chaque membre
            List<String> roles = new ArrayList<>();
            for (int i = 0; i < emails.size(); i++) {
                roles.add(role);
            }
            
            // Appelez la méthode registerMembre avec les trois arguments
            Projet projet = projetService.registerMembre(projectId, emails, roles);
            return ResponseEntity.ok(projet);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().build();
        }
    }

@PostMapping("/{projectId}/ScrumMaster/register")
public ResponseEntity<Projet> registerScrumMaster(
        @PathVariable String projectId,
        @RequestBody String email,
        @RequestParam String role) {
    
        
        
        // Appelez la méthode registerMembre avec les trois arguments
        Projet projet = projetService.registerScrumMaster(projectId, email, role);
        return ResponseEntity.ok(projet);

}

 



    @PutMapping("/update/{id}")
    public Projet update(@PathVariable String id, @RequestBody Projet projet) {
        return projetService.updateProjet(id, projet);
    }

    @DeleteMapping("/delete/{id}")
    public Projet delete(@PathVariable String id) {
        return projetService.deleteProjet(id);
    }

    @DeleteMapping("/deleteMembres/{projetId}/{mail}")
    public List< Membre> deleteMembresFromProjet(@PathVariable String projetId ,@PathVariable String mail) {
        List<Membre> deletedMembres = projetService.deleteMembreByProjetId(projetId,mail);
        if (!deletedMembres.isEmpty()) {}
            return  deletedMembres;
        //}
       /* else {
            return ResponseEntity.status(404).body("No members found for the given project ID");
        }*/
    }
    
    @GetMapping("/projets/{id}")
    public ResponseEntity<Projet> getProjetById(@PathVariable String id) {
        Projet projet = projetService.findById(id);
        return ResponseEntity.ok(projet);
    }
    @GetMapping("/membres/{id}")
    public ResponseEntity<List<Membre>> getProjetByMembres(@PathVariable String id) {
        Projet projet = projetService.findById(id);
        if (projet != null) {
            return ResponseEntity.ok(projet.getMembres());
        } else {
            return ResponseEntity.notFound().build();
        }
    }
  


@GetMapping("/membre/{email}")
public ResponseEntity<List<Projet>> getProjetsByMembreEmail(@PathVariable String email) {
    List<Projet> projets = projetService.getProjetsByMembreEmail(email);
    if (projets.isEmpty()) {
        return ResponseEntity.noContent().build();
    }
    return ResponseEntity.ok(projets);
}
@GetMapping("/{projectId}")
public ResponseEntity<Projet> getProjetsById(@PathVariable String projectId) {
    try {
        // Récupérez le projet en utilisant son ID
        Projet projet = projetService.findById(projectId);
        if (projet == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(projet);
    } catch (Exception e) {
        e.printStackTrace();
        return ResponseEntity.internalServerError().build();
    }
}


@GetMapping("/{projectId}/sprints") // Correction ici, utiliser {id} au lieu de {projectId}
public ResponseEntity<List<Sprint>> getSprintsByProjectId(@PathVariable String projectId) {
    try {
        List<Sprint> sprints = sprintService.getSprintsByProjectId(projectId);
        if (sprints.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(sprints);
    } catch (Exception e) {
        e.printStackTrace();
        return ResponseEntity.internalServerError().build();
    }
}
@PostMapping("/{projectId}/sprints")
public ResponseEntity<Sprint> addSprint(
        @PathVariable String projectId,
        @RequestBody Sprint sprint) {
    try {
        // Récupérer le projet correspondant à partir de son ID
        Projet projet = projetService.findById(projectId);
        
        // Vérifier si le projet existe
        if (projet == null) {
            return ResponseEntity.notFound().build();
        }

        // Associer la sprint au projet
        sprint.setProject(projet);

        // Ajouter la sprint en utilisant le service Sprint
        Sprint addedSprint = sprintService.addSprint(sprint);

        return ResponseEntity.ok(addedSprint);
    } catch (Exception e) {
        e.printStackTrace();
        return ResponseEntity.internalServerError().build();
    }
}







}
