
import React, { useState, useCallback, useRef } from 'react';
import { Language } from './types';
import LandingPage from './components/LandingPage';
import ResultView from './components/ResultView';
import { generatePromptFromImage } from './services/geminiService';
import { fileToGenerativePart } from './utils/fileUtils';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('pt');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [generatedPrompt, setGeneratedPrompt] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (lang: Language) => {
    setLanguage(lang);
    fileInputRef.current?.click();
  };

  const handleImageUpload = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    setImageFile(file);
    setImageUrl(URL.createObjectURL(file));
    setGeneratedPrompt(null);
    setError(null);

    try {
      const imagePart = await fileToGenerativePart(file);
      const prompt = await generatePromptFromImage(imagePart, language);
      setGeneratedPrompt(prompt);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
      // Reset file input value to allow re-uploading the same file
      if(fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }, [language]);

  const handleReset = useCallback(() => {
    setImageFile(null);
    setImageUrl(null);
    setGeneratedPrompt(null);
    setIsLoading(false);
    setError(null);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        {!imageFile ? (
          <LandingPage onFileSelect={handleFileSelect} />
        ) : (
          <ResultView
            imageUrl={imageUrl}
            isLoading={isLoading}
            prompt={generatedPrompt}
            error={error}
            onReset={handleReset}
            language={language}
          />
        )}
      </div>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleImageUpload}
        className="hidden"
        accept="image/*"
      />
    </div>
  );
};

export default App;
