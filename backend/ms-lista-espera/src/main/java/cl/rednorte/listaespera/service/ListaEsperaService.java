package cl.rednorte.listaespera.service;

import cl.rednorte.listaespera.dto.RegistrarPacienteDTO;
import cl.rednorte.listaespera.entity.*;
import cl.rednorte.listaespera.exception.DuplicatePatientException;
import cl.rednorte.listaespera.exception.PatientNotFoundException;
import cl.rednorte.listaespera.repository.HistorialEstadoRepository;
import cl.rednorte.listaespera.repository.PacienteEsperaRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Servicio de Listas de Espera — RedNorteCL
 * Implementa la lógica de negocio del microservicio ms-lista-espera.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class ListaEsperaService {

    private final PacienteEsperaRepository pacienteRepo;
    private final HistorialEstadoRepository historialRepo;

    // =========================================================
    // REGISTRAR PACIENTE EN LISTA DE ESPERA
    // Test: registrarPaciente_conDatosValidos_debeRetornarIdGenerado
    // Test: registrarPaciente_conRutDuplicado_debeLanzarExcepcion
    // =========================================================
    @Transactional
    public PacienteEspera registrar(RegistrarPacienteDTO dto) {
        log.info("Registrando paciente con RUT: {}", dto.getRut());

        // Verificar duplicado activo
        if (pacienteRepo.existsByRutAndEstado(dto.getRut(), EstadoPaciente.PENDIENTE)) {
            throw new DuplicatePatientException(dto.getRut());
        }

        PacienteEspera p = new PacienteEspera();
        p.setRut(dto.getRut());
        p.setNombre(dto.getNombre());
        p.setTipoAtencion(dto.getTipoAtencion());
        p.setPrioridad(dto.getPrioridad() != null ? dto.getPrioridad() : PrioridadNivel.MEDIA);
        p.setHospitalId(dto.getHospitalId());
        p.setObservaciones(dto.getObservaciones());
        p.setEstado(EstadoPaciente.PENDIENTE);

        PacienteEspera guardado = pacienteRepo.save(p);
        log.info("Paciente registrado con ID: {}", guardado.getId());

        registrarCambioEstado(guardado.getId(), null, EstadoPaciente.PENDIENTE, "Ingreso a lista de espera");

        return guardado;
    }

    // =========================================================
    // CONSULTAR ESTADO
    // =========================================================
    public PacienteEspera consultarEstado(Long id) {
        return pacienteRepo.findById(id)
                .orElseThrow(() -> new PatientNotFoundException(id));
    }

    // =========================================================
    // ACTUALIZAR PRIORIDAD
    // Test: actualizarPrioridad_pacienteNoExistente_debeLanzarExcepcion
    // =========================================================
    @Transactional
    public PacienteEspera actualizarPrioridad(Long id, PrioridadNivel nuevaPrioridad) {
        PacienteEspera p = pacienteRepo.findById(id)
                .orElseThrow(() -> new PatientNotFoundException(id));

        p.setPrioridad(nuevaPrioridad);
        return pacienteRepo.save(p);
    }

    // =========================================================
    // MARCAR COMO ATENDIDO (acción del médico)
    // =========================================================
    @Transactional
    public PacienteEspera marcarAtendido(Long id) {
        PacienteEspera p = pacienteRepo.findById(id)
                .orElseThrow(() -> new PatientNotFoundException(id));

        EstadoPaciente anterior = p.getEstado();
        p.setEstado(EstadoPaciente.ATENDIDO);
        PacienteEspera actualizado = pacienteRepo.save(p);

        registrarCambioEstado(id, anterior, EstadoPaciente.ATENDIDO, "Atendido por médico");
        log.info("Paciente {} marcado como ATENDIDO", id);
        return actualizado;
    }

    // =========================================================
    // CANCELAR SOLICITUD
    // =========================================================
    @Transactional
    public void cancelar(Long id) {
        PacienteEspera p = pacienteRepo.findById(id)
                .orElseThrow(() -> new PatientNotFoundException(id));

        EstadoPaciente anterior = p.getEstado();
        p.setEstado(EstadoPaciente.CANCELADO);
        pacienteRepo.save(p);

        registrarCambioEstado(id, anterior, EstadoPaciente.CANCELADO, "Cancelado por solicitud del paciente");
    }

    // =========================================================
    // LISTAR POR HOSPITAL
    // =========================================================
    public List<PacienteEspera> listarPorHospital(Long hospitalId) {
        return pacienteRepo.findByHospitalIdOrderByFechaIngresoAsc(hospitalId);
    }

    public List<PacienteEspera> obtenerConMayorPrioridad(Long hospitalId) {
        return pacienteRepo.findConMayorPrioridadPorHospital(hospitalId);
    }

    // =========================================================
    // HELPER PRIVADO — Registrar cambio de estado en auditoría
    // =========================================================
    private void registrarCambioEstado(Long pacienteId,
            EstadoPaciente anterior,
            EstadoPaciente nuevo,
            String motivo) {
        HistorialEstado h = new HistorialEstado();
        h.setPacienteEsperaId(pacienteId);
        h.setEstadoAnterior(anterior);
        h.setEstadoNuevo(nuevo);
        h.setMotivo(motivo);
        historialRepo.save(h);
    }
}
