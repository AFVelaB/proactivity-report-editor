import { useReportStore } from '../state/useReportStore';
import DOMPurify from 'dompurify';

export default function PanelPreview() {
  const { report, updateField } = useReportStore();
  const safeResumen = DOMPurify.sanitize(report.resumen_ejecutivo);
  const fechaGeneracion = new Date().toLocaleString('es-CO', { timeZone: 'UTC' });

  // Guardar informe en el backend (que escribe en C:\Informes)
  const saveToFolder = async () => {
    try {
      await fetch("http://localhost:4000/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(report),
      });
      alert("✅ Informe guardado en C:\\Informes");
    } catch (err) {
      alert("❌ Error al guardar el informe en la carpeta");
    }
  };

  const exportToPDF = () => {
    const element = document.getElementById('preview');
    if (!element) return;

    const noPrintElements = element.querySelectorAll('.no-print');
    noPrintElements.forEach(el => (el as HTMLElement).style.display = 'none');

    import('html2pdf.js').then((html2pdf) => {
      const uniqueId = crypto.randomUUID(); // 👈 genera un UUID único
      const baseName = report.id_reporte || "informe";

      html2pdf.default()
        .set({
          margin: 10,
          filename: `${baseName}_${uniqueId}.pdf`, // 👈 nombre dinámico
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { scale: 2 },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        })
        .from(element)
        .save()
        .then(() => {
          noPrintElements.forEach(el => (el as HTMLElement).style.display = '');
          saveToFolder(); // Guardar también en carpeta
        });
    });
  };

  const exportToJSON = () => {
    const dataStr = JSON.stringify(report, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `${report.id_reporte || "informe"}.json`;
    link.click();

    URL.revokeObjectURL(url);

    saveToFolder(); // Guardar también en carpeta
  };

  const importFromJSON = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target?.result as string);

        // Recorremos las claves y actualizamos el store
        (Object.keys(json) as (keyof typeof report)[]).forEach((key) => {
          updateField(key, json[key]);
        });

        alert("✅ Informe cargado correctamente desde JSON");
      } catch (err) {
        alert("❌ Error al leer el archivo JSON");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="p-6 bg-gray-50 rounded-lg shadow-md space-y-6" id="preview">
      {/* Título corporativo fijo */}
      <h1 className="text-2xl font-bold text-gray-800 text-center mb-4">
        Informe de Telemetría
      </h1>

      {/* Información general */}
      <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
        <p><strong>Nombre:</strong> {report.nombre}</p>
        <p><strong>Cliente:</strong> {report.cliente}</p>
        <p><strong>Fecha:</strong> {report.fecha_creacion}</p>
        <p><strong>IP:</strong> {report.ip}</p>
        <p><strong>Ubicación:</strong> {report.ubicacion}</p>
        <p><strong>Usuario:</strong> {report.usuario}</p>
        <p><strong>Versión del agente:</strong> {report.version_agente}</p>
        <p><strong>Sistema operativo:</strong> {report.so_version}</p>
        <p><strong>Navegador:</strong> {report.navegador_version}</p>
      </div>

      {/* Resumen Ejecutivo */}
      <section>
        <h2 className="text-lg font-semibold text-gray-700 mb-2">Resumen Ejecutivo</h2>
        <div
          className="prose max-w-none text-gray-600 bg-white p-4 rounded-md shadow-sm"
          dangerouslySetInnerHTML={{ __html: safeResumen }}
        />
      </section>

      {/* Estadísticas */}
      <section>
        <h2 className="text-lg font-semibold text-gray-700 mb-2">Estadísticas</h2>
        <ul className="list-disc list-inside text-sm text-gray-700 bg-white p-4 rounded-md shadow-sm">
          <li>Eventos detectados: {report.estadisticas.eventos_detectados}</li>
          <li>Categorías: {report.estadisticas.categorias}</li>
          <li>Sistemas analizados: {report.estadisticas.sistemas_analizados}</li>
        </ul>
      </section>

      {/* Categorías */}
      <section>
        <h2 className="text-lg font-semibold text-gray-700 mb-2">Categorías</h2>
        <ul className="space-y-3">
          {report.categorias.map((cat) => (
            <li key={cat.id} className="p-4 bg-white rounded-md shadow-sm">
              <strong className="text-gray-800">{cat.nombre}</strong> ({cat.nivel}) – {cat.eventos} eventos
              <p className="text-sm text-gray-600 mt-1">{cat.detalle}</p>
              <ul className="list-disc list-inside text-sm text-gray-600 mt-2">
                {cat.recomendaciones.map((rec, i) => (
                  <li key={i}>• {rec}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      {/* Conclusión / Recomendaciones Generales */}
      {report.recomendaciones_generales && (
        <section>
          <h2 className="text-lg font-semibold text-gray-700 mb-2">
            Conclusión / Recomendaciones Generales
          </h2>
          <p className="text-sm text-gray-600 bg-white p-4 rounded-md shadow-sm">
            {report.recomendaciones_generales}
          </p>
        </section>
      )}

      {/* Botones de exportar/importar (solo pantalla) */}
      <div className="flex justify-end space-x-2 no-print">
        <button
          onClick={exportToPDF}
          className="px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition"
        >
          Exportar a PDF
        </button>
        <button
          onClick={exportToJSON}
          className="px-4 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 transition"
        >
          Exportar a JSON
        </button>
        <label className="px-4 py-2 bg-purple-600 text-white text-sm rounded-md hover:bg-purple-700 transition cursor-pointer">
          Importar JSON
          <input
            type="file"
            accept="application/json"
            onChange={importFromJSON}
            className="hidden"
          />
        </label>
      </div>

      {/* Pie de página */}
      <footer className="text-xs text-gray-500 text-center mt-6 border-t pt-4 italic">
        ------------------------------------------------------------ <br />
        Informe de Telemetría {report.version_informe || 'v1.0'} | Generado: {fechaGeneracion} <br />
        Analista responsable: {report.analista_responsable || '[Sin asignar]'} | ID de reporte: {report.id_reporte || report.id}
      </footer>
    </div>
  );
}