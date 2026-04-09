package cl.rednorte.reasignacion.factory;

import cl.rednorte.reasignacion.model.*;

/**
 * Factory Method — AtencionFactory
 * Crea el tipo de atención concreto con su configuración de prioridad.
 *
 * Patrón: Open/Closed — nuevas especialidades se agregan sin modificar
 * código existente, solo agregando nuevas implementaciones.
 *
 * Test: AtencionFactory.crear(URGENCIA) → UrgenciaAtencion con prioridad máxima
 */
public class AtencionFactory {

    private AtencionFactory() {}

    public static AtencionBase crear(String tipo) {
        return switch (tipo.toUpperCase()) {
            case "URGENCIA"      -> new UrgenciaAtencion();
            case "CIRUGIA"       -> new CirugiaAtencion();
            case "PROCEDIMIENTO" -> new ProcedimientoAtencion();
            case "CONSULTA"      -> new ConsultaMedica();
            default -> throw new IllegalArgumentException("Tipo de atención no reconocido: " + tipo);
        };
    }
}
