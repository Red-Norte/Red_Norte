-- ============================================================
--  SCHEMA ORACLE AUTONOMOUS DATABASE — RedNorteCL
--  Servicio de Salud Red Norte de Chile
--  Dialect: Oracle SQL 19c+
--  Ejecutar en orden. Requiere privilegios de DBA o ADMIN.
-- ============================================================

-- ============================================================
-- TABLA: HOSPITALES
-- ============================================================
CREATE TABLE HOSPITALES (
    ID            NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    NOMBRE        VARCHAR2(200)  NOT NULL,
    CIUDAD        VARCHAR2(100)  NOT NULL,
    REGION        VARCHAR2(100)  DEFAULT 'Tarapacá',
    DIRECCION     VARCHAR2(300),
    TELEFONO      VARCHAR2(30),
    EMAIL         VARCHAR2(150),
    ESTADO        VARCHAR2(20)   DEFAULT 'ACTIVO' NOT NULL
                  CONSTRAINT CHK_HOSP_ESTADO CHECK (ESTADO IN ('ACTIVO','INACTIVO')),
    TOTAL_CAMAS   NUMBER(5)      DEFAULT 0,
    CREATED_AT    TIMESTAMP      DEFAULT SYSTIMESTAMP NOT NULL,
    UPDATED_AT    TIMESTAMP      DEFAULT SYSTIMESTAMP NOT NULL
);

COMMENT ON TABLE HOSPITALES IS 'Establecimientos de salud de la Red Norte';

-- ============================================================
-- TABLA: USUARIOS
-- ============================================================
CREATE TABLE USUARIOS (
    ID               NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    RUT              VARCHAR2(20)   NOT NULL UNIQUE,
    NOMBRE           VARCHAR2(100)  NOT NULL,
    APELLIDO         VARCHAR2(100)  NOT NULL,
    EMAIL            VARCHAR2(150)  NOT NULL UNIQUE,
    PASSWORD_HASH    VARCHAR2(255)  NOT NULL,
    ROL              VARCHAR2(20)   NOT NULL
                     CONSTRAINT CHK_USR_ROL CHECK (ROL IN ('ADMIN','DOCTOR','PACIENTE')),
    ESTADO           VARCHAR2(20)   DEFAULT 'ACTIVO' NOT NULL
                     CONSTRAINT CHK_USR_ESTADO CHECK (ESTADO IN ('ACTIVO','INACTIVO')),
    HOSPITAL_ID      NUMBER         REFERENCES HOSPITALES(ID) ON DELETE SET NULL,
    ESPECIALIDAD     VARCHAR2(100),
    TELEFONO         VARCHAR2(30),
    FECHA_NACIMIENTO DATE,
    PREVISION        VARCHAR2(50)   DEFAULT 'FONASA',
    CREATED_AT       TIMESTAMP      DEFAULT SYSTIMESTAMP NOT NULL,
    UPDATED_AT       TIMESTAMP      DEFAULT SYSTIMESTAMP NOT NULL
);

COMMENT ON TABLE USUARIOS IS 'Tabla central de usuarios del sistema (todos los roles)';
COMMENT ON COLUMN USUARIOS.ROL IS 'ADMIN: acceso total | DOCTOR: panel médico | PACIENTE: portal personal';

