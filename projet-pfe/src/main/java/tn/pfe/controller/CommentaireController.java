
package tn.pfe.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import tn.pfe.model.Commentaire;
import tn.pfe.service.CommentaireService;
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/commentaires")
public class CommentaireController {

    @Autowired
    private CommentaireService commentaireService;

    @PostMapping
    public ResponseEntity<Commentaire> addCommentaire(@RequestBody Commentaire commentaire) {
        Commentaire newCommentaire = commentaireService.addCommentaire(commentaire);
        return ResponseEntity.status(HttpStatus.CREATED).body(newCommentaire);
    }
    @GetMapping("/{id}")
    public ResponseEntity<Commentaire> getCommentaireById(@PathVariable String id) {
        Commentaire commentaire = commentaireService.findCommentaireById(id);
        if (commentaire != null) {
            return ResponseEntity.ok(commentaire);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    @PutMapping("/{id}")
    public ResponseEntity<Commentaire> updateCommentaire(@PathVariable String id, @RequestBody Commentaire newCommentaire) {
        Commentaire updatedCommentaire = commentaireService.updateCommentaire(id, newCommentaire);
        if (updatedCommentaire != null) {
            return ResponseEntity.ok(updatedCommentaire);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCommentaire(@PathVariable String id) {
        commentaireService.deleteCommentaire(id);
        return ResponseEntity.noContent().build();
    }

}
