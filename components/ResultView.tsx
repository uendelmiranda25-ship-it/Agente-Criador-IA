
import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { SpinnerIcon, CopyIcon, CheckIcon, UploadIcon, ErrorIcon } from './Icons';

interface ResultViewProps {
  imageUrl: string | null;
  isLoading: boolean;
  prompt: string | null;
  error: string | null;
  onReset: () => void;
  language: Language;
}

const ResultView: React.FC<ResultViewProps> = ({
  imageUrl,
  isLoading,
  prompt,
  error,
  onReset,
  language,
}) => {
  const [hasCopied, setHasCopied] = useState(false);

  const handleCopy = () => {
    if (prompt) {
      navigator.clipboard.writeText(prompt);
      setHasCopied(true);
    }
  };

  useEffect(() => {
    if (hasCopied) {
      const timer = setTimeout(() => setHasCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [hasCopied]);

  const titleText = language === 'pt' ? 'Prompt Detalhado Baseado na Imagem Enviada:' : 'Detailed Prompt Based on the Uploaded Image:';
  const buttonText = language === 'pt' ? '🔁 Enviar outra imagem' : '🔁 Upload another image';
  const copyButtonText = language === 'pt' ? (hasCopied ? 'Copiado!' : 'Copiar Prompt') : (hasCopied ? 'Copied!' : 'Copy Prompt');
  const newUploadButtonText = language === 'pt' ? 'Subir outra imagem' : 'Upload another image';
  const loadingText = language === 'pt' ? 'Analisando sua imagem...' : 'Analyzing your image...';

  return (
    <div className="w-full animate-fade-in grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <div className="w-full space-y-4 sticky top-8">
        {imageUrl && (
          <img
            src={imageUrl}
            alt="Reference"
            className="rounded-3xl shadow-2xl w-full object-cover aspect-square border-4 border-white"
          />
        )}
        <button
          onClick={onReset}
          className="w-full flex items-center justify-center gap-3 px-6 py-3 bg-gray-700 text-white font-semibold rounded-2xl shadow-lg hover:bg-gray-800 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-gray-300"
        >
          <UploadIcon className="w-5 h-5" />
          <span>{buttonText}</span>
        </button>
      </div>

      <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-2xl border border-gray-100 min-h-[20rem] flex flex-col">
        {isLoading && (
          <div className="flex flex-col items-center justify-center text-center flex-grow">
            <SpinnerIcon className="w-12 h-12 text-blue-600" />
            <p className="mt-4 text-lg font-semibold text-gray-700">{loadingText}</p>
            <p className="text-gray-500">Isso pode levar alguns segundos.</p>
          </div>
        )}
        {error && (
          <div className="flex flex-col items-center justify-center text-center flex-grow text-red-600">
            <ErrorIcon className="w-12 h-12" />
            <p className="mt-4 text-lg font-semibold">Ocorreu um erro</p>
            <p className="text-sm text-red-500">{error}</p>
          </div>
        )}
        {prompt && (
          <div className="space-y-6 flex-grow flex flex-col">
            <h2 className="text-xl font-bold text-gray-900">{titleText}</h2>
            <div className="text-gray-600 whitespace-pre-wrap leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-200 flex-grow">
              {prompt}
            </div>
            <div className="space-y-3">
              <button
                onClick={handleCopy}
                className={`w-full flex items-center justify-center gap-3 px-6 py-3 font-semibold rounded-2xl shadow-lg transition-all transform hover:scale-105 focus:outline-none focus:ring-4 ${
                  hasCopied
                    ? 'bg-green-600 text-white focus:ring-green-300'
                    : 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-300'
                }`}
              >
                {hasCopied ? <CheckIcon className="w-5 h-5" /> : <CopyIcon className="w-5 h-5" />}
                <span>{copyButtonText}</span>
              </button>
              <button
                onClick={onReset}
                className="w-full flex items-center justify-center gap-3 px-6 py-3 font-semibold rounded-2xl shadow-md transition-all transform hover:scale-105 focus:outline-none focus:ring-4 bg-white text-gray-700 hover:bg-gray-100 focus:ring-gray-300 border border-gray-200"
              >
                  <UploadIcon className="w-5 h-5" />
                  <span>{newUploadButtonText}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultView;