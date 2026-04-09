package cl.rednorte.listaespera.repository;

import cl.rednorte.listaespera.entity.EstadoPaciente;
import cl.rednorte.listaespera.entity.PacienteEspera;
import cl.rednorte.listaespera.entity.PrioridadNivel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Repository Pattern — PacienteEspera
 * Desacopla lógica de negocio del acceso a datos (Oracle JPA).
 */
@SuppressWarnings("unused")
@Repository
public interface PacienteEsperaRepository extends JpaRepository<PacienteEspera, Long> {

  List<PacienteEspera> findByHospitalIdOrderByFechaIngresoAsc(Long hospitalId);

  List<PacienteEspera> findByHospitalIdAndEstadoOrderByPrioridadDesc(Long hospitalId, EstadoPaciente estado);

  Optional<PacienteEspera> findByRutAndEstadoNot(String rut, EstadoPaciente estado);

  boolean existsByRutAndEstado(String rut, EstadoPaciente estado);

  /**
   * Busca el siguiente paciente con mayor prioridad para asignarle una hora
   * disponible.
   * Usado por el proceso de reasignación automática tras una cancelación.
   */
  @Query("""
      SELECT p FROM PacienteEspera p
      WHERE p.hospitalId = :hospitalId
        AND p.estado = 'PENDIENTE'
      ORDER BY
        CASE p.prioridad
          WHEN 'MAXIMA' THEN 1
          WHEN 'ALTA'   THEN 2
          WHEN 'MEDIA'  THEN 3
          WHEN 'BAJA'   THEN 4
        END ASC,
        p.fechaIngreso ASC
      """)
  List<PacienteEspera> findConMayorPrioridadPorHospital(@Param("hospitalId") Long hospitalId);

  @Query("SELECT COUNT(p) FROM PacienteEspera p WHERE p.hospitalId = :hospitalId AND p.estado IN ('PENDIENTE', 'EN_ESPERA')")
  long countActivosPorHospital(@Param("hospitalId") Long hospitalId);
}
