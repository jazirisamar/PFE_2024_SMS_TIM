package tn.pfe.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import tn.pfe.model.User;
import tn.pfe.repository.UserRepository;

@Service
public class AuthenticationService {

    @Autowired
    private UserRepository userRepository;

    public String authenticate(String email, String password) {
        User user = userRepository.findByEmail(email);
        if (user == null) {
            return "Email incorrect";
        } else {
            if (user.getMotDePasse().equals(password)) {
                return "Login successful";
            } else {
                return "Mot de passe incorrect";
            }
        }
    }

}
