import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { PDFDocument } from "pdf-lib";
import { saveScanner } from "../utils/scannerStorage";
import { useNavigate } from "react-router-dom";

interface ImageItem {
  file: File;
  preview: string;
}

export default function NewScanner() {
  const navigate = useNavigate();
  const [images, setImages] = useState<ImageItem[]>([]);

  const onDrop = (acceptedFiles: File[]) => {
    const newImages = acceptedFiles.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    setImages((prev) => [...prev, ...newImages]);
  };

  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      "image/*": [],
    },
    onDrop,
  });

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const clearImages = () => {
    setImages([]);
  };

  const gerarPDF = async () => {
    if (images.length === 0) return;

    const pdfDoc = await PDFDocument.create();

    for (const img of images) {
      const bytes = await img.file.arrayBuffer();

      let embeddedImage;

      if (img.file.type === "image/png") {
        embeddedImage = await pdfDoc.embedPng(bytes);
      } else {
        embeddedImage = await pdfDoc.embedJpg(bytes);
      }

      const page = pdfDoc.addPage([embeddedImage.width, embeddedImage.height]);

      page.drawImage(embeddedImage, {
        x: 0,
        y: 0,
        width: embeddedImage.width,
        height: embeddedImage.height,
      });
    }

    const pdfBytes = await pdfDoc.save();

    const blob = new Blob([new Uint8Array(pdfBytes)], {
      type: "application/pdf",
    });

    const pdfUrl = URL.createObjectURL(blob);

    const scanner = {
      id: Date.now().toString(),
      nome: "Documento",
      pdfUrl,
      preview: images[0].preview,
      data: new Date().toISOString(),
    };

    saveScanner(scanner);

    navigate("/scanners");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Novo Scanner</h1>

      {/* INPUT NOME DOCUMENTO */}

      <input
        type="text"
        placeholder="Nome do documento"
        className="border p-2 w-full mb-4 rounded"
      />

      {/* DROPZONE */}

      <div
        {...getRootProps()}
        className="border-2 border-dashed p-10 text-center mb-6 rounded cursor-pointer"
      >
        <input {...getInputProps()} />
        Arraste imagens ou clique para selecionar
      </div>

      {/* PREVIEW DAS IMAGENS */}

      <div className="grid grid-cols-4 gap-4">
        {images.map((img, index) => (
          <div key={index} className="border rounded p-2 relative">
            <img
              src={img.preview}
              className="w-full h-40 object-cover rounded"
            />

            <button
              onClick={() => removeImage(index)}
              className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 text-sm rounded"
            >
              remover
            </button>
          </div>
        ))}
      </div>

      {/* BOTÕES PRINCIPAIS */}

      {images.length > 0 && (
        <div className="mt-6 flex gap-3">
          <button
            onClick={gerarPDF}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Gerar PDF
          </button>

          <button
            onClick={clearImages}
            className="bg-gray-500 text-white px-4 py-2 rounded"
          >
            Limpar
          </button>
        </div>
      )}
    </div>
  );
}
