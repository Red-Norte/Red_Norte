package cl.rednorte.listaespera.controller;

import cl.rednorte.listaespera.entity.Usuario;
import cl.rednorte.listaespera.repository.UsuarioRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    private final UsuarioRepository usuarioRepository;

    public UsuarioController(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    // OBTENER EL PERFIL (GET)
    @GetMapping("/perfil")
    public ResponseEntity<?> obtenerPerfil(@RequestHeader("X-User-Id") Long sessionId) {
        if (sessionId == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Falta ID de sesión"));
        }

        Optional<Usuario> userOpt = usuarioRepository.findById(sessionId);
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Usuario no encontrado"));
        }

        Usuario u = userOpt.get();
        // Construimos la respuesta limpia evitando enviar el hash de la contraseña
        return ResponseEntity.ok(Map.of(
                "rut", u.getRut(),
                "nombre", u.getNombre(),
                "apellido", u.getApellido() == null ? "" : u.getApellido(),
                "email", u.getEmail() == null ? "" : u.getEmail(),
                "telefono", u.getTelefono() == null ? "" : u.getTelefono(),
                "fechaNacimiento", u.getFechaNacimiento() == null ? "" : u.getFechaNacimiento(),
                "prevision", u.getPrevision() == null ? "" : u.getPrevision()
        ));
    }

    // ACTUALIZAR EL PERFIL (PUT)
    @PutMapping("/perfil")
    public ResponseEntity<?> actualizarPerfil(@RequestHeader("X-User-Id") Long sessionId, @RequestBody Map<String, String> datos) {
        if (sessionId == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Falta ID de sesión"));
        }

        Optional<Usuario> userOpt = usuarioRepository.findById(sessionId);
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", "Usuario no encontrado"));
        }

        Usuario u = userOpt.get();
        
        // Actualizamos los campos mutables 
        // (RUT nunca se actualiza por seguridad de integradad civil)
        if (datos.containsKey("nombre")) u.setNombre(datos.get("nombre"));
        if (datos.containsKey("apellido")) u.setApellido(datos.get("apellido"));
        if (datos.containsKey("email")) u.setEmail(datos.get("email"));
        if (datos.containsKey("telefono")) u.setTelefono(datos.get("telefono"));
        if (datos.containsKey("fechaNacimiento")) u.setFechaNacimiento(datos.get("fechaNacimiento"));
        if (datos.containsKey("prevision")) u.setPrevision(datos.get("prevision"));

        usuarioRepository.save(u);

        return ResponseEntity.ok(Map.of("mensaje", "Perfil actualizado con éxito"));
    }
}
