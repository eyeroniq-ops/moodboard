import React, { useRef } from 'react';
import { UploadIcon } from './icons/UploadIcon';

interface ImageUploaderProps {
  onImageChange: (file: File | null) => void;
  previewUrl: string | null;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageChange, previewUrl }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    onImageChange(file);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const file = event.dataTransfer.files?.[0] || null;
    if (file && file.type.startsWith('image/')) {
      onImageChange(file);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };
  
  const handleAreaClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex-grow flex flex-col">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/png, image/jpeg, image/webp"
        className="hidden"
      />
      <div
        onClick={handleAreaClick}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className={`w-full flex-grow border-2 border-dashed rounded-lg transition-all duration-300 flex items-center justify-center cursor-pointer
          ${previewUrl ? 'border-indigo-500' : 'border-gray-600 hover:border-indigo-400 bg-gray-900/30'}`}
      >
        {previewUrl ? (
          <div className="relative w-full h-full p-2">
            <img 
              src={previewUrl} 
              alt="Image preview" 
              className="max-w-full max-h-full w-full h-full object-contain rounded-md" 
            />
          </div>
        ) : (
          <div className="text-center p-8 text-gray-400">
            <UploadIcon className="mx-auto h-12 w-12 text-gray-500" />
            <p className="mt-2 font-semibold">Click to upload or drag & drop</p>
            <p className="text-sm">PNG, JPG, or WEBP</p>
          </div>
        )}
      </div>
      {previewUrl && (
         <button
            onClick={() => {
              if (fileInputRef.current) fileInputRef.current.value = '';
              onImageChange(null);
            }}
            className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md transition-colors"
          >
            Remove Image
          </button>
      )}
    </div>
  );
};

export default ImageUploader;
