package cl.rednorte.listaespera.controller;

import cl.rednorte.listaespera.dto.RegistrarPacienteDTO;
import cl.rednorte.listaespera.entity.PacienteEspera;
import cl.rednorte.listaespera.entity.PrioridadNivel;
import cl.rednorte.listaespera.service.ListaEsperaService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * Controlador REST — Lista de Espera
 * Versión: /api/v1/lista-espera
 */
@RestController
@RequestMapping("/api/v1/lista-espera")
@RequiredArgsConstructor
public class ListaEsperaController {

    private final ListaEsperaService service;

    /** POST /api/v1/lista-espera/registrar */
    @PostMapping("/registrar")
    public ResponseEntity<Map<String, Object>> registrar(@Valid @RequestBody RegistrarPacienteDTO dto) {
        PacienteEspera paciente = service.registrar(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
            "id",     paciente.getId(),
            "estado", paciente.getEstado(),
            "mensaje","Paciente registrado correctamente en lista de espera"
        ));
    }

    /** GET /api/v1/lista-espera/{id}/estado */
    @GetMapping("/{id}/estado")
    public ResponseEntity<PacienteEspera> consultarEstado(@PathVariable Long id) {
        return ResponseEntity.ok(service.consultarEstado(id));
    }

    /** PUT /api/v1/lista-espera/{id}/prioridad */
    @PutMapping("/{id}/prioridad")
    public ResponseEntity<PacienteEspera> actualizarPrioridad(
            @PathVariable Long id,
            @RequestParam PrioridadNivel prioridad) {
        return ResponseEntity.ok(service.actualizarPrioridad(id, prioridad));
    }

    /** PUT /api/v1/lista-espera/{id}/atendido */
    @PutMapping("/{id}/atendido")
    public ResponseEntity<PacienteEspera> marcarAtendido(@PathVariable Long id) {
        return ResponseEntity.ok(service.marcarAtendido(id));
    }

    /** GET /api/v1/lista-espera/hospital/{hospitalId} */
    @GetMapping("/hospital/{hospitalId}")
    public ResponseEntity<List<PacienteEspera>> porHospital(@PathVariable Long hospitalId) {
        return ResponseEntity.ok(service.listarPorHospital(hospitalId));
    }

    /** DELETE /api/v1/lista-espera/{id}/cancelar */
    @DeleteMapping("/{id}/cancelar")
    public ResponseEntity<Void> cancelar(@PathVariable Long id) {
        service.cancelar(id);
        return ResponseEntity.noContent().build();
    }
}
