package tn.pfe.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import tn.pfe.model.Admin;
import tn.pfe.model.Projet;
import tn.pfe.service.AdminService;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private AdminService adminService;

    @GetMapping("/find/{id}")
    public ResponseEntity<?> findAdminById(@PathVariable String id) {
        Optional<Admin> foundAdmin = Optional.ofNullable(adminService.findById(id));
        if (foundAdmin.isPresent()) {
            Admin admin = foundAdmin.get();
            return ResponseEntity.ok(admin);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Admin not found");
        }
    }

    @GetMapping("/all")
    public List<Admin> getAllAdmins() {
        return adminService.getAllAdmins();
    }

    @PostMapping("/auth")
    public ResponseEntity<Boolean> authenticateAdmin(@RequestBody Admin admin) {
        Optional<Admin> foundAdmin = adminService.findByEmail(admin.getEmail());
        if (foundAdmin.isPresent() && foundAdmin.get().getMotDePasse().equals(admin.getMotDePasse())) {
            return ResponseEntity.ok(true);
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(false);
        }
    }

    @GetMapping("/projects/{adminId}")
    public ResponseEntity<List<Projet>> getProjectsByAdminId(@PathVariable String adminId) {
        List<Projet> projects = adminService.getProjectsByAdminId(adminId);
        if (projects.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(projects);
    }

    @PostMapping("/findId")
    public ResponseEntity<String> findAdmin(@RequestBody Admin admin) {
        Optional<Admin> foundAdmin = adminService.findByEmail(admin.getEmail());
        if (foundAdmin.isPresent()) {
            return ResponseEntity.ok(foundAdmin.get().getId());
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Admin not found");
        }
    }

    @PostMapping("/addProject/{adminId}")
    public ResponseEntity<?> addProjectToAdmin(@PathVariable String adminId, @RequestBody Projet projet) {
        try {
            Admin updatedAdmin = adminService.addProject(adminId, projet);
            return ResponseEntity.ok(updatedAdmin);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(404).body(e.getMessage());
        }
    }
    


    @PostMapping("/insert")
    public Admin insertAdmin(@RequestBody Admin admin) {
        return adminService.addAdmin(admin);
    }

    @PutMapping("/update/{id}")
    public Admin updateAdmin(@PathVariable String id, @RequestBody Admin admin) {
        return adminService.updateAdmin(id, admin);
    }
    @GetMapping("/api/admin/{id}/projects/count")
    public int getProjectCount(@PathVariable String id) {
        return adminService.getProjectNum(id);
    }
    @DeleteMapping("/delete/{id}")
    public Admin deleteAdmin(@PathVariable String id) {
        return adminService.deleteAdmin(id);
    }
}
