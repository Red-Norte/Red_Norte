package cl.rednorte.listaespera.exception;

public class DuplicatePatientException extends RuntimeException {
    public DuplicatePatientException(String rut) {
        super("Ya existe un paciente activo en lista de espera con RUT: " + rut);
    }
}
