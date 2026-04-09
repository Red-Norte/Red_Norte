package cl.rednorte.reasignacion.service;

import cl.rednorte.reasignacion.circuitbreaker.CircuitBreakerManager;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.util.Collections;
import java.util.List;

/**
 * Cliente HTTP hacia ms-lista-espera.
 * Protegido por CircuitBreakerManager con parámetros exactos:
 *   5 fallos en 30 seg → OPEN → retorna caché vacío (List.of())
 *   sin lanzar excepción visible al usuario.
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class ListaEsperaClient {

    private final RestTemplate restTemplate;
    private final CircuitBreakerManager circuitBreaker;

    @Value("${ms.lista-espera.url:http://localhost:8082}")
    private String listaEsperaUrl;

    @SuppressWarnings("unchecked")
    public List<Long> getPacientesConMayorPrioridad(Long hospitalId) {
        return circuitBreaker.execute(
            "lista-espera",
            () -> {
                String url = listaEsperaUrl + "/api/v1/lista-espera/hospital/" + hospitalId + "/prioridad";
                List<Long> ids = restTemplate.getForObject(url, List.class);
                return ids != null ? ids : Collections.emptyList();
            },
            Collections::emptyList  // fallback: retorna caché vacío sin bloquear
        );
    }
}
