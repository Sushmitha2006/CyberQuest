package com.cyberquest.user;
import jakarta.persistence.*;
@Entity @Table(name="users")
public class User {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false) private String name;
 @Column(nullable=false, unique=true) private String email;
 private String mobile;
 @Column(nullable=false) private String password;
 protected User() {}
 public User(String name,String email,String mobile,String password){this.name=name;this.email=email;this.mobile=mobile;this.password=password;}
 public Long getId(){return id;} public String getName(){return name;} public String getEmail(){return email;} public String getMobile(){return mobile;} public String getPassword(){return password;}
}
