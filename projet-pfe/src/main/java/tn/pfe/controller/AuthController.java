package tn.pfe.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMethod;
import tn.pfe.model.User;
import tn.pfe.service.AuthenticationService;

@RestController
@RequestMapping("/api/Login")
@CrossOrigin(origins = "http://localhost:3000") // Autoriser les demandes provenant de http://localhost:3000
public class AuthController {

    @Autowired
    private AuthenticationService authenticationService;
    @CrossOrigin(origins = "*", methods = {RequestMethod.OPTIONS})
    @RequestMapping(value = "/auth", method = RequestMethod.OPTIONS)
    public ResponseEntity<Void> handleOptions() {
        return ResponseEntity.ok().build();
    }

    @PostMapping("/auth")
    public ResponseEntity<String> login(@RequestBody User user) {
        System.out.println("Received login request: " + user.getEmail() + ", " + user.getMotDePasse());
        String authenticationResult = authenticationService.authenticate(user.getEmail(), user.getMotDePasse());
        
        switch (authenticationResult) {
            case "Login successful":
                return ResponseEntity.ok(authenticationResult);
            case "Email incorrect":
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Cet utilisateur n'existe pas. Veuillez vous inscrire.");
            case "Mot de passe incorrect":
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Mot de passe incorrect");
            default:
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Email et mot de passe incorrects");
        }
    }


}
