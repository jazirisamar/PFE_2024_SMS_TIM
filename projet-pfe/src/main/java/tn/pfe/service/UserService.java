package tn.pfe.service;


import tn.pfe.model.User;



import tn.pfe.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepo; 

    public List<User> getUsers() {
        return userRepo.findAll();
    }

    public User addUser(User user) {
        return userRepo.save(user);
    }

    public User deleteUser(String id) {
        User user = userRepo.findById(id).orElse(null);
        if (user != null) {
            userRepo.delete(user);
        }
       return user;
    }
    public User findByMail(String email) {
        return userRepo.findByEmail(email);
    }


    public User updateUser(String id, User user) {
    	
        User userVar = userRepo.findById(id).orElse(null);
        if (userVar != null) {
            userVar.setNom(user.getNom());

            userVar.setMail(user.getEmail());
   userVar.setMail(user.getEmail());
           // userVar.setRole(user.getRole());

            userVar.setMotDePasse(user.getMotDePasse());
            userRepo.save(userVar);
        }
        return userVar;
    }
    public User getUserByEmail(String email) {
        return userRepo.findByEmail(email);
    }

    public boolean checkEmailExists(String email) {
       
        User user = userRepo.findByEmail(email);
        return user != null; 
    }
    

	public Optional<User> findById(String id) {
		// TODO Auto-generated method stub
	return	userRepo.findById(id);
	}


}
