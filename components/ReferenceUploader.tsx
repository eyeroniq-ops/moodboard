import React, { useRef, useState } from 'react';
import { UploadIcon } from './icons/UploadIcon';
import { TrashIcon } from './icons/TrashIcon';

interface ReferenceUploaderProps {
  files: File[];
  onFilesChange: (files: File[]) => void;
  disabled?: boolean;
}

const ReferenceUploader: React.FC<ReferenceUploaderProps> = ({ files, onFilesChange, disabled = false }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const previews = files.map(file => ({ file, url: URL.createObjectURL(file) }));

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    const newFiles = Array.from(event.target.files || []);
    if (newFiles.length) {
      onFilesChange([...files, ...newFiles]);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (disabled) return;
    setIsDragging(false);
    const droppedFiles = Array.from(event.dataTransfer.files || []).filter((f: File) => f.type.startsWith('image/'));
    if (droppedFiles.length) {
      onFilesChange([...files, ...droppedFiles]);
    }
  };
  
  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (disabled) return;
    setIsDragging(true);
  };
  
  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (disabled) return;
    setIsDragging(false);
  };

  const handleAreaClick = () => {
    if (disabled) return;
    fileInputRef.current?.click();
  };

  const removeFile = (fileToRemove: File) => {
    if (disabled) return;
    onFilesChange(files.filter(file => file !== fileToRemove));
  };

  return (
    <div className="flex-grow flex flex-col">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/png, image/jpeg, image/webp"
        className="hidden"
        multiple
        disabled={disabled}
      />
      <div
        onClick={handleAreaClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`w-full h-48 border-2 border-dashed rounded-lg transition-all duration-300 flex items-center justify-center 
          ${disabled ? 'cursor-not-allowed opacity-50 bg-gray-900/30 border-gray-700' : 'cursor-pointer'}
          ${isDragging ? 'border-fuchsia-400 bg-gray-700/50' : 'border-gray-600 hover:border-fuchsia-400 bg-gray-900/30'}`}
      >
        <div className="text-center p-8 text-gray-400">
          <UploadIcon className="mx-auto h-12 w-12 text-gray-500" />
          <p className="mt-2 font-semibold">Haz clic para subir o arrastra y suelta</p>
          <p className="text-sm">Sube logos, colores y referencias de estilo</p>
        </div>
      </div>
      
      {previews.length > 0 && (
        <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
          {previews.map(({ file, url }, index) => (
            <div key={index} className="relative group aspect-square">
              <img src={url} alt={`preview ${index}`} className="w-full h-full object-cover rounded-md" />
              {!disabled && (
                <button 
                  onClick={() => removeFile(file)}
                  className="absolute top-1 right-1 bg-red-600/80 hover:bg-red-600 rounded-full p-1 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label="Remove image"
                >
                  <TrashIcon className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ReferenceUploader;
