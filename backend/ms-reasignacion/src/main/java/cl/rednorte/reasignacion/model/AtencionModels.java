package cl.rednorte.reasignacion.model;

public abstract class AtencionBase {
    public abstract String getTipo();
    public abstract int getPrioridadScore();
    public abstract int getDuracionMinutos();
}

// ============================================================

package cl.rednorte.reasignacion.model;

public class UrgenciaAtencion extends AtencionBase {
    @Override public String getTipo()           { return "URGENCIA"; }
    @Override public int getPrioridadScore()    { return 1000; } // Prioridad MÁXIMA
    @Override public int getDuracionMinutos()   { return 20; }
}

package cl.rednorte.reasignacion.model;

public class CirugiaAtencion extends AtencionBase {
    @Override public String getTipo()           { return "CIRUGIA"; }
    @Override public int getPrioridadScore()    { return 700; }
    @Override public int getDuracionMinutos()   { return 120; }
}

package cl.rednorte.reasignacion.model;

public class ProcedimientoAtencion extends AtencionBase {
    @Override public String getTipo()           { return "PROCEDIMIENTO"; }
    @Override public int getPrioridadScore()    { return 400; }
    @Override public int getDuracionMinutos()   { return 60; }
}

package cl.rednorte.reasignacion.model;

public class ConsultaMedica extends AtencionBase {
    @Override public String getTipo()           { return "CONSULTA"; }
    @Override public int getPrioridadScore()    { return 200; }
    @Override public int getDuracionMinutos()   { return 30; }
}
