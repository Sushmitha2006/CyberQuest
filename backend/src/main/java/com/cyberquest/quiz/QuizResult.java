package com.cyberquest.quiz;
import jakarta.persistence.*;
import java.time.LocalDateTime;
@Entity @Table(name="quiz_results")
public class QuizResult {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 private String email; private int score; private int total;
 private LocalDateTime completedAt=LocalDateTime.now();
 protected QuizResult(){}
 public QuizResult(String email,int score,int total){this.email=email;this.score=score;this.total=total;}
 public Long getId(){return id;} public String getEmail(){return email;} public int getScore(){return score;} public int getTotal(){return total;} public LocalDateTime getCompletedAt(){return completedAt;}
}
