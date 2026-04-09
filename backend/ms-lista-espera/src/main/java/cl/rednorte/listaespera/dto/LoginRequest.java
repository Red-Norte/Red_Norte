package cl.rednorte.listaespera.dto;

import lombok.Data;

@Data
public class LoginRequest {
    private String rut;
    private String password;
}
