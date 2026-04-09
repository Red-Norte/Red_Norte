package cl.rednorte.listaespera.dto;

import lombok.Data;

@Data
public class LoginResponse {
    private String token;
    private Long usuarioId;
    private String nombre;
    private String rol;
}
