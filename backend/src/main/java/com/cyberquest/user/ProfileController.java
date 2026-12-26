package com.cyberquest.user;
import java.security.Principal;
import java.util.Map;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/profile")
public class ProfileController {
 private final UserRepository users;
 public ProfileController(UserRepository users){this.users=users;}
 @GetMapping public Map<String,Object> me(Principal p){
  User u=users.findByEmail(p.getName()).orElseThrow();
  return Map.of("id",u.getId(),"name",u.getName(),"email",u.getEmail(),"mobile",u.getMobile()==null?"":u.getMobile());
 }
}
