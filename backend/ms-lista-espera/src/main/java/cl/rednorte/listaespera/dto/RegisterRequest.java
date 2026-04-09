package cl.rednorte.listaespera.dto;

import lombok.Data;

@Data
public class RegisterRequest {
    private String rut;
    private String nombre;
    private String password;
}
