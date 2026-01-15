
import React, { useState, useEffect } from 'react';
import { getGeminiCommentary } from '../services/geminiService';

interface GameOverModalProps {
  score: number;
  highScore: number;
  onRestart: () => void;
}

const GameOverModal: React.FC<GameOverModalProps> = ({ score, highScore, onRestart }) => {
  const [commentary, setCommentary] = useState<string>("Analyzing your flight patterns...");
  const [loading, setLoading] = useState(true);
  const isNewHighScore = score === highScore && score > 0;

  useEffect(() => {
    const fetchCommentary = async () => {
      setLoading(true);
      const text = await getGeminiCommentary(score);
      setCommentary(text);
      setLoading(false);
    };
    fetchCommentary();
  }, [score]);

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-6">
      <div className="bg-[#f0e68c] border-b-8 border-r-8 border-[#a0522d] border-t-4 border-l-4 rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl relative overflow-hidden">
        {isNewHighScore && (
           <div className="absolute top-0 right-0 bg-red-500 text-white text-[10px] px-4 py-1 rotate-45 translate-x-4 translate-y-2 font-bold uppercase">
             New Best!
           </div>
        )}

        <h2 className="text-3xl text-[#c0392b] mb-6 uppercase font-black italic tracking-tighter drop-shadow-sm">Game Over</h2>
        
        <div className="flex justify-around mb-8 bg-black/5 p-6 rounded-xl border-2 border-black/10">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase text-gray-500 font-bold mb-1">Score</span>
            <span className="text-3xl font-black text-black">{score}</span>
          </div>
          <div className="w-[2px] bg-black/10 mx-2"></div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase text-gray-500 font-bold mb-1">Best</span>
            <span className="text-3xl font-black text-black">{highScore}</span>
          </div>
        </div>

        <div className="mb-8 min-h-[60px] flex items-center justify-center">
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#c0392b] rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-[#c0392b] rounded-full animate-bounce [animation-delay:-.3s]"></div>
              <div className="w-2 h-2 bg-[#c0392b] rounded-full animate-bounce [animation-delay:-.5s]"></div>
            </div>
          ) : (
            <p className="italic text-sm text-[#333] leading-relaxed font-medium bg-white/40 p-3 rounded-lg border border-black/5">
              "{commentary}"
            </p>
          )}
        </div>

        <button 
          onClick={(e) => {
            e.stopPropagation();
            onRestart();
          }}
          className="w-full bg-[#e67e22] hover:bg-[#d35400] text-white py-5 rounded-xl border-b-8 border-[#a0522d] active:border-b-0 active:translate-y-2 transition-all uppercase text-lg font-black shadow-lg"
        >
          Try Again
        </button>
      </div>
    </div>
  );
};

export default GameOverModal;