-- ============================================================
-- TABLA: PACIENTE_ESPERA
-- (Microservicio de Listas de Espera)
-- ============================================================
CREATE TABLE PACIENTE_ESPERA (
    ID              NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    RUT             VARCHAR2(20)   NOT NULL,
    NOMBRE          VARCHAR2(200)  NOT NULL,
    TIPO_ATENCION   VARCHAR2(20)   NOT NULL
                    CONSTRAINT CHK_PE_TIPO CHECK (TIPO_ATENCION IN ('CONSULTA','PROCEDIMIENTO','CIRUGIA','URGENCIA')),
    PRIORIDAD       VARCHAR2(10)   DEFAULT 'MEDIA' NOT NULL
                    CONSTRAINT CHK_PE_PRIO CHECK (PRIORIDAD IN ('BAJA','MEDIA','ALTA','MAXIMA')),
    FECHA_INGRESO   TIMESTAMP      DEFAULT SYSTIMESTAMP NOT NULL,
    ESTADO          VARCHAR2(20)   DEFAULT 'PENDIENTE' NOT NULL
                    CONSTRAINT CHK_PE_ESTADO CHECK (ESTADO IN ('PENDIENTE','EN_ESPERA','ATENDIDO','CANCELADO')),
    HOSPITAL_ID     NUMBER         NOT NULL REFERENCES HOSPITALES(ID),
    OBSERVACIONES   VARCHAR2(500),
    USUARIO_ID      NUMBER         REFERENCES USUARIOS(ID) ON DELETE SET NULL,
    CREATED_AT      TIMESTAMP      DEFAULT SYSTIMESTAMP NOT NULL,
    UPDATED_AT      TIMESTAMP      DEFAULT SYSTIMESTAMP NOT NULL
);

CREATE INDEX IDX_PE_HOSPITAL ON PACIENTE_ESPERA(HOSPITAL_ID);
CREATE INDEX IDX_PE_ESTADO   ON PACIENTE_ESPERA(ESTADO);
CREATE INDEX IDX_PE_RUT      ON PACIENTE_ESPERA(RUT);

-- ============================================================
-- TABLA: HISTORIAL_ESTADO
-- (Auditoría de cambios de estado en lista de espera)
-- ============================================================
CREATE TABLE HISTORIAL_ESTADO (
    ID                  NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    PACIENTE_ESPERA_ID  NUMBER        NOT NULL REFERENCES PACIENTE_ESPERA(ID) ON DELETE CASCADE,
    ESTADO_ANTERIOR     VARCHAR2(20),
    ESTADO_NUEVO        VARCHAR2(20)  NOT NULL,
    MOTIVO              VARCHAR2(300),
    USUARIO_ID          NUMBER        REFERENCES USUARIOS(ID) ON DELETE SET NULL,
    FECHA_CAMBIO        TIMESTAMP     DEFAULT SYSTIMESTAMP NOT NULL
);

CREATE INDEX IDX_HE_PACIENTE ON HISTORIAL_ESTADO(PACIENTE_ESPERA_ID);

-- ============================================================
-- TABLA: HORA_MEDICA
-- (Microservicio de Reasignación)
-- ============================================================
CREATE TABLE HORA_MEDICA (
    ID                   NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    MEDICO_ID            NUMBER        NOT NULL REFERENCES USUARIOS(ID),
    ESPECIALIDAD         VARCHAR2(100) NOT NULL,
    HOSPITAL_ID          NUMBER        NOT NULL REFERENCES HOSPITALES(ID),
    FECHA_HORA           TIMESTAMP     NOT NULL,
    DISPONIBLE           NUMBER(1)     DEFAULT 1 NOT NULL
                         CONSTRAINT CHK_HM_DISP CHECK (DISPONIBLE IN (0,1)),
    PACIENTE_ASIGNADO_ID NUMBER        REFERENCES PACIENTE_ESPERA(ID) ON DELETE SET NULL,
    DURACION_MINUTOS     NUMBER(3)     DEFAULT 30 NOT NULL,
    CREATED_AT           TIMESTAMP     DEFAULT SYSTIMESTAMP NOT NULL,
    UPDATED_AT           TIMESTAMP     DEFAULT SYSTIMESTAMP NOT NULL
);

CREATE INDEX IDX_HM_MEDICO      ON HORA_MEDICA(MEDICO_ID);
CREATE INDEX IDX_HM_HOSPITAL    ON HORA_MEDICA(HOSPITAL_ID);
CREATE INDEX IDX_HM_DISPONIBLE  ON HORA_MEDICA(DISPONIBLE, FECHA_HORA);
CREATE INDEX IDX_HM_ESPECIALIDAD ON HORA_MEDICA(ESPECIALIDAD);

