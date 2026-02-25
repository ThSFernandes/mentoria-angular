package com.monitoria.auth.config;

import com.monitoria.auth.entity.Role;
import com.monitoria.auth.entity.User;
import com.monitoria.auth.repository.RoleRepository;
import com.monitoria.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (!roleRepository.findByName(Role.RoleName.ROLE_USER).isPresent()) {
            Role userRole = new Role();
            userRole.setName(Role.RoleName.ROLE_USER);
            roleRepository.save(userRole);
            System.out.println("Role 'ROLE_USER' criada com sucesso!");
        }

        if (!roleRepository.findByName(Role.RoleName.ROLE_ADMIN).isPresent()) {
            Role adminRole = new Role();
            adminRole.setName(Role.RoleName.ROLE_ADMIN);
            roleRepository.save(adminRole);
            System.out.println("Role 'ROLE_ADMIN' criada com sucesso!");
        }

        if (!userRepository.existsByUsername("admin")) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("admin@formula1.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setCpf("11144477735");
            admin.setDataNascimento(LocalDate.of(1990, 1, 1));
            admin.setEndereco("Endereço do Administrador, 123");
            admin.setCreatedAt(LocalDateTime.now());
            admin.setUpdatedAt(LocalDateTime.now());

            Role adminRole = roleRepository.findByName(Role.RoleName.ROLE_ADMIN)
                    .orElseThrow(() -> new RuntimeException("Role ADMIN não encontrada"));
            Role userRole = roleRepository.findByName(Role.RoleName.ROLE_USER)
                    .orElseThrow(() -> new RuntimeException("Role USER não encontrada"));

            admin.addRole(adminRole);
            admin.addRole(userRole);

            userRepository.save(admin);
            System.out.println("Usuário 'admin' criado com sucesso!");
        }

        if (!userRepository.existsByUsername("user")) {
            User user = new User();
            user.setUsername("user");
            user.setEmail("user@formula1.com");
            user.setPassword(passwordEncoder.encode("user123"));
            user.setCpf("12345678909");
            user.setDataNascimento(LocalDate.of(1995, 5, 15));
            user.setEndereco("Endereço do Usuário, 456");
            user.setCreatedAt(LocalDateTime.now());
            user.setUpdatedAt(LocalDateTime.now());

            Role userRole = roleRepository.findByName(Role.RoleName.ROLE_USER)
                    .orElseThrow(() -> new RuntimeException("Role USER não encontrada"));

            user.addRole(userRole);

            userRepository.save(user);
            System.out.println("Usuário 'user' criado com sucesso!");
        }
    }
}

