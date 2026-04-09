package cl.rednorte.listaespera.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "usuarios")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Usuario {
    
    @Id
    @Column(name = "ID")
    private Long id;

    @Column(name = "RUT", unique = true, nullable = false)
    private String rut;

    @Column(name = "NOMBRE")
    private String nombre;

    // Columna sensible mapeada hacia PASSWORD_HASH
    @Column(name = "PASSWORD_HASH", nullable = false)
    private String password;

    @Column(name = "rol", nullable = false)
    private String rol;

    // ----- CAMPOS EXTENDIDOS DEL PERFIL -----
    @Column(name = "APELLIDO")
    private String apellido;

    @Column(name = "EMAIL")
    private String email;

    @Column(name = "TELEFONO")
    private String telefono;

    @Column(name = "FECHA_NACIMIENTO")
    private String fechaNacimiento;

    @Column(name = "PREVISION")
    private String prevision;
}
