# Análisis completo del repositorio RedNorteCL

Este documento describe **cómo funciona cada parte del código**, **para qué sirve**, **por qué se usa** y **cuál es su finalidad** dentro del sistema RedNorteCL.

---

## 1) Visión general del monorepo
**Qué es:** Un monorepo con backend en Spring Boot (microservicios), frontend en Next.js y esquema de base de datos Oracle.  
**Cómo funciona:** Cada microservicio se despliega por separado; el frontend consume APIs mediante rutas internas (BFF).  
**Para qué sirve:** Centraliza la gestión de lista de espera, citas y reasignación.  
**Finalidad:** Proveer un portal unificado para pacientes, médicos y administradores.

---

## 2) Base de datos (Oracle) — `/database/schema.sql`
**Qué es:** Script SQL con el modelo relacional completo.  
**Cómo funciona:** Crea tablas, índices, constraints y un procedimiento de cálculo de prioridad.  
**Para qué sirve:** Persistencia confiable y auditable de usuarios, pacientes, citas, hospitales y eventos.  
**Finalidad:** Garantizar integridad clínica, trazabilidad y priorización objetiva.

**Piezas clave:**
- **HOSPITALES / USUARIOS:** catálogo institucional y usuarios con roles.
- **PACIENTE_ESPERA / HISTORIAL_ESTADO:** núcleo de la lista de espera y su auditoría.
- **HORA_MEDICA / EVENTO_CANCELACION / ASIGNACION_AUTOMATICA:** base de la reasignación automática.
- **ALERTAS_PUBLICAS:** comunicación pública.
- **calcularPriorityScore:** score por tipo de atención, prioridad y días en espera.

---

## 3) Orquestación local — `docker-compose.yml`
**Qué es:** Orquestación de servicios para desarrollo.  
**Cómo funciona:** Levanta backend, frontend y servicios necesarios en una red local.  
**Para qué sirve:** Facilita pruebas integradas.  
**Finalidad:** Reducir fricción en el entorno local.

---

## 4) Backend Java (Spring Boot)

### 4.1 API Gateway — `backend/api-gateway`
**Qué es:** Microservicio de entrada (Spring Cloud Gateway).  
**Cómo funciona:** En el repo solo existe `pom.xml` con dependencias (Gateway, JWT, Actuator).  
**Para qué sirve:** Unificar acceso hacia microservicios.  
**Finalidad:** Control de entrada, enrutamiento y seguridad centralizada.  
> Nota: No hay código fuente del gateway en este repositorio, solo la definición Maven.

---

### 4.2 Microservicio Lista de Espera — `backend/ms-lista-espera`
**Qué es:** Servicio central de lista de espera y pacientes.  
**Cómo funciona:** Arquitectura Spring (controller → service → repository → Oracle).  
**Para qué sirve:** Registrar pacientes, consultar estado, priorizar, cancelar y marcar atendidos.  
**Finalidad:** Gestión ordenada y transparente de la demanda clínica.

**Componentes principales:**
- **`ListaEsperaApplication`**: arranque del servicio.
- **`SecurityConfig`**: CORS, sin sesión (stateless), reglas de acceso por ruta.
- **Entidades (`entity/`)**:
  - `PacienteEspera`: datos del paciente en lista con prioridad y estado.
  - `HistorialEstado`: auditoría de cambios de estado.
  - `Cita`, `Usuario`, `Medico`: soporte a agenda y autenticación.
  - Enums: `EstadoPaciente`, `PrioridadNivel`, `TipoAtencion`.
- **Repositorios (`repository/`)**: consultas JPA para búsquedas por rut, hospital y usuario.
- **Servicio (`ListaEsperaService`)**:
  - Evita duplicados, registra historial, cambia estados, prioriza.
- **Controladores**:
  - `AuthController`: login/registro por RUT con BCrypt.
  - `ListaEsperaController`: endpoints REST de lista de espera.
  - `CitaController`: agenda de horas por usuario.
  - `UsuarioController`: perfil (GET/PUT).
  - `MedicoController`: listado por especialidad.
  - `GlobalExceptionHandler`: errores estandarizados.
- **`application.properties`**: configuración Oracle + JWT + Actuator.
- **Tests**: `ListaEsperaServiceTest` valida flujos principales.

---

### 4.3 Microservicio Reasignación — `backend/ms-reasignacion`
**Qué es:** Servicio de reasignación automática de horas.  
**Cómo funciona:** Usa un Circuit Breaker manual para proteger llamadas externas.  
**Para qué sirve:** Reasignar horas canceladas al paciente con mayor prioridad.  
**Finalidad:** Evitar pérdida de horas médicas y optimizar la espera.

**Componentes clave:**
- **`ReasignacionService`**: flujo de cancelación, liberación y reasignación.
- **`ListaEsperaClient`**: cliente HTTP hacia ms-lista-espera con fallback.
- **`CircuitBreakerManager`**: abre circuito tras 5 fallos/30s.
- **`AtencionFactory` + modelos**: Factory Method para tipos de atención y score.
- **Tests**: reasignación con y sin pacientes en espera.

