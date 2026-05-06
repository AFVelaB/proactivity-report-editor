import { useState, useEffect } from "react";
import { useReportStore } from "../state/useReportStore";
import type { Report } from "../types";

export default function ReportsManager() {
  const { setReport } = useReportStore();
  const [reports, setReports] = useState<(Report & { __filename?: string })[]>([]);

  // Cargar informes desde el backend
  const fetchReports = () => {
    fetch("http://localhost:4000/reports")
      .then(res => res.json())
      .then(data => setReports(data))
      .catch(() => setReports([]));
  };

  useEffect(() => {
    fetchReports();
  }, []);

  // Cargar un informe en el store
  const loadReport = (rep: Report) => {
    setReport(rep);
    alert("📂 Informe cargado en el editor/preview");
  };

  // Eliminar un informe del backend
  const deleteReport = async (filename?: string) => {
    if (!filename) return;
    if (!window.confirm("¿Seguro que quieres eliminar este informe?")) return;
    try {
      const res = await fetch(
        `http://localhost:4000/reports/${encodeURIComponent(filename)}`,
        { method: "DELETE" }
      );
      if (res.ok) fetchReports();
    } catch {
      console.error("Error eliminando informe");
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md space-y-4">
      <h2 className="text-lg font-semibold text-gray-700 border-b pb-2">
        📂 Informes Guardados
      </h2>

      {reports.length === 0 ? (
        <p className="text-sm text-gray-500">No hay informes guardados</p>
      ) : (
        <ul className="space-y-2">
          {reports.map((rep, i) => (
            <li
              key={i}
              className="p-3 bg-gray-50 rounded-md shadow-sm flex justify-between items-center"
            >
              <span className="text-sm text-gray-700">
                {rep.nombre || "Sin nombre"} –{" "}
                {rep.fecha_creacion || "Sin fecha"} – {rep.id_reporte}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => loadReport(rep)}
                  className="px-3 py-1 bg-green-600 text-white text-xs rounded-md hover:bg-green-700"
                >
                  Cargar
                </button>
                <button
                  onClick={() => deleteReport(rep.__filename)}
                  className="px-3 py-1 bg-red-600 text-white text-xs rounded-md hover:bg-red-700"
                >
                  Borrar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}