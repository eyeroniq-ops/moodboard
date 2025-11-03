import React from 'react';

interface ResultDisplayProps {
  editedImage: string | null;
  isLoading: boolean;
  error: string | null;
  onTryAnother: () => void;
}

const LoadingState: React.FC = () => (
  <div className="flex flex-col items-center justify-center text-center">
    <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-400"></div>
    <p className="mt-4 text-lg font-semibold text-indigo-300">Generating your image...</p>
    <p className="text-sm text-gray-400">This may take a moment. The AI is hard at work!</p>
  </div>
);

const EmptyState: React.FC = () => (
   <div className="flex items-center justify-center text-center text-gray-500">
    <p>Your edited image will appear here.</p>
  </div>
);

const ErrorState: React.FC<{ message: string; onTryAgain: () => void }> = ({ message, onTryAgain }) => (
  <div className="flex flex-col items-center justify-center text-center bg-red-900/20 border border-red-500 rounded-lg p-6">
    <svg className="w-12 h-12 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
    <p className="mt-4 text-lg font-semibold text-red-300">An Error Occurred</p>
    <p className="text-sm text-red-400 mt-1">{message}</p>
     <button
        onClick={onTryAgain}
        className="mt-4 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md transition-colors"
      >
        Try Another Image
      </button>
  </div>
);

const ResultDisplay: React.FC<ResultDisplayProps> = ({ editedImage, isLoading, error, onTryAnother }) => {
  return (
    <div className="w-full h-full min-h-[300px] bg-gray-900/30 border-2 border-gray-700 rounded-lg flex items-center justify-center p-4">
      {isLoading ? (
        <LoadingState />
      ) : error ? (
        <ErrorState message={error} onTryAgain={onTryAnother} />
      ) : editedImage ? (
        <div className="w-full h-full flex flex-col items-center">
          <img 
            src={editedImage} 
            alt="Generated result" 
            className="max-w-full max-h-full object-contain rounded-md" 
          />
           <button
            onClick={onTryAnother}
            className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md transition-colors"
          >
            Start Over
          </button>
        </div>
      ) : (
        <EmptyState />
      )}
    </div>
  );
};

export default ResultDisplay;
