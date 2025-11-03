import React from 'react';

interface MoodboardDisplayProps {
  imageUrl: string | null;
  isLoading: boolean;
  loadingMessage: string;
  error: string | null;
  onStartOver: () => void;
  onRegenerate: () => void;
}

const LoadingState: React.FC<{ message: string }> = ({ message }) => (
  <div className="flex h-full flex-col items-center justify-center text-center">
    <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-fuchsia-400"></div>
    <p className="mt-4 text-lg font-semibold text-fuchsia-300">Generando tu Moodboard...</p>
    <p className="text-sm text-gray-400">{message}</p>
  </div>
);

const EmptyState: React.FC = () => (
   <div className="flex h-full items-center justify-center text-center text-gray-500">
    <p>Tu moodboard visual generado por IA aparecerá aquí.</p>
  </div>
);

const ErrorState: React.FC<{ message: string; onTryAgain: () => void }> = ({ message, onTryAgain }) => (
  <div className="flex h-full flex-col items-center justify-center text-center bg-red-900/20 border border-red-500 rounded-lg p-6">
    <svg className="w-12 h-12 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
    <p className="mt-4 text-lg font-semibold text-red-300">Ocurrió un Error</p>
    <p className="text-sm text-red-400 mt-1">{message}</p>
     <button
        onClick={onTryAgain}
        className="mt-4 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md transition-colors"
      >
        Empezar de Nuevo
      </button>
  </div>
);

const MoodboardDisplay: React.FC<MoodboardDisplayProps> = ({ imageUrl, isLoading, loadingMessage, error, onStartOver, onRegenerate }) => {
  if (isLoading) return <LoadingState message={loadingMessage} />;
  if (error) return <ErrorState message={error} onTryAgain={onStartOver} />;
  if (!imageUrl) return <EmptyState />;

  return (
    <div className="h-full flex flex-col items-center justify-center gap-4">
      <div className="flex-grow w-full h-full min-h-0 flex items-center justify-center">
        <img 
          src={imageUrl} 
          alt="Generated AI Moodboard" 
          className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
        />
      </div>
      <div className="flex-shrink-0 flex items-center gap-4">
        <button
          onClick={onRegenerate}
          className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-6 rounded-md transition-colors border border-gray-500"
        >
          Volver a Generar
        </button>
        <button
          onClick={onStartOver}
          className="bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-bold py-2 px-6 rounded-md transition-colors"
        >
          Empezar de Nuevo
        </button>
      </div>
    </div>
  );
};

export default MoodboardDisplay;
