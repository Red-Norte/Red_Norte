package cl.rednorte.listaespera.dto;

import cl.rednorte.listaespera.entity.PrioridadNivel;
import cl.rednorte.listaespera.entity.TipoAtencion;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class RegistrarPacienteDTO {

    @NotBlank(message = "El RUT es obligatorio")
    private String rut;

    @NotBlank(message = "El nombre es obligatorio")
    private String nombre;

    @NotNull(message = "El tipo de atención es obligatorio")
    private TipoAtencion tipoAtencion;

    @NotNull(message = "El hospital es obligatorio")
    private Long hospitalId;

    private PrioridadNivel prioridad;

    private String observaciones;
}
