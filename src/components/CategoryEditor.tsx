import { useReportStore } from '../state/useReportStore';
import type { Category } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { useState } from 'react';

export default function CategoryEditor() {
  const { report, setReport, updateStats, removeCategory, updateCategory } = useReportStore();
  const [newCat, setNewCat] = useState<Category>({
    id: uuidv4(),
    nombre: '',
    nivel: 'Media',
    eventos: 1,
    detalle: '',
    recomendaciones: [],
  });

  // Estado para edición
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editCat, setEditCat] = useState<Partial<Category>>({});

  const addCategory = () => {
    const updated = [...report.categorias, newCat];
    setReport({ ...report, categorias: updated });
    updateStats();
    setNewCat({
      id: uuidv4(),
      nombre: '',
      nivel: 'Media',
      eventos: 1,
      detalle: '',
      recomendaciones: [],
    });
  };

  const saveEdit = (id: string) => {
    updateCategory(id, editCat);
    updateStats();
    setEditingId(null);
    setEditCat({});
  };

  return (
    <div className="p-4 space-y-2">
      <h2 className="text-xl font-bold">Añadir Categoría</h2>
      <input
        type="text"
        placeholder="Nombre"
        value={newCat.nombre}
        onChange={(e) => setNewCat({ ...newCat, nombre: e.target.value })}
        className="input"
      />
      <select
        value={newCat.nivel}
        onChange={(e) =>
          setNewCat({ ...newCat, nivel: e.target.value as Category['nivel'] })
        }
        className="input"
      >
        <option value="Alta">Alta</option>
        <option value="Media">Media</option>
        <option value="Baja">Baja</option>
      </select>
      <input
        type="number"
        placeholder="Eventos"
        value={newCat.eventos}
        onChange={(e) =>
          setNewCat({ ...newCat, eventos: parseInt(e.target.value) })
        }
        className="input"
      />
      <textarea
        placeholder="Detalle"
        value={newCat.detalle}
        onChange={(e) => setNewCat({ ...newCat, detalle: e.target.value })}
        className="input"
      />
      <button onClick={addCategory} className="btn">
        Agregar
      </button>

      {/* Lista de categorías existentes */}
      <h3 className="text-lg font-semibold mt-4">Categorías existentes</h3>
      <ul className="space-y-2">
        {report.categorias.map((cat) => (
          <li key={cat.id} className="border p-2 rounded">
            {editingId === cat.id ? (
              <div className="space-y-2">
                <input
                  type="text"
                  value={editCat.nombre ?? cat.nombre}
                  onChange={(e) => setEditCat({ ...editCat, nombre: e.target.value })}
                  className="input"
                />
                <select
                  value={editCat.nivel ?? cat.nivel}
                  onChange={(e) =>
                    setEditCat({ ...editCat, nivel: e.target.value as Category['nivel'] })
                  }
                  className="input"
                >
                  <option value="Alta">Alta</option>
                  <option value="Media">Media</option>
                  <option value="Baja">Baja</option>
                </select>
                <input
                  type="number"
                  value={editCat.eventos ?? cat.eventos}
                  onChange={(e) =>
                    setEditCat({ ...editCat, eventos: parseInt(e.target.value) })
                  }
                  className="input"
                />
                <textarea
                  value={editCat.detalle ?? cat.detalle}
                  onChange={(e) => setEditCat({ ...editCat, detalle: e.target.value })}
                  className="input"
                />
                <div className="space-x-2">
                  <button
                    className="btn bg-green-600 hover:bg-green-700"
                    onClick={() => saveEdit(cat.id)}
                  >
                    Guardar
                  </button>
                  <button
                    className="btn bg-gray-500 hover:bg-gray-600"
                    onClick={() => setEditingId(null)}
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex justify-between items-center">
                <div>
                  <strong>{cat.nombre}</strong> ({cat.nivel}) – {cat.eventos} eventos
                  <p>{cat.detalle}</p>
                </div>
                <div className="space-x-2">
                  <button
                    className="btn bg-yellow-500 hover:bg-yellow-600"
                    onClick={() => {
                      setEditingId(cat.id);
                      setEditCat(cat);
                    }}
                  >
                    Editar
                  </button>
                  <button
                    className="btn bg-red-600 hover:bg-red-700"
                    onClick={() => {
                      removeCategory(cat.id);
                      updateStats();
                    }}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}