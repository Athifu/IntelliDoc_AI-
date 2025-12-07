import React, { useState } from 'react';
import { Headphones, Play, Pause, Download, Wand2 } from 'lucide-react';
import { mockAudioGeneration } from '../../lib/ai-service';

export function Studio() {
    const [isGenerating, setIsGenerating] = useState(false);
    const [audioReady, setAudioReady] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);

    const handleGenerate = async () => {
        setIsGenerating(true);
        await mockAudioGeneration();
        setIsGenerating(false);
        setAudioReady(true);
    };

    return (
        <div className="h-full flex flex-col gap-6 p-6 overflow-y-auto">
            <div className="bg-gradient-to-br from-forest-800/50 to-forest-900/50 p-8 rounded-2xl border border-forest-700/30 text-center space-y-6">
                <div className="w-16 h-16 bg-forest-700/50 rounded-full flex items-center justify-center mx-auto shadow-xl shadow-forest-900/20">
                    <Headphones className="text-forest-300" size={32} />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-forest-100 mb-2">Audio Overview</h2>
                    <p className="text-forest-400 max-w-md mx-auto">
                        Generate a podcast-style conversation between two AI hosts discussing your documents.
                    </p>
                </div>

                {!audioReady ? (
                    <button
                        onClick={handleGenerate}
                        disabled={isGenerating}
                        className="bg-gradient-to-r from-forest-500 to-forest-600 hover:from-forest-400 hover:to-forest-500 text-white px-8 py-3 rounded-xl font-medium shadow-lg shadow-forest-900/30 transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2 mx-auto"
                    >
                        {isGenerating ? (
                            <>
                                <Wand2 className="animate-spin" size={20} />
                                Generating Script & Audio...
                            </>
                        ) : (
                            <>
                                <Wand2 size={20} />
                                Generate Audio Overview
                            </>
                        )}
                    </button>
                ) : (
                    <div className="bg-forest-950/50 p-4 rounded-xl border border-forest-800/50 max-w-md mx-auto">
                        <div className="flex items-center gap-4 mb-2">
                            <button
                                onClick={() => setIsPlaying(!isPlaying)}
                                className="w-10 h-10 rounded-full bg-forest-500 text-white flex items-center justify-center hover:bg-forest-400 transition-colors"
                            >
                                {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-1" />}
                            </button>
                            <div className="flex-1">
                                <div className="h-1 bg-forest-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-forest-400 w-1/3 animate-pulse" />
                                </div>
                                <div className="flex justify-between text-xs text-forest-500 mt-1">
                                    <span>01:12</span>
                                    <span>05:30</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-between items-center pt-2 border-t border-forest-800/30">
                            <span className="text-xs text-forest-400">Generative Podcast.mp3</span>
                            <button className="text-forest-400 hover:text-white transition-colors">
                                <Download size={16} />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-forest-800/30 p-4 rounded-xl border border-forest-700/30">
                    <h3 className="font-semibold text-forest-200 mb-2">Flashcards</h3>
                    <p className="text-sm text-forest-500 mb-4">Generate study flashcards from your selected sources.</p>
                    <button className="text-xs bg-forest-700/50 hover:bg-forest-700 px-3 py-1.5 rounded-lg text-forest-300 transition-colors">Create Deck</button>
                </div>
                <div className="bg-forest-800/30 p-4 rounded-xl border border-forest-700/30">
                    <h3 className="font-semibold text-forest-200 mb-2">Quizzes</h3>
                    <p className="text-sm text-forest-500 mb-4">Test your knowledge with AI-generated multiple choice questions.</p>
                    <button className="text-xs bg-forest-700/50 hover:bg-forest-700 px-3 py-1.5 rounded-lg text-forest-300 transition-colors">Start Quiz</button>
                </div>
            </div>
        </div>
    );
}
