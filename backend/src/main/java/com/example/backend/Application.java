package com.example.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@SpringBootApplication
@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class Application {

    public static void main(String[] args) {
        SpringApplication.run(Application.class, args);
    }

    @GetMapping("/health")
    public Map<String, Object> health() {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "UP");
        response.put("timestamp", new Date());
        response.put("service", "backend");
        return response;
    }

    @GetMapping("/users")
    public List<Map<String, String>> getUsers() {
        return Arrays.asList(
            Map.of("id", "1", "name", "Ali", "email", "ali@example.com"),
            Map.of("id", "2", "name", "Aysel", "email", "aysel@example.com"),
            Map.of("id", "3", "name", "Murad", "email", "murad@example.com")
        );
    }

    @PostMapping("/users")
    public Map<String, String> createUser(@RequestBody Map<String, String> user) {
        user.put("id", UUID.randomUUID().toString());
        user.put("created", new Date().toString());
        return user;
    }
}

    @GetMapping("/version")
    public Map<String, String> version() {
        return Map.of("version", "1.0.0", "service", "backend");
    }