-- ============================================================
-- TABLA: EVENTO_CANCELACION
-- (Microservicio de Reasignación — Saga coreografía)
-- ============================================================
CREATE TABLE EVENTO_CANCELACION (
    ID              NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    HORA_MEDICA_ID  NUMBER        NOT NULL REFERENCES HORA_MEDICA(ID),
    MOTIVO          VARCHAR2(300),
    PROCESADO       NUMBER(1)     DEFAULT 0 NOT NULL,
    FECHA_EVENTO    TIMESTAMP     DEFAULT SYSTIMESTAMP NOT NULL,
    FECHA_PROCESO   TIMESTAMP
);

-- ============================================================
-- TABLA: ASIGNACION_AUTOMATICA
-- (Registro de asignaciones por algoritmo de prioridad)
-- ============================================================
CREATE TABLE ASIGNACION_AUTOMATICA (
    ID                  NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    PACIENTE_ESPERA_ID  NUMBER        NOT NULL REFERENCES PACIENTE_ESPERA(ID),
    HORA_MEDICA_ID      NUMBER        NOT NULL REFERENCES HORA_MEDICA(ID),
    PRIORIDAD_SCORE     NUMBER(5,2),
    FECHA_ASIGNACION    TIMESTAMP     DEFAULT SYSTIMESTAMP NOT NULL,
    METODO              VARCHAR2(50)  DEFAULT 'AUTOMATICO'
);

CREATE INDEX IDX_AA_PACIENTE ON ASIGNACION_AUTOMATICA(PACIENTE_ESPERA_ID);

-- ============================================================
-- TABLA: ALERTAS_PUBLICAS
-- ============================================================
CREATE TABLE ALERTAS_PUBLICAS (
    ID               NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    TITULO           VARCHAR2(200)  NOT NULL,
    MENSAJE          VARCHAR2(1000) NOT NULL,
    TIPO             VARCHAR2(20)   DEFAULT 'INFO'
                     CONSTRAINT CHK_ALERTA_TIPO CHECK (TIPO IN ('INFO','WARNING','URGENTE')),
    ACTIVA           NUMBER(1)      DEFAULT 1 NOT NULL,
    FECHA_CREACION   TIMESTAMP      DEFAULT SYSTIMESTAMP NOT NULL,
    FECHA_EXPIRACION TIMESTAMP
);

-- ============================================================
-- TABLA: ESPECIALIDADES_HOSPITAL (relación M:N)
-- ============================================================
CREATE TABLE ESPECIALIDADES_HOSPITAL (
    HOSPITAL_ID    NUMBER        NOT NULL REFERENCES HOSPITALES(ID) ON DELETE CASCADE,
    ESPECIALIDAD   VARCHAR2(100) NOT NULL,
    ACTIVA         NUMBER(1)     DEFAULT 1 NOT NULL,
    CONSTRAINT PK_ESP_HOSP PRIMARY KEY (HOSPITAL_ID, ESPECIALIDAD)
);

-- ============================================================
-- PROCEDIMIENTO: calcularPriorityScore
-- Calcula score de prioridad para la cola de espera (SP)
-- ============================================================
CREATE OR REPLACE PROCEDURE calcularPriorityScore(
    p_paciente_id IN NUMBER,
    p_score       OUT NUMBER
) AS
    v_tipo       VARCHAR2(20);
    v_prioridad  VARCHAR2(10);
    v_dias       NUMBER;
    v_base       NUMBER;
    v_tiempo_mult NUMBER;
