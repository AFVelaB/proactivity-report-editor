export type Category = {
  id: string;
  nombre: string;
  nivel: 'Alta' | 'Media' | 'Baja';
  eventos: number;
  detalle: string;
  recomendaciones: string[];
};

export type Report = {
  id: string;
  nombre: string;
  cliente: string;
  fecha_creacion: string;
  version_agente?: string;
  so_version?: string;
  navegador_version?: string;
  ip?: string;
  ubicacion?: string;
  usuario?: string;
  resumen_ejecutivo: string;
  estadisticas: {
    eventos_detectados: number;
    categorias: number;
    sistemas_analizados: number;
  };
  categorias: Category[];

  recomendaciones_generales?: string;

  // 👇 Campos para pie de página
  id_reporte: string;
  analista_responsable: string;
  version_informe: string;
};