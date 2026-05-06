import { useReportStore } from '../state/useReportStore';
export default function PanelEditor() {
  const { report, updateField } = useReportStore();

  const inputStyle =
    "w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm " +
    "focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50";

  const sectionStyle = "bg-white p-6 rounded-lg shadow border space-y-4";
  const sectionTitle = "text-xl font-bold text-gray-800 mb-4";

  return (
    <div className="p-6 space-y-8">
      {/* Información General */}
      <section className={sectionStyle}>
        <h2 className={sectionTitle}>Información General</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Nombre del informe"
            value={report.nombre}
            onChange={(e) => updateField("nombre", e.target.value)}
            className={inputStyle}
          />
          <input
            type="text"
            placeholder="Cliente"
            value={report.cliente}
            onChange={(e) => updateField("cliente", e.target.value)}
            className={inputStyle}
          />
          <input
            type="date"
            value={report.fecha_creacion}
            onChange={(e) => updateField("fecha_creacion", e.target.value)}
            className={inputStyle}
          />
        </div>
      </section>

      {/* Datos Técnicos */}
      <section className={sectionStyle}>
        <h2 className={sectionTitle}>Datos Técnicos</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Versión del agente"
            value={report.version_agente || ""}
            onChange={(e) => updateField("version_agente", e.target.value)}
            className={inputStyle}
          />
          <input
            type="text"
            placeholder="Sistema operativo"
            value={report.so_version || ""}
            onChange={(e) => updateField("so_version", e.target.value)}
            className={inputStyle}
          />
          <input
            type="text"
            placeholder="Navegador"
            value={report.navegador_version || ""}
            onChange={(e) => updateField("navegador_version", e.target.value)}
            className={inputStyle}
          />
        </div>
      </section>

      {/* Extras */}
      <section className={sectionStyle}>
        <h2 className={sectionTitle}>Extras</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Dirección IP"
            value={report.ip || ""}
            onChange={(e) => updateField("ip", e.target.value)}
            className={inputStyle}
          />
          <input
            type="text"
            placeholder="Ubicación"
            value={report.ubicacion || ""}
            onChange={(e) => updateField("ubicacion", e.target.value)}
            className={inputStyle}
          />
          <input
            type="text"
            placeholder="Usuario"
            value={report.usuario || ""}
            onChange={(e) => updateField("usuario", e.target.value)}
            className={inputStyle}
          />
        </div>
      </section>

      {/* Resumen Ejecutivo */}
      <section className={sectionStyle}>
        <h2 className={sectionTitle}>Resumen Ejecutivo</h2>
        <textarea
          placeholder="Escribe aquí el resumen ejecutivo del informe"
          value={report.resumen_ejecutivo || ""}
          onChange={(e) => updateField("resumen_ejecutivo", e.target.value)}
          className={`${inputStyle} h-32 resize-none`}
        />
      </section>

      {/* Conclusión / Recomendaciones Generales */}
      <section className={sectionStyle}>
        <h2 className={sectionTitle}>Conclusión / Recomendaciones Generales</h2>
        <textarea
          placeholder="Escribe aquí las recomendaciones generales del informe"
          value={report.recomendaciones_generales || ""}
          onChange={(e) => updateField("recomendaciones_generales", e.target.value)}
          className={`${inputStyle} h-24 resize-none`}
        />
      </section>

      {/* Pie de página */}
      <section className={sectionStyle}>
        <h2 className={sectionTitle}>Pie de página</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Versión del informe (ej: v1.2)"
            value={report.version_informe || ""}
            onChange={(e) => updateField("version_informe", e.target.value)}
            className={inputStyle}
          />
          <input
            type="text"
            placeholder="Analista responsable"
            value={report.analista_responsable || ""}
            onChange={(e) => updateField("analista_responsable", e.target.value)}
            className={inputStyle}
          />
          <input
            type="text"
            placeholder="ID de reporte (ej: TLM-2025-1106-01)"
            value={report.id_reporte || ""}
            onChange={(e) => updateField("id_reporte", e.target.value)}
            className={inputStyle}
          />
        </div>
      </section>
    </div>
  );
}