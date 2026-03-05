import { useState } from "react";
import { getScanners } from "../utils/scannerStorage";
import type { ScannerItem } from "../utils/scannerStorage";

export default function Scanners() {
  const [scanners] = useState<ScannerItem[]>(() => getScanners());

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Scanners</h1>

      <div className="grid grid-cols-4 gap-6">
        {scanners.map((scanner) => (
          <div key={scanner.id} className="border rounded shadow p-3 bg-white">
            <img
              src={scanner.preview}
              className="w-full h-40 object-cover rounded"
            />

            <h3 className="mt-2 font-semibold">{scanner.nome}</h3>

            <div className="flex gap-2 mt-3">
              <a
                href={scanner.pdfUrl}
                target="_blank"
                className="bg-blue-600 text-white px-3 py-1 rounded"
              >
                Abrir
              </a>

              <a
                href={scanner.pdfUrl}
                download
                className="bg-green-600 text-white px-3 py-1 rounded"
              >
                Baixar
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
