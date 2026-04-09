package cl.rednorte.listaespera.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

/**
 * Auditoría de cambios de estado en lista de espera.
 */
@Entity
@Table(name = "HISTORIAL_ESTADO",
       indexes = @Index(name = "IDX_HE_PACIENTE", columnList = "PACIENTE_ESPERA_ID"))
@Data
@NoArgsConstructor
public class HistorialEstado {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "PACIENTE_ESPERA_ID", nullable = false)
    private Long pacienteEsperaId;

    @Enumerated(EnumType.STRING)
    @Column(name = "ESTADO_ANTERIOR", length = 20)
    private EstadoPaciente estadoAnterior;

    @Enumerated(EnumType.STRING)
    @Column(name = "ESTADO_NUEVO", nullable = false, length = 20)
    private EstadoPaciente estadoNuevo;

    @Column(name = "MOTIVO", length = 300)
    private String motivo;

    @Column(name = "USUARIO_ID")
    private String usuarioId;

    @Column(name = "FECHA_CAMBIO", nullable = false)
    private LocalDateTime fechaCambio = LocalDateTime.now();
}
