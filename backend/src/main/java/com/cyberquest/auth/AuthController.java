package com.cyberquest.auth;
import com.cyberquest.user.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController @RequestMapping("/api/auth")
public class AuthController {
 private final UserRepository users; private final PasswordEncoder encoder; private final JwtService jwt;
 public AuthController(UserRepository users,PasswordEncoder encoder,JwtService jwt){this.users=users;this.encoder=encoder;this.jwt=jwt;}
 public record RegisterRequest(@NotBlank String name,@Email @NotBlank String email,String mobile,@Size(min=8) String password){}
 public record LoginRequest(@Email @NotBlank String email,@NotBlank String password){}
 public record UserView(Long id,String name,String email,String mobile){}
 public record AuthResponse(String token,UserView user){}
 @PostMapping("/register") public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest r){
  if(users.existsByEmail(r.email().toLowerCase())) return ResponseEntity.status(HttpStatus.CONFLICT).body(java.util.Map.of("message","Email already registered"));
  User u=users.save(new User(r.name(),r.email().toLowerCase(),r.mobile(),encoder.encode(r.password())));
  return ResponseEntity.status(HttpStatus.CREATED).body(new UserView(u.getId(),u.getName(),u.getEmail(),u.getMobile()));
 }
 @PostMapping("/login") public ResponseEntity<?> login(@Valid @RequestBody LoginRequest r){
  User u=users.findByEmail(r.email().toLowerCase()).orElse(null);
  if(u==null || !encoder.matches(r.password(),u.getPassword())) return ResponseEntity.status(401).body(java.util.Map.of("message","Invalid email or password"));
  return ResponseEntity.ok(new AuthResponse(jwt.generate(u.getEmail()),new UserView(u.getId(),u.getName(),u.getEmail(),u.getMobile())));
 }
}
