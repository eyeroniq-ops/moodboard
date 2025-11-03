import React from 'react';
import { MagicIcon } from './icons/MagicIcon';

interface PromptControlsProps {
    prompt: string;
    setPrompt: (prompt: string) => void;
    onGenerate: () => void;
    isLoading: boolean;
    isDisabled: boolean;
}

const PromptControls: React.FC<PromptControlsProps> = ({ prompt, setPrompt, onGenerate, isLoading, isDisabled }) => {
    return (
        <div>
            <h2 className="text-2xl font-bold text-indigo-400 mb-4">2. Describe Your Edit</h2>
            <div className="relative">
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder='e.g., "Add a retro filter" or "Make the sky look like a galaxy"'
                    rows={3}
                    disabled={isDisabled}
                    className="w-full bg-gray-900 border-2 border-gray-700 rounded-lg p-3 pr-12 text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                />
            </div>
            <button
                onClick={onGenerate}
                disabled={isLoading || isDisabled}
                className="mt-4 w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
            >
                {isLoading ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Generating...
                    </>
                ) : (
                    <>
                        <MagicIcon className="h-5 w-5 mr-2" />
                        Generate
                    </>
                )}
            </button>
        </div>
    );
}

export default PromptControls;
