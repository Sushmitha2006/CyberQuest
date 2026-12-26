package com.cyberquest.quiz;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.security.Principal;
import java.util.List;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/quiz")
public class QuizController {
 private final QuizResultRepository repo;
 public QuizController(QuizResultRepository repo){this.repo=repo;}
 public record SaveRequest(@Min(0) int score,@Min(1) int total){}
 @PostMapping("/results") public QuizResult save(@Valid @RequestBody SaveRequest r,Principal p){
  if(r.score()>r.total()) throw new IllegalArgumentException("Score cannot exceed total");
  return repo.save(new QuizResult(p.getName(),r.score(),r.total()));
 }
 @GetMapping("/results") public List<QuizResult> results(Principal p){return repo.findTop10ByEmailOrderByCompletedAtDesc(p.getName());}
}
