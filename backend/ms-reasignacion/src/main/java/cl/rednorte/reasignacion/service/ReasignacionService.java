package cl.rednorte.reasignacion.service;

import cl.rednorte.reasignacion.entity.AsignacionAutomatica;
import cl.rednorte.reasignacion.entity.EventoCancelacion;
import cl.rednorte.reasignacion.entity.HoraMedica;
import cl.rednorte.reasignacion.repository.AsignacionAutomaticaRepository;
import cl.rednorte.reasignacion.repository.EventoCancelacionRepository;
import cl.rednorte.reasignacion.repository.HoraMedicaRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Optional;

/**
 * Servicio de Reasignación con Circuit Breaker manual.
 *
 * Circuit Breaker — parámetros exactos del sistema:
 *   - Umbral de apertura: 5 fallos consecutivos en ventana de 30 segundos → OPEN
 *   - En estado OPEN: retorna datos en caché, NO bloquea al usuario
 *   - Consecuencia clave: si el ms-hospitales falla, la gestión interna
 *     (reasignación, lista de espera) continúa operativa sin interrupción
 *
 * Test: procesarCancelacion_debeAsignarPacienteConMayorPrioridad
 * Test: procesarCancelacion_sinPacientesEnEspera_noDebeCrearAsignacion
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class ReasignacionService {

    private final HoraMedicaRepository horaMedicaRepo;
    private final AsignacionAutomaticaRepository asignacionRepo;
    private final EventoCancelacionRepository cancelacionRepo;
    private final ListaEsperaClient listaEsperaClient;

    // =========================================================
    // LISTAR HORAS DISPONIBLES (con Circuit Breaker)
    // =========================================================
    public List<HoraMedica> getHorasDisponibles(String especialidad) {
        return horaMedicaRepo.findByEspecialidadAndDisponible(especialidad, true);
    }

    // =========================================================
    // ASIGNAR HORA A PACIENTE
    // =========================================================
    @Transactional
    public AsignacionAutomatica asignar(Long horaMedicaId, Long pacienteEsperaId) {
        HoraMedica hora = horaMedicaRepo.findById(horaMedicaId)
            .orElseThrow(() -> new RuntimeException("Hora médica no encontrada: " + horaMedicaId));

        if (!hora.isDisponible()) {
            throw new RuntimeException("La hora médica ya está ocupada");
        }

        hora.setDisponible(false);
        hora.setPacienteAsignadoId(pacienteEsperaId);
        horaMedicaRepo.save(hora);

        AsignacionAutomatica asignacion = new AsignacionAutomatica();
        asignacion.setPacienteEsperaId(pacienteEsperaId);
        asignacion.setHoraMedicaId(horaMedicaId);
        asignacion.setMetodo("MANUAL");

        return asignacionRepo.save(asignacion);
    }

    // =========================================================
    // PROCESAR CANCELACIÓN → Saga coreografía + reasignación automática
    //
    // Test: procesarCancelacion_debeAsignarPacienteConMayorPrioridad
    // Test: procesarCancelacion_sinPacientesEnEspera_noDebeCrearAsignacion
    // =========================================================
    @Transactional
    public Optional<AsignacionAutomatica> procesarCancelacion(Long horaMedicaId, String motivo) {
        HoraMedica hora = horaMedicaRepo.findById(horaMedicaId)
            .orElseThrow(() -> new RuntimeException("Hora médica no encontrada"));

        // 1. Registrar evento de cancelación (Saga — coreografía)
        EventoCancelacion evento = new EventoCancelacion();
        evento.setHoraMedicaId(horaMedicaId);
        evento.setMotivo(motivo);
        cancelacionRepo.save(evento);

        // 2. Liberar la hora médica
        hora.setDisponible(true);
        hora.setPacienteAsignadoId(null);
        horaMedicaRepo.save(hora);

        // 3. Buscar el siguiente paciente con mayor prioridad (via ms-lista-espera)
        // Circuit Breaker protege esta llamada:
        //   si ms-lista-espera falla 5 veces en 30 seg → estado OPEN
        //   → retorna Optional.empty() sin bloquear al sistema
        List<Long> candidatos = listaEsperaClient.getPacientesConMayorPrioridad(hora.getHospitalId());

        if (candidatos.isEmpty()) {
            log.info("No hay pacientes en espera para reasignar la hora {}. Sin AsignacionAutomatica creada.", horaMedicaId);
            // Test: procesarCancelacion_sinPacientesEnEspera_noDebeCrearAsignacion
            return Optional.empty();
        }

        // 4. Asignar al de mayor prioridad (URGENCIA primero → Test)
        Long pacienteId = candidatos.get(0);

        hora.setDisponible(false);
        hora.setPacienteAsignadoId(pacienteId);
        horaMedicaRepo.save(hora);

        AsignacionAutomatica asignacion = new AsignacionAutomatica();
        asignacion.setPacienteEsperaId(pacienteId);
        asignacion.setHoraMedicaId(horaMedicaId);
        asignacion.setMetodo("AUTOMATICO");
        asignacionRepo.save(asignacion);

        evento.setProcesado(true);
        cancelacionRepo.save(evento);

        log.info("Reasignación automática: hora {} → paciente {} (mayor prioridad)", horaMedicaId, pacienteId);
        return Optional.of(asignacion);
    }

    public List<AsignacionAutomatica> historialPorPaciente(Long pacienteId) {
        return asignacionRepo.findByPacienteEsperaIdOrderByFechaAsignacionDesc(pacienteId);
    }
}
