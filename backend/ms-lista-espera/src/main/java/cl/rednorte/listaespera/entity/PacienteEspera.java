package cl.rednorte.listaespera.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDateTime;

/**
 * Entidad JPA — PacienteEspera
 * Registra a cada paciente en la lista de espera hospitalaria.
 */
@Entity
@Table(name = "PACIENTE_ESPERA", indexes = {
    @Index(name = "IDX_PE_HOSPITAL", columnList = "HOSPITAL_ID"),
    @Index(name = "IDX_PE_ESTADO",   columnList = "ESTADO"),
    @Index(name = "IDX_PE_RUT",      columnList = "RUT")
})
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PacienteEspera {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID")
    private Long id;

    @Column(name = "RUT", nullable = false, length = 20)
    private String rut;

    @Column(name = "NOMBRE", nullable = false, length = 200)
    private String nombre;

    @Enumerated(EnumType.STRING)
    @Column(name = "TIPO_ATENCION", nullable = false, length = 20)
    private TipoAtencion tipoAtencion;

    @Enumerated(EnumType.STRING)
    @Column(name = "PRIORIDAD", nullable = false, length = 10)
    private PrioridadNivel prioridad = PrioridadNivel.MEDIA;

    @Column(name = "FECHA_INGRESO", nullable = false)
    private LocalDateTime fechaIngreso = LocalDateTime.now();

    @Enumerated(EnumType.STRING)
    @Column(name = "ESTADO", nullable = false, length = 20)
    private EstadoPaciente estado = EstadoPaciente.PENDIENTE;

    @Column(name = "HOSPITAL_ID", nullable = false)
    private Long hospitalId;

    @Column(name = "OBSERVACIONES", length = 500)
    private String observaciones;

    @Column(name = "USUARIO_ID")
    private Long usuarioId;

    @Column(name = "CREATED_AT", nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "UPDATED_AT")
    private LocalDateTime updatedAt = LocalDateTime.now();

    @PreUpdate
    public void preUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}
