package cl.rednorte.listaespera.repository;

import cl.rednorte.listaespera.entity.HistorialEstado;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface HistorialEstadoRepository extends JpaRepository<HistorialEstado, Long> {
    List<HistorialEstado> findByPacienteEsperaIdOrderByFechaCambioDesc(Long pacienteEsperaId);
}
