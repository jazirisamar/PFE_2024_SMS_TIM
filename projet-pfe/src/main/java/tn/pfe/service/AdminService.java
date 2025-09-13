package tn.pfe.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import tn.pfe.model.Admin;
import tn.pfe.model.Projet;
import tn.pfe.repository.AdminRepository;

import java.util.List;
import java.util.Optional;

@Service
public class AdminService {
    @Autowired
    private AdminRepository adminRepository;

    public Optional<Admin> findByEmail(String email) {
        return adminRepository.findByEmail(email);
    }

    public Admin findById(String id) {
        return adminRepository.findById(id).orElse(null);
    }

    public List<Admin> getAllAdmins() {
        return adminRepository.findAll();
    }
    public int getProjectNum(String adminId) {
        Optional<Admin> adminOptional = adminRepository.findById(adminId);
        if (adminOptional.isPresent()) {
            Admin admin = adminOptional.get();
            return admin.getProjets().size();
        } else {
            throw new RuntimeException("Admin not found with id: " + adminId);
        }
    }

    public Admin updateAdmin(String id, Admin admin) {
        if (adminRepository.existsById(id)) {
            Optional<Admin> adminOptional = adminRepository.findById(id);
            if (adminOptional.isPresent()) {
                Admin adminToUpdate = adminOptional.get();
                
                if (admin.getNom() != null) {
                    adminToUpdate.setNom(admin.getNom());
                }
                if (admin.getPrenom() != null) {
                    adminToUpdate.setPrenom(admin.getPrenom());
                }
                if (admin.getMotDePasse() != null) {
                    adminToUpdate.setMotDePasse(admin.getMotDePasse());
                }

                return adminRepository.save(adminToUpdate);
            } else {
                throw new IllegalArgumentException("Admin not found with ID: " + id);
            }
        } else {
            throw new IllegalArgumentException("Admin not found with ID: " + id);
        }
    }



    public Admin addAdmin(Admin admin) {
        return adminRepository.save(admin);
    }

    public Admin addProject(String adminId, Projet projet) {
        Optional<Admin> optionalAdmin = adminRepository.findById(adminId);
        if (optionalAdmin.isPresent()) {
            Admin admin = optionalAdmin.get();
            admin.addProjet(projet);
            return adminRepository.save(admin);
        } else {
            throw new IllegalArgumentException("Admin not found with ID: " + adminId);
        }
    }
    public List<Projet> getProjectsByAdminId(String adminId) {
        Admin admin = findById(adminId);
        if (admin != null) {
            return admin.getProjets();
        } else {
            throw new IllegalArgumentException("Admin not found with ID: " + adminId);
        }
    }

    public Admin deleteAdmin(String id) {
        Admin admin = findById(id);
        if (admin != null) {
            adminRepository.delete(admin);
        }
        return admin;
    }
}
