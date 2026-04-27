package com.project.security.config;

import com.project.security.entity.Role;
import com.project.security.entity.User;
import com.project.security.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        createIfMissing("admin", "admin@test.com", "admin123", Role.ADMIN);
        createIfMissing("user",  "user@test.com",  "user123",  Role.USER);
    }

    private void createIfMissing(String username, String email, String rawPassword, Role role) {
        if (userRepository.existsByUsername(username) || userRepository.existsByEmail(email)) {
            log.info("[DataInitializer] User '{}' or email '{}' already exists, skipping.", username, email);
            return;
        }
        User user = User.builder()
                .username(username)
                .email(email)
                .password(passwordEncoder.encode(rawPassword))
                .role(role)
                .enabled(true)
                .build();
        userRepository.save(user);
        log.info("[DataInitializer] Created {} account: {} / {}", role, username, rawPassword);
    }
}
