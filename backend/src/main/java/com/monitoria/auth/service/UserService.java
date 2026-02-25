package com.monitoria.auth.service;

import com.monitoria.auth.dto.UserResponse;
import com.monitoria.auth.entity.Role;
import com.monitoria.auth.entity.User;
import com.monitoria.auth.repository.RoleRepository;
import com.monitoria.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    public Optional<User> findByUsername(String username) {
        return userRepository.findByUsername(username);
    }

    public UserResponse toUserResponse(User user) {
        List<String> roles = user.getRoles().stream()
                .map(role -> role.getName().name())
                .collect(Collectors.toList());
        return new UserResponse(
            user.getUsername(),
            user.getEmail(),
            user.getCpf(),
            user.getDataNascimento(),
            user.getEndereco(),
            roles
        );
    }

    public List<String> getUserRoles(User user) {
        return user.getRoles().stream()
                .map(role -> role.getName().name())
                .collect(Collectors.toList());
    }

    public boolean validatePassword(String rawPassword, String encodedPassword) {
        return passwordEncoder.matches(rawPassword, encodedPassword);
    }

    public boolean existsByUsername(String username) {
        return userRepository.existsByUsername(username);
    }

    public boolean existsByEmail(String email) {
        return userRepository.existsByEmail(email);
    }

    public boolean existsByCpf(String cpf) {
        if (cpf == null) return false;
        // Normaliza o CPF para busca (remove formatação)
        String cpfLimpo = cpf.replaceAll("[^0-9]", "");
        return userRepository.existsByCpf(cpfLimpo);
    }

    @Transactional
    public User createUser(String username, String email, String password, String cpf,
                          java.time.LocalDate dataNascimento, String endereco) {
        User user = new User();
        user.setUsername(username);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));
        user.setCpf(formatCpf(cpf));
        user.setDataNascimento(dataNascimento);
        user.setEndereco(endereco);
        user.setCreatedAt(LocalDateTime.now());
        user.setUpdatedAt(LocalDateTime.now());

        Role userRole = roleRepository.findByName(Role.RoleName.ROLE_USER)
                .orElseThrow(() -> new RuntimeException("Role USER não encontrada"));
        user.addRole(userRole);

        return userRepository.save(user);
    }

    private String formatCpf(String cpf) {
        if (cpf == null) return null;
        String cpfLimpo = cpf.replaceAll("[^0-9]", "");
        return cpfLimpo;
    }

    @Transactional
    public void assignRole(User user, Role.RoleName roleName) {
        Role role = roleRepository.findByName(roleName)
                .orElseThrow(() -> new RuntimeException("Role " + roleName + " não encontrada"));
        user.addRole(role);
        userRepository.save(user);
    }

    @Transactional
    public User updateUser(User user, String cpf, java.time.LocalDate dataNascimento, String endereco) {
        if (cpf != null) {
            String cpfLimpo = formatCpf(cpf);
            String userCpfLimpo = user.getCpf() != null ? formatCpf(user.getCpf()) : null;

            if (!cpfLimpo.equals(userCpfLimpo)) {
                Optional<User> existingUser = userRepository.findByCpf(cpfLimpo);
                if (existingUser.isPresent() && !existingUser.get().getId().equals(user.getId())) {
                    throw new IllegalArgumentException("CPF já está em uso por outro usuário");
                }
                user.setCpf(cpfLimpo);
            }
        }

        if (dataNascimento != null) {
            user.setDataNascimento(dataNascimento);
        }

        if (endereco != null) {
            user.setEndereco(endereco);
        }

        user.setUpdatedAt(LocalDateTime.now());

        return userRepository.save(user);
    }
}

