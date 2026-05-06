import express from "express";
import fs from "fs";
import path from "path";
import cors from "cors";
import { randomUUID } from "crypto";

const app = express();
app.use(express.json());
app.use(cors());

const informesDir = "C:\\Informes";

// Crear carpeta si no existe
if (!fs.existsSync(informesDir)) {
  fs.mkdirSync(informesDir);
}

// Listar informes guardados
app.get("/reports", (req, res) => {
  try {
    const files = fs.readdirSync(informesDir);
    const reports = files
      .filter(f => f.endsWith(".json"))
      .map(f => {
        const content = fs.readFileSync(path.join(informesDir, f), "utf-8");
        const json = JSON.parse(content);
        // 👇 devolvemos el contenido + nombre real del archivo
        return { ...json, __filename: f };
      });
    res.json(reports);
  } catch (err) {
    res.status(500).json({ error: "Error leyendo informes" });
  }
});

// Guardar informe con UUID
app.post("/reports", (req, res) => {
  try {
    const report = req.body;
    const uuid = randomUUID();
    const safeName = report.nombre?.replace(/\s+/g, "_") || "informe";
    const filename = path.join(informesDir, `${safeName}_${uuid}.json`);

    fs.writeFileSync(filename, JSON.stringify(report, null, 2));
    res.status(201).json({ message: "Informe guardado en carpeta", filename });
  } catch (err) {
    res.status(500).json({ error: "Error guardando informe" });
  }
});

// Eliminar informe por nombre de archivo
app.delete("/reports/:filename", (req, res) => {
  try {
    const { filename } = req.params;
    const filePath = path.join(informesDir, filename);

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      res.json({ message: "Informe eliminado correctamente" });
    } else {
      res.status(404).json({ error: "Archivo no encontrado" });
    }
  } catch (err) {
    res.status(500).json({ error: "Error eliminando informe" });
  }
});

app.listen(4000, () => console.log("Servidor corriendo en http://localhost:4000"));