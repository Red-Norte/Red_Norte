package cl.rednorte.listaespera.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "HORA_MEDICA")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Cita {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Aislamiento de privacidad: Llave Foránea Estricta de DB 
    @Column(name = "usuario_id", nullable = false)
    private Long usuarioId;

    @Column(name = "especialidad", nullable = false)
    private String especialidad;

    @Column(name = "fecha_hora", nullable = false)
    private LocalDateTime fechaHora;

    @Column(name = "doctor")
    private String doctor;

    @Column(name = "hospital")
    private String hospital;
}
