package tn.pfe;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.stereotype.Component;
import org.springframework.web.bind.annotation.CrossOrigin;

import tn.pfe.model.Membre;
@CrossOrigin(origins = "http://localhost:3000")
@Component
public class UpdateMembreEmailRunner implements CommandLineRunner {

    @Autowired
    private MongoTemplate mongoTemplate;

    @Override
    public void run(String... args) throws Exception {
        List<Membre> membres = mongoTemplate.findAll(Membre.class);
        for (Membre membre : membres) {
            String email = membre.getEmail();
            if (email != null && email.startsWith("{\"email\":\"")) {
                // Extraire l'e-mail de la chaîne JSON
                int startIndex = "{\"email\":\"".length();
                int endIndex = email.indexOf("\"}", startIndex);
                String correctedEmail = email.substring(startIndex, endIndex);

                // Mettre à jour l'e-mail du membre
                membre.setMail(correctedEmail); // Utilisation de setEmail pour correspondre à la propriété dans la classe Membre
                mongoTemplate.save(membre);
            }
        }
    }
}
