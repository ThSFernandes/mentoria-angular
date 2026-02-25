package com.monitoria.auth.service;

import com.monitoria.auth.dto.LoginRequest;
import com.monitoria.auth.dto.LoginResponse;
import com.monitoria.auth.dto.RegisterRequest;
import com.monitoria.auth.dto.UpdateProfileRequest;
import com.monitoria.auth.dto.UserResponse;
import com.monitoria.auth.entity.User;
import com.monitoria.auth.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserService userService;
    private final JwtUtil jwtUtil;

    public LoginResponse login(LoginRequest loginRequest) {
        Optional<User> userOpt = userService.findByUsername(loginRequest.getUsername());

        if (userOpt.isEmpty()) {
            throw new BadCredentialsException("Usuário ou senha incorretos");
        }

        User user = userOpt.get();

        if (!userService.validatePassword(loginRequest.getPassword(), user.getPassword())) {
            throw new BadCredentialsException("Usuário ou senha incorretos");
        }

        List<String> roles = userService.getUserRoles(user);
        String token = jwtUtil.generateToken(user.getUsername(), roles);
        UserResponse userResponse = userService.toUserResponse(user);

        return new LoginResponse(token, userResponse);
    }

    @Transactional
    public LoginResponse register(RegisterRequest registerRequest) {
        if (userService.existsByUsername(registerRequest.getUsername())) {
            throw new IllegalArgumentException("Username já está em uso");
        }

        if (userService.existsByEmail(registerRequest.getEmail())) {
            throw new IllegalArgumentException("Email já está em uso");
        }

        if (userService.existsByCpf(registerRequest.getCpf())) {
            throw new IllegalArgumentException("CPF já está em uso");
        }

        User user = userService.createUser(
            registerRequest.getUsername(),
            registerRequest.getEmail(),
            registerRequest.getPassword(),
            registerRequest.getCpf(),
            registerRequest.getDataNascimento(),
            registerRequest.getEndereco()
        );

        List<String> roles = userService.getUserRoles(user);
        String token = jwtUtil.generateToken(user.getUsername(), roles);
        UserResponse userResponse = userService.toUserResponse(user);

        return new LoginResponse(token, userResponse);
    }

    public UserResponse validateToken(String token) {
        try {
            String username = jwtUtil.extractUsername(token);
            Optional<User> userOpt = userService.findByUsername(username);

            if (userOpt.isEmpty() || !jwtUtil.validateToken(token, username)) {
                return null;
            }

            return userService.toUserResponse(userOpt.get());
        } catch (Exception e) {
            return null;
        }
    }

    @Transactional
    public UserResponse updateProfile(String token, UpdateProfileRequest updateRequest) {
        String username = jwtUtil.extractUsername(token);
        if (!jwtUtil.validateToken(token, username)) {
            throw new BadCredentialsException("Token inválido");
        }

        Optional<User> userOpt = userService.findByUsername(username);
        if (userOpt.isEmpty()) {
            throw new IllegalArgumentException("Usuário não encontrado");
        }

        User user = userOpt.get();

        user = userService.updateUser(
            user,
            updateRequest.getCpf(),
            updateRequest.getDataNascimento(),
            updateRequest.getEndereco()
        );

        return userService.toUserResponse(user);
    }
}

