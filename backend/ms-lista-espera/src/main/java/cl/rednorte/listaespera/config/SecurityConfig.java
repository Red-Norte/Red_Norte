package cl.rednorte.listaespera.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        System.out.println("====================================================");
        System.out.println("🚀 CARGANDO CONFIGURACIÓN DE SEGURIDAD PERSONALIZADA");
        System.out.println("====================================================");
        http
            // Desactivar CSRF (usamos JWT en Next.js, no cookies de sesión server-side)
            .csrf(csrf -> csrf.disable())

            // Configurar CORS para permitir llamadas desde Next.js (localhost:3000)
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))

            // Sin estado de sesión (stateless — cada request lleva su propio JWT)
            .sessionManagement(session ->
                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))

            // Reglas de autorización por ruta
            .authorizeHttpRequests(auth -> auth
                // Endpoints públicos — Login y Registro no requieren autenticación
                .requestMatchers("/api/auth/**", "/api/citas/**", "/api/usuarios/**").permitAll()
                // Actuator — health check público
                .requestMatchers("/actuator/**").permitAll()
                // Todo lo demás requiere autenticación
                .anyRequest().authenticated()
            )

            // Desactivar el formulario de login automático de Spring (usamos el nuestro)
            .formLogin(form -> form.disable())
            .httpBasic(basic -> basic.disable());

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();

        // Orígenes permitidos — Next.js en desarrollo y producción
        config.setAllowedOriginPatterns(List.of(
            "http://localhost:3000",
            "http://localhost:3001",
            "https://*.rednorte.cl"
        ));

        config.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }
}
