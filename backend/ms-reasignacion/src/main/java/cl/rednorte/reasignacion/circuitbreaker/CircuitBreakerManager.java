package cl.rednorte.reasignacion.circuitbreaker;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.concurrent.ConcurrentHashMap;
import java.util.function.Supplier;

/**
 * Circuit Breaker — Implementación propia RedNorteCL
 *
 * Parámetros exactos del sistema:
 *   - Umbral de apertura: 5 fallos consecutivos en ventana de 30 segundos → OPEN
 *   - En estado OPEN: retorna datos en caché (fallback), NO lanza excepción visible
 *   - Consecuencia de negocio: si el portal del paciente falla, la gestión
 *     hospitalaria interna (listas de espera, reasignación) continúa operativa.
 *
 * Estados: CLOSED (normal) → OPEN (circuito abierto) → HALF_OPEN (prueba)
 */
@Component
@Slf4j
public class CircuitBreakerManager {

    private static final int  UMBRAL_FALLOS   = 5;
    private static final long VENTANA_SEGUNDOS = 30L;
    private static final long ESPERA_HALF_OPEN = 60L;

    private enum Estado { CLOSED, OPEN, HALF_OPEN }

    private record CircuitState(
        Estado estado,
        int fallosConsecutivos,
        Instant primeraFalla,
        Instant abiertoDesdE
    ) {}

    private final ConcurrentHashMap<String, CircuitState> circuitos = new ConcurrentHashMap<>();

    public <T> T execute(String circuitName, Supplier<T> accion, Supplier<T> fallback) {
        CircuitState estado = circuitos.getOrDefault(circuitName,
            new CircuitState(Estado.CLOSED, 0, null, null));

        // Si está OPEN, evaluar si pasar a HALF_OPEN
        if (estado.estado() == Estado.OPEN) {
            if (Instant.now().isAfter(estado.abiertoDesdE().plusSeconds(ESPERA_HALF_OPEN))) {
                estado = new CircuitState(Estado.HALF_OPEN, estado.fallosConsecutivos(), estado.primeraFalla(), estado.abiertoDesdE());
                circuitos.put(circuitName, estado);
                log.info("[CircuitBreaker:{}] HALF_OPEN — intentando recuperación", circuitName);
            } else {
                log.warn("[CircuitBreaker:{}] ABIERTO — retornando fallback sin llamar servicio", circuitName);
                return fallback.get();
            }
        }

        try {
            T resultado = accion.get();
            // Éxito: resetear circuito
            circuitos.put(circuitName, new CircuitState(Estado.CLOSED, 0, null, null));
            return resultado;

        } catch (Exception ex) {
            return manejarFallo(circuitName, estado, fallback, ex);
        }
    }

    private <T> T manejarFallo(String name, CircuitState estado, Supplier<T> fallback, Exception ex) {
        log.error("[CircuitBreaker:{}] Fallo detectado: {}", name, ex.getMessage());

        Instant ahora = Instant.now();
        Instant primeraFalla = estado.primeraFalla() != null ? estado.primeraFalla() : ahora;
        int fallos = estado.fallosConsecutivos() + 1;

        // Verificar si la ventana de 30 segundos ya expiró
        boolean dentroVentana = ahora.isBefore(primeraFalla.plusSeconds(VENTANA_SEGUNDOS));
        if (!dentroVentana) {
            // Reiniciar ventana
            fallos = 1;
            primeraFalla = ahora;
        }

        CircuitState nuevo;
        if (fallos >= UMBRAL_FALLOS && dentroVentana) {
            nuevo = new CircuitState(Estado.OPEN, fallos, primeraFalla, ahora);
            log.error("[CircuitBreaker:{}] *** CIRCUITO ABIERTO *** — {} fallos en {}s. Usando fallback.",
                name, fallos, VENTANA_SEGUNDOS);
        } else {
            nuevo = new CircuitState(Estado.CLOSED, fallos, primeraFalla, null);
            log.warn("[CircuitBreaker:{}] Fallo #{} de {} permitidos.", name, fallos, UMBRAL_FALLOS);
        }

        circuitos.put(name, nuevo);
        return fallback.get();
    }

    public String getEstado(String circuitName) {
        return circuitos.getOrDefault(circuitName,
            new CircuitState(Estado.CLOSED, 0, null, null)).estado().name();
    }
}
