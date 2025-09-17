import React from 'react';
import { Spinner } from './Spinner';
import { DownloadIcon, RefreshIcon, StarIcon } from './IconComponents';

interface ResultDisplayProps {
  imageSrc: string | null;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  onSetAsMain: () => void;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ imageSrc, loading, error, onRetry, onSetAsMain }) => {
  return (
    <div className="mt-8 w-full flex flex-col h-full">
      <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">Generated Image</h2>
      <div className="relative w-full aspect-square bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300 overflow-hidden">
        {loading && (
          <div className="text-center">
            <Spinner />
            <p className="mt-4 text-gray-600 font-medium">Generating your virtual try-on...</p>
            <p className="mt-2 text-sm text-gray-500">This may take a moment. Please wait.</p>
          </div>
        )}
        {error && !loading && (
          <div className="text-center p-4">
            <p className="text-red-600 font-semibold">Generation Failed</p>
            <p className="mt-2 text-sm text-red-500">{error}</p>
          </div>
        )}
        {!loading && imageSrc && (
          <>
            <img src={imageSrc} alt="Generated virtual try-on" className="object-contain h-full w-full" />
          </>
        )}
        {!loading && !imageSrc && !error && (
            <div className="text-center text-gray-500">
                <p>Your generated image will appear here.</p>
            </div>
        )}
      </div>

      {imageSrc && !loading && (
        <div className="grid grid-cols-3 gap-3 mt-4">
            <a
              href={imageSrc}
              download="virtual-try-on.png"
              className="flex items-center justify-center bg-gray-600 text-white font-bold py-2 px-4 rounded-lg shadow-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-transform transform hover:scale-105"
            >
              <DownloadIcon />
              <span>Download</span>
            </a>
            <button
              onClick={onSetAsMain}
              className="flex items-center justify-center bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-105"
            >
              <StarIcon />
              <span>Set as Main</span>
            </button>
            <button
                onClick={onRetry}
                className="flex items-center justify-center bg-red-600 text-white font-bold py-2 px-4 rounded-lg shadow-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-transform transform hover:scale-105"
            >
                <RefreshIcon />
                <span>Retry</span>
            </button>
        </div>
      )}
    </div>
  );
};