import React from 'react';
import { Language } from '../types';
import { CameraIcon, CardIcon, PaletteIcon, SparklesIcon, UploadIcon } from './Icons';

interface LandingPageProps {
  onFileSelect: (lang: Language) => void;
}

interface DemoCardProps {
  gradient: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const DemoCard: React.FC<DemoCardProps> = ({ gradient, icon, title, description }) => (
  <div className={`rounded-3xl p-6 shadow-lg text-white flex flex-col h-full ${gradient}`}>
    <div className="bg-white/20 rounded-full w-12 h-12 flex items-center justify-center mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="opacity-80 text-sm flex-grow">{description}</p>
  </div>
);

const LandingPage: React.FC<LandingPageProps> = ({ onFileSelect }) => {
  return (
    <div className="animate-fade-in space-y-12">
      <header className="text-center space-y-4">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tighter text-gray-900">
          Cria PromptLab
        </h1>
        <h2 className="text-xl sm:text-2xl font-medium text-gray-600">
          Transforme Imagens em Prompts Perfeitos
        </h2>
        <p className="max-w-2xl mx-auto text-gray-500">
          Um agente projetado para analisar qualquer imagem e gerar um prompt extremamente detalhado e preciso — ideal para recriação, variações, direção artística e workflows profissionais de IA.
        </p>
      </header>

      <main>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
           <DemoCard
              gradient="bg-gradient-to-br from-blue-500 to-purple-600"
              icon={<CameraIcon className="w-6 h-6 text-white" />}
              title="Análise Profissional"
              description="Análise de composição, iluminação e estilo fotográfico com precisão profissional."
          />
           <DemoCard
              gradient="bg-gradient-to-br from-purple-400 to-pink-500"
              icon={<PaletteIcon className="w-6 h-6 text-white" />}
              title="Paleta e Atmosfera"
              description="Extração detalhada da paleta de cores e da atmosfera visual da sua imagem."
          />
           <div className="md:col-span-1 p-6 bg-white rounded-3xl shadow-xl border border-gray-100 flex flex-col h-full">
              <div className="bg-gray-100 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <SparklesIcon className="w-6 h-6 text-gray-600" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">Prompt Pronto para IA</h3>
              <p className="text-gray-500 text-sm flex-grow">Geração de prompts limpos e diretos, prontos para qualquer IA de imagem, com um visual super clean.</p>
           </div>
        </div>
      </main>

      <footer className="flex items-center justify-center">
        <button
          onClick={() => onFileSelect('en')}
          className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-blue-600 text-white font-semibold rounded-2xl shadow-lg hover:bg-blue-700 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
        >
          <UploadIcon className="w-6 h-6" />
          <span>Enviar imagem de referência</span>
        </button>
      </footer>
    </div>
  );
};

export default LandingPage;