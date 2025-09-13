package tn.pfe.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import tn.pfe.model.Membre;
import tn.pfe.model.Projet;
import tn.pfe.repository.MembreRepository;

@Service
public class MembreService {

    @Autowired
    private MembreRepository membreRepository;

    public Membre findById(String id) {
        return membreRepository.findById(id).get();
    }
  
    public Optional<Membre> findByMail(String mail) {
        return Optional.ofNullable(membreRepository.findByMail(mail));
    }
   

        public List<Membre> getAllMembres() {
            return membreRepository.findAll();
        }

        public Membre addMembre(Membre membre) {
            // Check if email already exists
            Optional<Membre> existingMembre = Optional.ofNullable(membreRepository.findByMail(membre.getEmail()));
            if (existingMembre.isPresent()) {
                // Email already exists, handle this scenario (e.g., throw exception or return null)
                throw new RuntimeException("Email already exists");
            }

            // Email doesn't exist, save the new member
            return membreRepository.save(membre);
        }

        public Membre updateMembre(String id, Membre updatedMembre) {
            Optional<Membre> optionalMembre = membreRepository.findById(id);
            if (optionalMembre.isPresent()) {
                Membre existingMembre = optionalMembre.get();
                // Update fields of existingMembre with data from updatedMembre
                existingMembre.setNom(updatedMembre.getNom());
                existingMembre.setMail(updatedMembre.getEmail());
                // Set other fields as needed
                return membreRepository.save(existingMembre);
            }
            return null; // Return null if member with given id does not exist
        }

        public Membre deleteMembre(String id) {
            Optional<Membre> optionalMembre = membreRepository.findById(id);
            if (optionalMembre.isPresent()) {
                Membre memberToDelete = optionalMembre.get();
                membreRepository.delete(memberToDelete);
                return memberToDelete;
            }
            return null; // Return null if member with given id does not exist
        }
       
        public Membre addProject(String id, Projet projet) {
            Membre existingMembre = membreRepository.findById(id).orElse(null);
            if (existingMembre != null) {
                existingMembre.setProjet(projet);
                membreRepository.save(existingMembre); // Save the updated Membre
                return existingMembre;
            }
            return null; // Return null if member with given id does not exist
        }
        
        // You can add more methods as needed for your application logic
       
        public Projet getProjectsByMemberId(String memberId) {
            Optional<Membre> optionalMembre = membreRepository.findById(memberId);
            if (optionalMembre.isPresent()) {
                Membre membre = optionalMembre.get();
                
                return membre.getProjet(); // Assuming projets is a list of Projet objects in Membre
            }
            return null; // Return null if member with given id does not exist
        }// You can add more methods as needed for your application logic
    }


    // You can add more methods as needed for your application logic

