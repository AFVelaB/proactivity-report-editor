import { create } from 'zustand';
import type { Report, Category } from '../types';

function generarIdReporte(): string {
  const fecha = new Date();
  const año = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const dia = String(fecha.getDate()).padStart(2, '0');
  return `TLM-${año}${mes}${dia}-01`;
}

type ReportStore = {
  report: Report;
  setReport: (r: Report) => void;
  updateField: (field: keyof Report, value: any) => void;
  updateStats: () => void;
  removeCategory: (id: string) => void;
  updateCategory: (id: string, updatedCat: Partial<Category>) => void;
};

export const useReportStore = create<ReportStore>((set) => ({
  report: {
    id: 'temp',
    nombre: '',
    cliente: '',
    fecha_creacion: new Date().toISOString().split('T')[0],
    version_agente: '',
    so_version: '',
    navegador_version: '',
    ip: '',
    ubicacion: '',
    usuario: '',
    resumen_ejecutivo: '',
    estadisticas: {
      eventos_detectados: 0,
      categorias: 0,
      sistemas_analizados: 0,
    },
    categorias: [],
    recomendaciones_generales: '',
    id_reporte: generarIdReporte(),
    analista_responsable: '',
    version_informe: 'v1.0',
  },

  setReport: (r) => set({ report: r }),

  updateField: (field, value) =>
    set((state) => ({ report: { ...state.report, [field]: value } })),

  updateStats: () =>
    set((state) => {
      const eventos_detectados = state.report.categorias.reduce(
        (sum, cat) => sum + cat.eventos,
        0
      );
      const categorias = state.report.categorias.length;
      const sistemas_analizados = categorias > 0 ? categorias : 0;

      return {
        report: {
          ...state.report,
          estadisticas: { eventos_detectados, categorias, sistemas_analizados },
        },
      };
    }),

  removeCategory: (id) =>
    set((state) => {
      const updated = state.report.categorias.filter((cat) => cat.id !== id);
      return { report: { ...state.report, categorias: updated } };
    }),

  updateCategory: (id, updatedCat) =>
    set((state) => {
      const updated = state.report.categorias.map((cat) =>
        cat.id === id ? { ...cat, ...updatedCat } : cat
      );
      return { report: { ...state.report, categorias: updated } };
    }),
}));