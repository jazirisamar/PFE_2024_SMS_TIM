package tn.pfe.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.pfe.model.Membre;
import tn.pfe.repository.MembreRepository;

import java.util.Optional;

@RestController
@RequestMapping("/api/membres")
public class MemberController {

    @Autowired
    private MembreRepository membreRepository;

    @GetMapping("/{memberId}")
    public ResponseEntity<Membre> getMembreById(@PathVariable String memberId) {
        try {
            Optional<Membre> optionalMembre = membreRepository.findById(memberId);
            if (optionalMembre.isPresent()) {
                return ResponseEntity.ok(optionalMembre.get());
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().build();
        }
    }
}




  
