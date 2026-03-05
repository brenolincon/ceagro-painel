import { useCallback } from "react";
import { useDropzone } from "react-dropzone";

interface Props {
  onFiles: (files: File[]) => void;
}

export default function ImageUploader({ onFiles }: Props) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      onFiles(acceptedFiles);
    },
    [onFiles],
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, // 👈 faltava isso
    accept: {
      "image/*": [],
    },
  });

  return (
    <div
      {...getRootProps()}
      className="border-2 border-dashed p-10 text-center rounded cursor-pointer bg-gray-50"
    >
      <input {...getInputProps()} />

      {isDragActive ? (
        <p>Solte as imagens aqui...</p>
      ) : (
        <p>Arraste imagens ou clique para selecionar</p>
      )}
    </div>
  );
}
