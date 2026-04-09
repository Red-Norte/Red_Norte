package cl.rednorte.reasignacion.service;

import cl.rednorte.reasignacion.entity.AsignacionAutomatica;
import cl.rednorte.reasignacion.entity.EventoCancelacion;
import cl.rednorte.reasignacion.entity.HoraMedica;
import cl.rednorte.reasignacion.repository.AsignacionAutomaticaRepository;
import cl.rednorte.reasignacion.repository.EventoCancelacionRepository;
import cl.rednorte.reasignacion.repository.HoraMedicaRepository;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ReasignacionServiceTest {

    @Mock HoraMedicaRepository horaMedicaRepo;
    @Mock AsignacionAutomaticaRepository asignacionRepo;
    @Mock EventoCancelacionRepository cancelacionRepo;
    @Mock ListaEsperaClient listaEsperaClient;

    @InjectMocks ReasignacionService service;

    // =========================================================
    // TEST: procesarCancelacion_debeAsignarPacienteConMayorPrioridad
    // Verifica que al cancelar una hora, se asigna la URGENCIA primero
    // =========================================================
    @Test
    @DisplayName("procesarCancelacion_debeAsignarPacienteConMayorPrioridad")
    void procesarCancelacion_debeAsignarPacienteConMayorPrioridad() {
        HoraMedica hora = new HoraMedica();
        hora.setId(1L);
        hora.setHospitalId(1L);
        hora.setDisponible(false);
        hora.setPacienteAsignadoId(10L);

        when(horaMedicaRepo.findById(1L)).thenReturn(Optional.of(hora));
        when(cancelacionRepo.save(any())).thenReturn(new EventoCancelacion());
        when(horaMedicaRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
        // Paciente con URGENCIA tiene mayor prioridad → retornado primero
        when(listaEsperaClient.getPacientesConMayorPrioridad(1L)).thenReturn(List.of(99L, 50L, 25L));

        AsignacionAutomatica asignacion = new AsignacionAutomatica();
        asignacion.setPacienteEsperaId(99L);
        when(asignacionRepo.save(any())).thenReturn(asignacion);

        Optional<AsignacionAutomatica> resultado = service.procesarCancelacion(1L, "Paciente no asistió");

        assertThat(resultado).isPresent();
        verify(asignacionRepo, times(1)).save(argThat(a -> a.getPacienteEsperaId().equals(99L)));
    }

    // =========================================================
    // TEST: procesarCancelacion_sinPacientesEnEspera_noDebeCrearAsignacion
    // =========================================================
    @Test
    @DisplayName("procesarCancelacion_sinPacientesEnEspera_noDebeCrearAsignacion")
    void procesarCancelacion_sinPacientesEnEspera_noDebeCrearAsignacion() {
        HoraMedica hora = new HoraMedica();
        hora.setId(2L);
        hora.setHospitalId(2L);
        hora.setDisponible(false);

        when(horaMedicaRepo.findById(2L)).thenReturn(Optional.of(hora));
        when(cancelacionRepo.save(any())).thenReturn(new EventoCancelacion());
        when(horaMedicaRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
        when(listaEsperaClient.getPacientesConMayorPrioridad(2L)).thenReturn(List.of());

        Optional<AsignacionAutomatica> resultado = service.procesarCancelacion(2L, "Error de sistema");

        assertThat(resultado).isEmpty();
        // No debe haberse creado ninguna AsignacionAutomatica
        verify(asignacionRepo, never()).save(any());
    }
}
