package cl.rednorte.listaespera.service;

import cl.rednorte.listaespera.dto.RegistrarPacienteDTO;
import cl.rednorte.listaespera.entity.*;
import cl.rednorte.listaespera.exception.DuplicatePatientException;
import cl.rednorte.listaespera.exception.PatientNotFoundException;
import cl.rednorte.listaespera.repository.HistorialEstadoRepository;
import cl.rednorte.listaespera.repository.PacienteEsperaRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

/**
 * Tests Unitarios — ListaEsperaService
 * Framework: JUnit 5 + Mockito
 * Cobertura mínima requerida: 60% (JaCoCo)
 */
@ExtendWith(MockitoExtension.class)
class ListaEsperaServiceTest {

    @Mock
    private PacienteEsperaRepository pacienteRepo;

    @Mock
    private HistorialEstadoRepository historialRepo;

    @InjectMocks
    private ListaEsperaService service;

    private RegistrarPacienteDTO dtoValido;

    @BeforeEach
    void setUp() {
        dtoValido = new RegistrarPacienteDTO();
        dtoValido.setRut("12345678-9");
        dtoValido.setNombre("Juan Pérez");
        dtoValido.setTipoAtencion(TipoAtencion.CONSULTA);
        dtoValido.setHospitalId(1L);
        dtoValido.setPrioridad(PrioridadNivel.MEDIA);
    }

    // =========================================================
    // TEST 1: registrarPaciente_conDatosValidos_debeRetornarIdGenerado
    // =========================================================
    @SuppressWarnings("null")
    @Test
    @DisplayName("registrarPaciente_conDatosValidos_debeRetornarIdGenerado")
    void registrarPaciente_conDatosValidos_debeRetornarIdGenerado() {
        // Arrange
        when(pacienteRepo.existsByRutAndEstado(anyString(), eq(EstadoPaciente.PENDIENTE)))
                .thenReturn(false);

        PacienteEspera pacienteGuardado = new PacienteEspera();
        pacienteGuardado.setId(42L);
        pacienteGuardado.setEstado(EstadoPaciente.PENDIENTE);
        pacienteGuardado.setRut(dtoValido.getRut());

        when(pacienteRepo.save(any(PacienteEspera.class))).thenReturn(pacienteGuardado);
        when(historialRepo.save(any())).thenReturn(new HistorialEstado());

        // Act
        PacienteEspera resultado = service.registrar(dtoValido);

        // Assert
        assertThat(resultado.getId()).isNotNull();
        assertThat(resultado.getId()).isEqualTo(42L);
        assertThat(resultado.getEstado()).isEqualTo(EstadoPaciente.PENDIENTE);
        verify(pacienteRepo, times(1)).save(any(PacienteEspera.class));
    }

    // =========================================================
    // TEST 2: registrarPaciente_conRutDuplicado_debeLanzarExcepcion
    // =========================================================
    @Test
    @DisplayName("registrarPaciente_conRutDuplicado_debeLanzarExcepcion")
    void registrarPaciente_conRutDuplicado_debeLanzarExcepcion() {
        // Arrange
        when(pacienteRepo.existsByRutAndEstado(eq("12345678-9"), eq(EstadoPaciente.PENDIENTE)))
                .thenReturn(true);

        // Act & Assert
        assertThatThrownBy(() -> service.registrar(dtoValido))
                .isInstanceOf(DuplicatePatientException.class)
                .hasMessageContaining("12345678-9");

        verify(pacienteRepo, never()).save(any());
    }

    // =========================================================
    // TEST 3: actualizarPrioridad_pacienteNoExistente_debeLanzarExcepcion
    // =========================================================
    @Test
    @DisplayName("actualizarPrioridad_pacienteNoExistente_debeLanzarExcepcion")
    void actualizarPrioridad_pacienteNoExistente_debeLanzarExcepcion() {
        // Arrange
        when(pacienteRepo.findById(999L)).thenReturn(Optional.empty());

        // Act & Assert
        assertThatThrownBy(() -> service.actualizarPrioridad(999L, PrioridadNivel.ALTA))
                .isInstanceOf(PatientNotFoundException.class)
                .hasMessageContaining("999");
    }

    // =========================================================
    // TEST 4: marcarAtendido — flujo normal
    // =========================================================
    @Test
    @DisplayName("marcarAtendido_pacienteExistente_debeActualizarEstado")
    void marcarAtendido_pacienteExistente_debeActualizarEstado() {
        PacienteEspera p = new PacienteEspera();
        p.setId(1L);
        p.setEstado(EstadoPaciente.PENDIENTE);

        when(pacienteRepo.findById(1L)).thenReturn(Optional.of(p));
        when(pacienteRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
        when(historialRepo.save(any())).thenReturn(new HistorialEstado());

        PacienteEspera resultado = service.marcarAtendido(1L);

        assertThat(resultado.getEstado()).isEqualTo(EstadoPaciente.ATENDIDO);
    }

    // =========================================================
    // TEST 5: cancelar — flujo normal
    // =========================================================
    @Test
    @DisplayName("cancelar_pacienteExistente_debeCambiarEstadoCancelado")
    void cancelar_pacienteExistente_debeCambiarEstadoCancelado() {
        PacienteEspera p = new PacienteEspera();
        p.setId(5L);
        p.setEstado(EstadoPaciente.PENDIENTE);

        when(pacienteRepo.findById(5L)).thenReturn(Optional.of(p));
        when(pacienteRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
        when(historialRepo.save(any())).thenReturn(new HistorialEstado());

        service.cancelar(5L);

        verify(pacienteRepo, times(1)).save(argThat(pe -> pe.getEstado() == EstadoPaciente.CANCELADO));
    }
}
