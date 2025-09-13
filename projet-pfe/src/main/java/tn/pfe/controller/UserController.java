// UserController.java
package tn.pfe.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import tn.pfe.model.Admin;
import tn.pfe.model.User;
import tn.pfe.service.UserService;

import java.util.List;
import java.util.Optional;
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/users")
public class UserController {
    @Autowired
    private UserService userService;

    @GetMapping("/all")
    public List<User> getUsers() {
       return userService.getUsers();
    }

    @PostMapping("/insert")
    public User insert(@RequestBody User user) { 
        return userService.addUser(user);
    }
    @PostMapping("/findId")
    public ResponseEntity<String> findUser(@RequestBody User admin) {
        User foundAdmin = userService.findByMail(admin.getEmail());
        if (foundAdmin!=null) {
            return ResponseEntity.ok(foundAdmin.getId());
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Admin not found");
        }
    }
    @PutMapping("/update/{id}")
    public User update(@PathVariable String id, @RequestBody User user) { 
        return userService.updateUser(id, user);
    }
    @GetMapping("/find/{id}")
    public ResponseEntity<?> findById(@PathVariable String id) {
       Optional<User> foundAdmin = userService.findById(id);
        if (foundAdmin!=null) {
            Optional<User> admin = foundAdmin;
            return ResponseEntity.ok(admin);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Admin not found");
        }
    }

    @DeleteMapping("/delete/{id}")
    public User delete(@PathVariable String id) { 
        return userService.deleteUser(id);
    }
    @GetMapping("/checkEmail/{email}")
    public ResponseEntity<Boolean> checkEmailExists(@PathVariable String email) {
        boolean emailExists = userService.checkEmailExists(email);
        return ResponseEntity.ok(emailExists);
    }

   
}