BEGIN
    SELECT TIPO_ATENCION, PRIORIDAD,
           TRUNC(SYSDATE - TRUNC(FECHA_INGRESO))
    INTO v_tipo, v_prioridad, v_dias
    FROM PACIENTE_ESPERA
    WHERE ID = p_paciente_id;

    -- Score base por tipo
    v_base := CASE v_tipo
        WHEN 'URGENCIA'      THEN 1000
        WHEN 'CIRUGIA'       THEN 700
        WHEN 'PROCEDIMIENTO' THEN 400
        WHEN 'CONSULTA'      THEN 200
        ELSE 100
    END;

    -- Multiplicador por prioridad asignada clínicamente
    v_base := v_base * CASE v_prioridad
        WHEN 'MAXIMA' THEN 4
        WHEN 'ALTA'   THEN 3
        WHEN 'MEDIA'  THEN 2
        WHEN 'BAJA'   THEN 1
        ELSE 1
    END;

    -- Bonus por días en espera (penaliza listas largas)
    v_tiempo_mult := 1 + (v_dias * 0.05);

    p_score := ROUND(v_base * v_tiempo_mult, 2);

EXCEPTION
    WHEN NO_DATA_FOUND THEN
        p_score := 0;
END calcularPriorityScore;
/

-- ============================================================
-- DATOS INICIALES — Hospitales
-- ============================================================
INSERT INTO HOSPITALES (NOMBRE, CIUDAD, REGION, DIRECCION, TELEFONO, EMAIL, TOTAL_CAMAS)
VALUES ('Hospital Regional de Iquique', 'Iquique', 'Tarapacá', 'Av. Héroes de la Concepción 502', '57 2 403000', 'contacto@hri.cl', 350);

INSERT INTO HOSPITALES (NOMBRE, CIUDAD, REGION, DIRECCION, TELEFONO, EMAIL, TOTAL_CAMAS)
VALUES ('Hospital Dr. Juan Noé Crevani', 'Arica', 'Arica y Parinacota', '18 de Septiembre 1000', '58 2 201100', 'contacto@hjnc.cl', 320);

INSERT INTO HOSPITALES (NOMBRE, CIUDAD, REGION, DIRECCION, TELEFONO, EMAIL, TOTAL_CAMAS)
VALUES ('Hospital de Calama Dr. Carlos Cisternas', 'Calama', 'Antofagasta', 'Av. Grau 1000', '55 2 655000', 'info@hcc.cl', 180);

-- Especialidades por hospital
INSERT INTO ESPECIALIDADES_HOSPITAL VALUES (1, 'Cardiología', 1);
INSERT INTO ESPECIALIDADES_HOSPITAL VALUES (1, 'Traumatología', 1);
INSERT INTO ESPECIALIDADES_HOSPITAL VALUES (1, 'Neurología', 1);
INSERT INTO ESPECIALIDADES_HOSPITAL VALUES (2, 'Pediatría', 1);
INSERT INTO ESPECIALIDADES_HOSPITAL VALUES (2, 'Dermatología', 1);
INSERT INTO ESPECIALIDADES_HOSPITAL VALUES (3, 'Gastroenterología', 1);
INSERT INTO ESPECIALIDADES_HOSPITAL VALUES (3, 'Oftalmología', 1);

-- Admin por defecto (password: Admin2026! → bcrypt hash)
INSERT INTO USUARIOS (RUT, NOMBRE, APELLIDO, EMAIL, PASSWORD_HASH, ROL)
VALUES (
    '11111111-1', 'Admin', 'RedNorte', 'admin@rednorte.cl',
    '$2a$10$K8vGfABMr1eIqKJ42LzAIOhfKFYbzNPyivBtGVqDfNaVXAdpHDfcC',
    'ADMIN'
);

-- Alertas iniciales
INSERT INTO ALERTAS_PUBLICAS (TITULO, MENSAJE, TIPO)
VALUES ('Uso obligatorio de mascarilla', 'En todos los establecimientos del Servicio de Salud Red Norte es obligatorio el uso de mascarilla.', 'WARNING');

COMMIT;