> Nota: En este repositorio faltan algunas entidades/repositorios referenciados por el servicio (solo aparecen las referencias).

---

## 5) Frontend Next.js — `/frontend`
**Qué es:** Portal web con App Router.  
**Cómo funciona:** Middleware valida JWT y rol; API routes actúan como BFF.  
**Para qué sirve:** UI unificada para pacientes, médicos y administración.  
**Finalidad:** Acceso seguro y centralizado a servicios clínicos.

### 5.1 Seguridad y sesión
- **`middleware.ts`**: RBAC por rol (PACIENTE/DOCTOR/ADMIN), validación de JWT.
- **`lib/auth.ts`**: helpers para lectura y verificación de sesión.

### 5.2 API Routes (BFF)
**Qué es:** Endpoints internos de Next.js.  
**Cómo funciona:** Firmas JWT, set de cookies y proxy hacia Java.  
**Para qué sirve:** Encapsular auth y comunicación con el backend.  
**Finalidad:** Simplificar el frontend y proteger la lógica sensible.

Rutas principales:
- `/api/auth/login`: login + JWT en cookie.
- `/api/auth/register`: registro + JWT inmediato.
- `/api/citas`: agenda y consulta por usuario.
- `/api/medicos`: listado por especialidad.
- `/api/usuarios/perfil`: perfil del usuario.

### 5.3 Librerías de API y tipos
**Qué es:** Clientes y tipos compartidos.  
**Cómo funciona:** `lib/api.ts` centraliza llamadas; `types/index.ts` define modelos.  
**Para qué sirve:** Tipado consistente y menor duplicación.  
**Finalidad:** Mantener coherencia entre UI y backend.

### 5.4 UI y componentes reutilizables
**Qué es:** Componentes visuales y layout.  
**Cómo funciona:** Componentes compartidos para navegación y tarjetas.  
**Para qué sirve:** Reutilización de patrones UI.  
**Finalidad:** Consistencia visual y menor duplicación.

Componentes clave:
- `PublicNavbar`: navegación pública.
- `SidebarDinamico`: menú por rol.
- `DashboardCard`: KPI card.
- `StatusBadge`: estado/prioridad/tipo.
- `ModuloConsultas`, `ModuloDental`, `ModuloGenericoMock`: módulos de disponibilidad.

### 5.5 Rutas públicas `(public)`
**Qué es:** Páginas sin autenticación.  
**Cómo funciona:** UI informativa + algunos flujos mock.  
**Para qué sirve:** Acceso ciudadano y difusión de servicios.  
**Finalidad:** Entrada pública al sistema.

Incluye:
- `landing` (inicio), `login`, `registro`
- `disponibilidad`, `estado`, `hospitales`, `agendar`

### 5.6 Portal Paciente (`/paciente`)
**Qué es:** Sección autenticada para pacientes.  
**Cómo funciona:** Usa JWT y endpoints BFF.  
**Para qué sirve:** Ver citas, perfil y agendar.  
**Finalidad:** Autoservicio clínico.

Rutas:
- `dashboard`: resumen y próximas citas (server component).
- `citas`: listado y cancelación (cliente).
- `agendar`: carga médicos reales y agenda.
- `perfil`: edición de datos personales.
- `reservar`: catálogo de servicios.

### 5.7 Portal Doctor (`/doctor`)
**Qué es:** Sección para profesionales.  
**Cómo funciona:** UI con mock de pacientes y estados.  
**Para qué sirve:** Control diario de atención.  
**Finalidad:** Gestión de consulta.

Rutas:
- `dashboard`, `citas`, `historial`.

### 5.8 Portal Admin (`/admin`)
**Qué es:** Panel de administración.  
**Cómo funciona:** UI con datos mock.  
**Para qué sirve:** Gestión de hospitales, médicos y usuarios.  
**Finalidad:** Control operativo del sistema.

Rutas:
- `dashboard`, `hospitales`, `doctores`, `usuarios`.

---

## 6) Flujo general del sistema
1. **Usuario** se autentica en el frontend (RUT/clave).  
2. **BFF** valida en backend Java y firma JWT en cookie.  
3. **Middleware** aplica RBAC y permite acceso por rol.  
4. **Frontend** consume endpoints para citas, lista de espera y perfil.  
5. **Backend** persiste en Oracle y registra auditoría de estados.  
6. **Reasignación** actúa ante cancelaciones usando prioridades.

---

## 7) Finalidad global
El sistema RedNorteCL busca **reducir tiempos de espera**, **mantener trazabilidad clínica** y **optimizar el uso de horas médicas** mediante una arquitectura por microservicios y una interfaz única por rol.

---

## 8) Observaciones finales
- El gateway está definido solo a nivel de dependencias (sin código en repo).
- Hay referencias en `ms-reasignacion` a entidades/repositorios no presentes.
- Parte del frontend usa datos mock, útil para UI pero requiere integración real.
