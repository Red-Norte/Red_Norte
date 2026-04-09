package cl.rednorte.listaespera.repository;

import cl.rednorte.listaespera.entity.Cita;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CitaRepository extends JpaRepository<Cita, Long> {
    
    // RLS EMULADO: Esta línea obliga a Spring JPA a ejecutar internamente: SELECT * FROM citas WHERE usuario_id = ?
    List<Cita> findByUsuarioId(Long usuarioId);
}
