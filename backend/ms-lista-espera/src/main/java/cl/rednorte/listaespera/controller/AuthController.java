package cl.rednorte.listaespera.controller;

import cl.rednorte.listaespera.entity.Usuario;
import cl.rednorte.listaespera.repository.UsuarioRepository;
import cl.rednorte.listaespera.dto.LoginRequest;
import cl.rednorte.listaespera.dto.LoginResponse;
import cl.rednorte.listaespera.dto.RegisterRequest;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UsuarioRepository usuarioRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public AuthController(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    // =====================================================================
    // LOGIN — Valida RUT y contraseña contra Oracle, emite sesión
    // =====================================================================
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        Optional<Usuario> userOpt = usuarioRepository.findByRut(request.getRut());

        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "RUT o contraseña inválidos"));
        }

        Usuario usuario = userOpt.get();

        if (!passwordEncoder.matches(request.getPassword(), usuario.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "RUT o contraseña inválidos"));
        }

        LoginResponse response = new LoginResponse();
        response.setToken("JWT_VALIDATED_SESSION_" + usuario.getId());
        response.setUsuarioId(usuario.getId());
        response.setNombre(usuario.getNombre());
        response.setRol(usuario.getRol());

        return ResponseEntity.ok(response);
    }

    // =====================================================================
    // REGISTER — Crea nuevo paciente con RUT único y contraseña encriptada
    // =====================================================================
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {

        // Validar que el RUT no esté en uso
        if (usuarioRepository.existsByRut(request.getRut())) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Ya existe una cuenta con ese RUT"));
        }

        // Crear nuevo usuario con rol PACIENTE fijo
        Usuario nuevo = new Usuario();
        nuevo.setRut(request.getRut());
        nuevo.setNombre(request.getNombre());
        nuevo.setPassword(passwordEncoder.encode(request.getPassword()));
        nuevo.setRol("PACIENTE");

        Long maxId = usuarioRepository.findMaxId();
        nuevo.setId(maxId == null ? 1L : maxId + 1L);

        Usuario guardado = usuarioRepository.save(nuevo);

        // Devolvemos sesión inmediata tras el registro
        LoginResponse response = new LoginResponse();
        response.setToken("JWT_VALIDATED_SESSION_" + guardado.getId());
        response.setUsuarioId(guardado.getId());
        response.setNombre(guardado.getNombre());
        response.setRol(guardado.getRol());

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}
