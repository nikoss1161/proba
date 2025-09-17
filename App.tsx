import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { FeetSelector } from './components/FeetSelector';
import { ResultDisplay } from './components/ResultDisplay';
import { FEET_OPTIONS, PANTS_OPTIONS, SKIN_COLOR_OPTIONS, POSE_OPTIONS } from './constants';
import { generateTryOnImage } from './services/geminiService';
import type { FeetOption, PantsOption, SkinColorOption, PoseOption } from './types';

function App() {
  // State for user selections
  const [shoeImage, setShoeImage] = useState<{ base64: string; mimeType: string } | null>(null);
  const [selectedFeet, setSelectedFeet] = useState<FeetOption>(FEET_OPTIONS[0]);
  const [selectedPants, setSelectedPants] = useState<PantsOption>(PANTS_OPTIONS[0]);
  const [selectedSkinColor, setSelectedSkinColor] = useState<SkinColorOption>(SKIN_COLOR_OPTIONS[0]);
  const [selectedPose, setSelectedPose] = useState<PoseOption>(POSE_OPTIONS[0]);
  const [hasTattoo, setHasTattoo] = useState(false);
  const [backgroundColor, setBackgroundColor] = useState('#f0f0f0');

  // State for API interaction
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  
  // Effect to load image from URL for OpenCart integration
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const imageUrl = urlParams.get('imageUrl');
    if (imageUrl) {
      setLoading(true);
      setError("Loading product image...");
      // Using a CORS proxy for cross-origin images.
      // In a real scenario, ensure your OpenCart server allows image fetching from the app's domain.
      fetch(`https://cors-anywhere.herokuapp.com/${imageUrl}`)
        .then(response => {
          if (!response.ok) throw new Error('Network response was not ok');
          return response.blob();
        })
        .then(blob => {
          const reader = new FileReader();
          reader.onloadend = () => {
            const base64String = reader.result as string;
            const base64Data = base64String.split(',')[1];
            handleImageUpload(base64Data, blob.type);
            setError(null);
          };
          reader.onerror = () => {
             setError("Failed to read image from URL.");
          };
          reader.readAsDataURL(blob);
        })
        .catch(err => {
          console.error("Failed to load image from URL:", err);
          setError("Could not load image from URL. Check for CORS issues or if the image is valid.");
        }).finally(() => {
            setLoading(false);
        });
    }
  }, []);

  const handleImageUpload = useCallback((base64: string, mimeType: string) => {
    setShoeImage({ base64, mimeType });
    setGeneratedImage(null);
    setError(null);
  }, []);
  
  const handleGenerateClick = async () => {
    if (!shoeImage) {
      setError("Please upload a shoe image first.");
      return;
    }

    setLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const resultImage = await generateTryOnImage(
        shoeImage.base64,
        shoeImage.mimeType,
        selectedFeet.description,
        selectedPants.description,
        selectedPose.description,
        hasTattoo,
        selectedSkinColor.description,
        backgroundColor
      );
      setGeneratedImage(resultImage);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred during image generation.");
      }
    } finally {
      setLoading(false);
    }
  };
  
  const handleRetry = () => {
      setGeneratedImage(null);
      setError(null);
  };

  const handleSetAsMain = () => {
      if (generatedImage) {
          // Send a message to the parent window (OpenCart)
          window.parent.postMessage({
              type: 'setAiImageAsMain',
              imageData: generatedImage
          }, '*'); // In production, you should specify the OpenCart domain for security
      }
  };
  
  const isGenerateDisabled = !shoeImage || loading;

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column: Controls */}
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-3">1. Upload Your Shoe</h2>
            <ImageUploader onImageUpload={handleImageUpload} />

            <h2 className="text-xl font-semibold text-gray-800 mt-8 mb-4 border-b pb-3">2. Customize Your Model</h2>
            
            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Foot Type</label>
                    <FeetSelector options={FEET_OPTIONS} selected={selectedFeet} onSelect={setSelectedFeet} />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Attire</label>
                    <FeetSelector options={PANTS_OPTIONS} selected={selectedPants} onSelect={setSelectedPants} gridCols="grid-cols-2" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Skin Tone</label>
                    <FeetSelector options={SKIN_COLOR_OPTIONS} selected={selectedSkinColor} onSelect={setSelectedSkinColor} gridCols="grid-cols-4" />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Pose</label>
                    <FeetSelector options={POSE_OPTIONS} selected={selectedPose} onSelect={setSelectedPose} gridCols="grid-cols-2" />
                </div>

                <div className="flex items-center justify-between">
                    <label className="block text-sm font-medium text-gray-700">Add Ankle Tattoo?</label>
                    <label htmlFor="tattoo-toggle" className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" id="tattoo-toggle" className="sr-only peer" checked={hasTattoo} onChange={() => setHasTattoo(!hasTattoo)} />
                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-indigo-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                </div>

                <div className="flex items-center justify-between">
                    <label htmlFor="bg-color" className="block text-sm font-medium text-gray-700">Background Color</label>
                    <input type="color" id="bg-color" value={backgroundColor} onChange={(e) => setBackgroundColor(e.target.value)} className="w-10 h-10 rounded-full border-none cursor-pointer" />
                </div>
            </div>

            <button
                onClick={handleGenerateClick}
                disabled={isGenerateDisabled}
                className={`w-full mt-10 py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-bold text-white transition-colors duration-200 ${isGenerateDisabled ? 'bg-indigo-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'}`}
            >
              {loading ? 'Generating...' : 'Generate Try-On'}
            </button>
          </div>

          {/* Right Column: Result */}
          <div className="flex items-center justify-center bg-white p-6 md:p-8 rounded-xl shadow-lg">
            <ResultDisplay 
              imageSrc={generatedImage} 
              loading={loading} 
              error={error} 
              onRetry={handleRetry}
              onSetAsMain={handleSetAsMain}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;