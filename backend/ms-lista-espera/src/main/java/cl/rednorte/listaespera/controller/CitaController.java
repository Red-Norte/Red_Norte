package cl.rednorte.listaespera.controller;

import cl.rednorte.listaespera.entity.Cita;
import cl.rednorte.listaespera.repository.CitaRepository;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/citas")
public class CitaController {

    private final CitaRepository citaRepository;

    public CitaController(CitaRepository citaRepository) {
        this.citaRepository = citaRepository;
    }

    // 1. INSERCIÓN BLINDADA (Agendar Hora)
    @PostMapping
    public ResponseEntity<?> agendarCita(@RequestHeader("X-User-Id") Long sessionId, @RequestBody Cita citaRequerida) {
        if (sessionId == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "No se detectó un usuario activo autenticado."));
        }

        // OVERRIDE: Obligamos a que el registro pertenezca EXCLUSIVAMENTE a la persona que envió el Token.
        citaRequerida.setUsuarioId(sessionId);
        
        // Setup base (En prod. se rescata del Frontend)
        if (citaRequerida.getFechaHora() == null) {
            citaRequerida.setFechaHora(LocalDateTime.now().plusDays(7)); 
        }

        Cita citaGuardada = citaRepository.save(citaRequerida);
        return ResponseEntity.status(HttpStatus.CREATED).body(citaGuardada);
    }

    // 2. EXTRACCIÓN RLS ESTRICTA (Listar mis horas)
    @GetMapping
    public ResponseEntity<?> obtenerMisCitas(@RequestHeader("X-User-Id") Long sessionId) {
        if (sessionId == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "Sesión inválida."));
        }

        // El query JPA siempre exigirá WHERE usuario_id = [ID_SESION] descartando visualizaciones cruzadas.
        List<Cita> misCitas = citaRepository.findByUsuarioId(sessionId);
        
        return ResponseEntity.ok(misCitas);
    }
}
