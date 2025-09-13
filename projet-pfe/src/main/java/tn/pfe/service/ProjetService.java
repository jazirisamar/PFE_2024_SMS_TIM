package tn.pfe.service;
import org.springframework.transaction.annotation.Transactional;
import tn.pfe.model.Membre;

import tn.pfe.model.Admin;

import tn.pfe.model.Projet;
import tn.pfe.model.User;
import tn.pfe.repository.ProjetRepository;
import tn.pfe.repository.MembreRepository;
import tn.pfe.repository.AdminRepository;
import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.data.mongodb.core.MongoTemplate;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Iterator;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class ProjetService {
    @Autowired
    private ProjetRepository projetRepo; 
    @Autowired
    private MembreRepository membreRepository; 
    @Autowired

    private MongoTemplate mongoTemplate;


    private AdminRepository  adminRepository; 
    private UserService  UserService; 

    public List<Projet> getProjets() {
        return projetRepo.findAll();
    }

    public Projet addProjet(Projet projet) {
       return projetRepo.save(projet);
    }

    public Projet deleteProjet(String id) {
        Projet projet = projetRepo.findById(id).orElse(null);
        if (projet != null) {
            projetRepo.delete(projet);
        }
        return projet;
   }
    @Transactional
    public List<Membre> deleteMembreByProjetId(String projetId, String mail) {
        List<Membre> membres = membreRepository.findByProjet_Id(projetId);
        Optional<Projet> optionalProjet = projetRepo.findById(projetId);

        if (optionalProjet.isPresent()) {
            Projet projet = optionalProjet.get();
            boolean memberFoundAndDeleted = false;

            if (!membres.isEmpty()) {
                Iterator<Membre> iterator = membres.iterator();

                while (iterator.hasNext()) {
                    Membre membre = iterator.next();
                    if (membre.getEmail() != null && membre.getEmail().equalsIgnoreCase(mail)) {
                        iterator.remove(); // Remove member from the list
                        projet.getMembres().remove(membre); // Remove member from the project's member list
                        membreRepository.delete(membre); // Delete member from Membre collection
                        memberFoundAndDeleted = true;
                        break;
                    }
                }

                if (memberFoundAndDeleted) {
                    projetRepo.save(projet); // Save updated project
                } else {
                    throw new IllegalArgumentException("Member with email: " + mail + " not found in the project with ID: " + projetId);
                }
            } else {
                throw new IllegalArgumentException("No members found for the project with ID: " + projetId);
            }
        } else {
            throw new IllegalArgumentException("Project not found with ID: " + projetId);
        }

        return membres;
    }

    public Projet updateProjet(String id, Projet projet) {
        Projet projetVar = projetRepo.findById(id).orElse(null);
        if (projetVar != null) {
            projetVar.setNomProjet(projet.getNomProjet());
            projetVar.setType(projet.getType());
            return projetRepo.save(projetVar); // Retourne le projet mis à jour après l'avoir sauvegardé
        }
        return null; // Retourne null si le projet n'est pas trouvé
    }
    

    public Projet registerMembre(String projectId, List<String> memberEmails, List<String> memberRoles) {
        Projet projet = projetRepo.findById(projectId).orElseThrow(() -> new RuntimeException("Le projet avec l'ID spécifié n'a pas été trouvé."));
        
        if (projet != null) {
            if (memberEmails.size() != memberRoles.size()) {
                throw new IllegalArgumentException("La liste des emails et des rôles doivent avoir la même taille.");
            }
            
            for (int i = 0; i < memberEmails.size(); i++) {
                Membre membre = new Membre();
                membre.setMail(memberEmails.get(i)); // Set the email address of the member
                membre.setRole(memberRoles.get(i)); // Set the role of the member
                membre.setProjet(projet); // Set the reference to the project
                membreRepository.save(membre);
                
                // Check if the list of members is null and initialize it if necessary
                if (projet.getMembres() == null) {
                    projet.setMembres(new ArrayList<>());
                }
                
                // Add the member to the project's list of members
                projet.getMembres().add(membre);
            }
            
            // Save the updated project in the database
            return projetRepo.save(projet);
        } else {
            throw new RuntimeException("Le projet avec l'ID spécifié n'a pas été trouvé.");
        }
    }
    public Projet registerScrumMaster(String projectId, String mail,String role) {
        Projet projet = projetRepo.findById(projectId).orElseThrow(() -> new RuntimeException("Le projet avec l'ID spécifié n'a pas été trouvé."));
        
        if (projet != null) {
         
            
                Membre membre = new Membre();
                membre.setMail(mail); // Set the email address of the member
                membre.setRole(role); // Set the role of the member
                membre.setProjet(projet); // Set the reference to the project
                membreRepository.save(membre);
                
              
                
                // Add the member to the project's list of members
                projet.getMembres().add(membre);
            }
            
            return projetRepo.save(projet);

        }


            // Enregistrez le projet mis à jour dans la base de données
/*
    public Projet registerMembre(String projectId, List<String> emails) {
        // 1. Retrieve the project corresponding to the projectId
        Projet projet = projetRepo.findById(projectId).orElse(null);

        if (projet != null) {
            // 2. Iterate through the list of email addresses and create Membre objects
            for (String email : emails) {
            	
                Membre membre = new Membre();
                membre.setMail(email); // Set the email address of the member
                
               // 3. Set the reference to the project
                membre.setProjet(projet);
                
                // 4. Save the member to assign an ID
                membreRepository.save(membre);
                
                // 5. Check if the list of members is null and initialize it if necessary
                if (projet.getMembres() == null) {
                  projet.setMembres(new ArrayList<>());
                }
                
                // 6. Add the member to the project's list of members
                projet.getMembres().add(membre);
               
            }
           
            // 7. Save the updated project in the database

            return projetRepo.save(projet);
        } else {
            throw new RuntimeException("Le projet avec l'ID spécifié n'a pas été trouvé.");
        }
    }
*/


    
    public List<Projet> getProjetsByMembreEmail(String email) {
        List<Membre> membres = membreRepository.findByEmail(email);
        List<Projet> projets = new ArrayList<>();
        for (Membre membre : membres) {
            if (membre.getProjet() != null) {
                Projet projet = mongoTemplate.findById(membre.getProjet().getId(), Projet.class);
                if (projet != null && !projets.contains(projet)) {
                    String role = membre.getRole();
                    projet.setRole(role);
                    projets.add(projet);
                }
            }
        }
        return projets;
    }

    public List<Membre> getProjectMembers(String projectId) {
        // Récupérez le projet en utilisant son ID
        Projet projet = projetRepo.findById(projectId).orElse(null);
        if (projet != null) {
            // Récupérez la liste des membres du projet
            List<Membre> membres = projet.getMembres();
            return membres != null ? membres : new ArrayList<>();
        } else {
            throw new RuntimeException("Le projet avec l'ID spécifié n'a pas été trouvé.");
        }
    }




    public Projet findById(String id) {
        return projetRepo.findById(id).orElse(null);
    }
    public List<Membre> getMembresWithUserDetails(String id) {
        Projet projet = findById(id);
        if (projet != null) {
            return projet.getMembres().stream()
                .map(membre -> {
                    Optional<User> user = UserService.findById(membre.getId());
                    if (user.isPresent()) {
                        membre.setNom(user.get().getNom());
                        membre.setPrenom(user.get().getPrenom());
                        membre.setMail(user.get().getEmail());
                    }
                    return membre;
                })
                .collect(Collectors.toList());
        } else {
            return Collections.emptyList();
        }
    }




}
