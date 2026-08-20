package com.nasa.asteroid.controller;

import com.nasa.asteroid.dto.AuthRequest;
import com.nasa.asteroid.dto.AuthResponse;
import com.nasa.asteroid.dto.VerificationRequest;
import com.nasa.asteroid.model.AppUser;
import com.nasa.asteroid.repository.AppUserRepository;
import com.nasa.asteroid.security.JwtService;
import com.nasa.asteroid.service.EmailService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Random;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    private final AppUserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final EmailService emailService;

    public AuthController(AppUserRepository userRepository, PasswordEncoder passwordEncoder,
                          JwtService jwtService, AuthenticationManager authenticationManager,
                          EmailService emailService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.authenticationManager = authenticationManager;
        this.emailService = emailService;
    }

    @PostMapping("/signup")
    public ResponseEntity<AuthResponse> signup(@RequestBody AuthRequest request) {
        if (userRepository.findByUsername(request.username()).isPresent()) {
            return ResponseEntity.badRequest().build();
        }

        AppUser user = new AppUser();
        user.setUsername(request.username());
        user.setPassword(passwordEncoder.encode(request.password()));
        user.setRole("USER");

        if (request.username().toLowerCase().endsWith("@gmail.com")) {
            String code = String.format("%06d", new Random().nextInt(999999));
            user.setVerified(false);
            user.setVerificationCode(code);
            userRepository.save(user);
            emailService.sendVerificationEmail(user.getUsername(), code);
            
            return ResponseEntity.ok(new AuthResponse("", user.getUsername(), true));
        }

        user.setVerified(true);
        userRepository.save(user);

        String jwtToken = jwtService.generateToken(user);
        return ResponseEntity.ok(new AuthResponse(jwtToken, user.getUsername(), false));
    }

    @PostMapping("/verify")
    public ResponseEntity<AuthResponse> verify(@RequestBody VerificationRequest request) {
        AppUser user = userRepository.findByUsername(request.username()).orElse(null);
        if (user == null || user.getVerificationCode() == null) {
            return ResponseEntity.badRequest().build();
        }

        if (request.code().equals(user.getVerificationCode())) {
            user.setVerified(true);
            user.setVerificationCode(null);
            userRepository.save(user);
            
            String jwtToken = jwtService.generateToken(user);
            return ResponseEntity.ok(new AuthResponse(jwtToken, user.getUsername(), false));
        }
        
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody AuthRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.username(), request.password())
        );

        AppUser user = userRepository.findByUsername(request.username())
                .orElseThrow();
                
        if (request.username().toLowerCase().endsWith("@gmail.com")) {
            String code = String.format("%06d", new Random().nextInt(999999));
            user.setVerificationCode(code);
            userRepository.save(user);
            emailService.sendVerificationEmail(user.getUsername(), code);
            
            return ResponseEntity.ok(new AuthResponse("", user.getUsername(), true));
        }
        
        String jwtToken = jwtService.generateToken(user);

        return ResponseEntity.ok(new AuthResponse(jwtToken, user.getUsername(), false));
    }
}
