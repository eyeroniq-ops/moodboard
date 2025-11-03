import React, { useState, useCallback } from 'react';
import { generateMoodboardStrategy, generateMoodboardImage, CategorizedImages } from './services/geminiService';
import { fileToBase64 } from './utils/fileUtils';
import Header from './components/Header';
import Footer from './components/Footer';
import ReferenceUploader from './components/ReferenceUploader';
import MoodboardDisplay from './components/MoodboardDisplay';
import { MagicIcon } from './components/icons/MagicIcon';

const industries = [
  'Moda y Ropa',
  'Alimentos y Bebidas',
  'Tecnología y Software',
  'Salud y Bienestar',
  'Decoración del Hogar y Diseño de Interiores',
  'Viajes y Hostelería',
  'Belleza y Cosméticos',
  'E-commerce',
  'Bienes Raíces',
  'Educación y E-learning',
  'Finanzas y Fintech',
  'ONG y Caridad',
  'Juegos y Entretenimiento',
  'Automotriz y Transporte',
  'Industrial y Manufactura',
  'Fitness y Deportes',
  'Cuidado de Mascotas',
  'Arte y Artesanías'
];
const audiences = [
  'Gen Z (12-27)',
  'Millennials (28-43)',
  'Gen X (44-59)',
  'Baby Boomers (60+)',
  'Profesionales / B2B',
  'Padres',
  'Estudiantes',
  'Personas de Altos Ingresos',
  'Consumidores Eco-conscientes',
  'Entusiastas de la Tecnología',
  'Dueños de Pequeñas Empresas',
  'Aficionados al Fitness y la Salud',
  'Profesionales Creativos',
  'Artesanos DIY'
];

const App: React.FC = () => {
  const [logoFiles, setLogoFiles] = useState<File[]>([]);
  const [colorFiles, setColorFiles] = useState<File[]>([]);
  const [styleFiles, setStyleFiles] = useState<File[]>([]);
  
  const [industry, setIndustry] = useState<string>(industries[0]);
  const [targetAudience, setTargetAudience] = useState<string>(audiences[0]);
  const [brandInfo, setBrandInfo] = useState<string>('');
  
  const [moodboardImageUrl, setMoodboardImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleGenerateClick = useCallback(async () => {
    if (logoFiles.length === 0 && colorFiles.length === 0 && styleFiles.length === 0) {
      setError('Por favor, sube al menos una referencia, logo o imagen de color.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setMoodboardImageUrl(null);

    try {
      setLoadingMessage('Analizando la marca y generando la estrategia...');
      
      const logoPayloads = await Promise.all(logoFiles.map(fileToBase64));
      const colorPayloads = await Promise.all(colorFiles.map(fileToBase64));
      const stylePayloads = await Promise.all(styleFiles.map(fileToBase64));

      const categorizedImages: CategorizedImages = {
        logos: logoPayloads,
        colors: colorPayloads,
        styles: stylePayloads
      };

      const strategy = await generateMoodboardStrategy(categorizedImages, industry, targetAudience, brandInfo);
      
      setLoadingMessage('Creando tu moodboard visual...');
      const imageUrl = await generateMoodboardImage(categorizedImages, strategy, industry, targetAudience);

      setMoodboardImageUrl(imageUrl);

    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'Ocurrió un error inesperado. Por favor, inténtalo de nuevo.');
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  }, [logoFiles, colorFiles, styleFiles, industry, targetAudience, brandInfo]);
  
  const handleStartOver = () => {
    setLogoFiles([]);
    setColorFiles([]);
    setStyleFiles([]);
    setIndustry(industries[0]);
    setTargetAudience(audiences[0]);
    setBrandInfo('');
    setMoodboardImageUrl(null);
    setError(null);
    setIsLoading(false);
  };

  const isFormDisabled = isLoading;
  const isGenerateDisabled = isLoading || (logoFiles.length === 0 && colorFiles.length === 0 && styleFiles.length === 0);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
          {/* Left Column: Controls */}
          <div className="bg-gray-800 bg-opacity-50 rounded-2xl shadow-2xl p-6 md:p-8 border border-gray-700 flex flex-col gap-6">
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-fuchsia-400 mb-4">1. Sube tus Logos <span className="text-sm font-normal text-gray-400">(Opcional)</span></h2>
                <ReferenceUploader files={logoFiles} onFilesChange={setLogoFiles} disabled={isFormDisabled} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-fuchsia-400 mb-4">2. Sube los Colores de tu Marca <span className="text-sm font-normal text-gray-400">(Opcional)</span></h2>
                <ReferenceUploader files={colorFiles} onFilesChange={setColorFiles} disabled={isFormDisabled} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-fuchsia-400 mb-4">3. Sube Referencias de Estilo</h2>
                <ReferenceUploader files={styleFiles} onFilesChange={setStyleFiles} disabled={isFormDisabled} />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-fuchsia-400 mb-4 mt-2">4. Define tu Marca</h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="industry" className="block text-sm font-medium text-gray-300 mb-1">Industria</label>
                  <select id="industry" value={industry} onChange={e => setIndustry(e.target.value)} disabled={isFormDisabled} className="w-full bg-gray-900 border-2 border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 disabled:opacity-50">
                    {industries.map(i => <option key={i}>{i}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="audience" className="block text-sm font-medium text-gray-300 mb-1">Público Objetivo</label>
                  <select id="audience" value={targetAudience} onChange={e => setTargetAudience(e.target.value)} disabled={isFormDisabled} className="w-full bg-gray-900 border-2 border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 disabled:opacity-50">
                    {audiences.map(a => <option key={a}>{a}</option>)}
                  </select>
                </div>
                <div>
                   <label htmlFor="brandInfo" className="block text-sm font-medium text-gray-300 mb-1">Información Adicional (Opcional)</label>
                   <textarea
                    id="brandInfo"
                    value={brandInfo}
                    onChange={(e) => setBrandInfo(e.target.value)}
                    placeholder='Ej: "Somos una marca sostenible que valora la autenticidad." o "Nuestro producto principal es el café artesanal."'
                    rows={3}
                    disabled={isFormDisabled}
                    className="w-full bg-gray-900 border-2 border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 disabled:opacity-50"
                />
                </div>
              </div>
            </div>
             <div className="mt-auto pt-6">
                <button
                    onClick={handleGenerateClick}
                    disabled={isGenerateDisabled}
                    className="w-full bg-gradient-to-r from-fuchsia-500 to-pink-600 hover:from-fuchsia-600 hover:to-pink-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Generando...
                        </>
                    ) : (
                        <>
                            <MagicIcon className="h-5 w-5 mr-2" />
                            Generar Moodboard
                        </>
                    )}
                </button>
            </div>
          </div>

          {/* Right Column: Moodboard */}
          <div className="bg-gray-800 bg-opacity-50 rounded-2xl shadow-2xl border border-gray-700 min-h-[80vh] flex flex-col">
            <div className="p-6 md:p-8 flex-grow overflow-hidden">
                <MoodboardDisplay 
                    imageUrl={moodboardImageUrl}
                    isLoading={isLoading}
                    loadingMessage={loadingMessage}
                    error={error}
                    onStartOver={handleStartOver}
                    onRegenerate={handleGenerateClick}
                />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;