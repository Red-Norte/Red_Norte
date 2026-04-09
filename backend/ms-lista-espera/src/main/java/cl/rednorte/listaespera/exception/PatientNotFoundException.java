package cl.rednorte.listaespera.exception;

public class PatientNotFoundException extends RuntimeException {
    public PatientNotFoundException(Long id) {
        super("Paciente no encontrado con id: " + id);
    }
    public PatientNotFoundException(String rut) {
        super("Paciente no encontrado con RUT: " + rut);
    }
}
