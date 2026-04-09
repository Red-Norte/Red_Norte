package cl.rednorte.reasignacion.factory;

import cl.rednorte.reasignacion.model.AtencionBase;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.*;

/**
 * Test: AtencionFactory.crear(URGENCIA) → UrgenciaAtencion con prioridad máxima
 */
class AtencionFactoryTest {

    @Test
    @DisplayName("AtencionFactory.crear(URGENCIA) debe retornar UrgenciaAtencion con prioridad máxima")
    void crear_urgencia_debeRetornarUrgenciaConPrioridadMaxima() {
        AtencionBase atencion = AtencionFactory.crear("URGENCIA");

        assertThat(atencion).isNotNull();
        assertThat(atencion.getTipo()).isEqualTo("URGENCIA");
        assertThat(atencion.getPrioridadScore()).isEqualTo(1000); // Score máximo
    }

    @Test
    @DisplayName("AtencionFactory.crear(CONSULTA) debe retornar ConsultaMedica con prioridad más baja")
    void crear_consulta_debeTenerMenorPrioridad() {
        AtencionBase urgencia  = AtencionFactory.crear("URGENCIA");
        AtencionBase consulta  = AtencionFactory.crear("CONSULTA");

        assertThat(urgencia.getPrioridadScore()).isGreaterThan(consulta.getPrioridadScore());
    }

    @Test
    @DisplayName("AtencionFactory.crear con tipo desconocido debe lanzar IllegalArgumentException")
    void crear_tipoDesconocido_debeLanzarExcepcion() {
        assertThatThrownBy(() -> AtencionFactory.crear("DESCONOCIDO"))
            .isInstanceOf(IllegalArgumentException.class);
    }
}
