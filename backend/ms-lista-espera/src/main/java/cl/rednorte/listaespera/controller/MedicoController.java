package cl.rednorte.listaespera.controller;

import cl.rednorte.listaespera.entity.Medico;
import cl.rednorte.listaespera.repository.MedicoRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/medicos")
@CrossOrigin(origins = "*")
public class MedicoController {

    private final MedicoRepository medicoRepository;

    public MedicoController(MedicoRepository medicoRepository) {
        this.medicoRepository = medicoRepository;
    }

    @GetMapping
    public List<Medico> listarMedicos(@RequestParam(required = false) String especialidad) {
        if (especialidad != null && !especialidad.isEmpty()) {
            return medicoRepository.findByEspecialidad(especialidad);
        }
        return medicoRepository.findAll();
    }
}
