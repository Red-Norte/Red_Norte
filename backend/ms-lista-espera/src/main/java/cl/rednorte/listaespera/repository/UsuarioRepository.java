package cl.rednorte.listaespera.repository;

import cl.rednorte.listaespera.entity.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    
    // Spring Data JPA convertirá esto en un SELECT * FROM usuarios WHERE rut = ?
    Optional<Usuario> findByRut(String rut);

    // Para validar duplicados en el registro
    boolean existsByRut(String rut);

    @org.springframework.data.jpa.repository.Query("SELECT MAX(u.id) FROM Usuario u")
    Long findMaxId();
}
