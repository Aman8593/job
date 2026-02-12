package com.user.microservice.controller;

import com.user.microservice.dto.LoginRequest;
import com.user.microservice.dto.LoginResponse;
import com.user.microservice.entity.User;
import com.user.microservice.entity.USER_ROLE;
import com.user.microservice.kafka.KafkaProducerService;
import com.user.microservice.repository.UserRepository;
import com.user.microservice.security.CustomUserDetailsService;
import com.user.microservice.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final CustomUserDetailsService userDetailsService;
    private final JwtUtil jwtUtil;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final KafkaProducerService kafkaProducerService;

    @PostMapping("/register")
    public ResponseEntity<String> registerUser(@RequestBody User user) {
        if (userRepository.findByEmailId(user.getEmailId()).isPresent()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Email is already in use");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        
        // Default role if not provided
        if (user.getRole() == null) {
            user.setRole(USER_ROLE.ROLE_EMPLOYEE);
        }

        User savedUser = userRepository.save(user);

        // Publish event to Kafka
        kafkaProducerService.sendMessage("user.created", String.valueOf(savedUser.getId()));

        return ResponseEntity.status(HttpStatus.CREATED).body("User registered successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody LoginRequest loginRequest) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword())
        );

        final UserDetails userDetails = userDetailsService.loadUserByUsername(loginRequest.getEmail());
        final String jwt = jwtUtil.generateToken(userDetails);

        return ResponseEntity.ok(new LoginResponse(jwt));
    }
}
