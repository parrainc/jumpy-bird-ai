
import React, { useState, useEffect } from 'react';
import Bird from './components/Bird';
import Pipe from './components/Pipe';
import GameOverModal from './components/GameOverModal';
import { useGameLogic } from './hooks/useGameLogic';
import { GameState, GameDimensions } from './types';
import { COLORS } from './constants';

const App: React.FC = () => {
  const [dimensions, setDimensions] = useState<GameDimensions>({
    width: window.innerWidth,
    height: window.innerHeight
  });
  const [isFlashing, setIsFlashing] = useState(false);

  const {
    gameState,
    birdY,
    birdVelocity,
    pipes,
    score,
    highScore,
    jump,
    resetGame
  } = useGameLogic(dimensions);

  // Trigger flash effect on game over
  useEffect(() => {
    if (gameState === GameState.GAME_OVER) {
      setIsFlashing(true);
      const timer = setTimeout(() => setIsFlashing(false), 150);
      return () => clearTimeout(timer);
    }
  }, [gameState]);

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        jump();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [jump]);

  return (
    <div 
      className="relative w-screen h-screen overflow-hidden select-none cursor-pointer touch-none"
      style={{ backgroundColor: COLORS.sky }}
      onMouseDown={(e) => {
        if (e.button === 0) jump();
      }}
      onTouchStart={(e) => {
        e.preventDefault();
        jump();
      }}
    >
      {/* Background Decor */}
      <div className="absolute top-1/4 left-10 w-24 h-8 bg-white/40 rounded-full blur-xl animate-[float_10s_ease-in-out_infinite]"></div>
      <div className="absolute top-1/3 right-10 w-32 h-10 bg-white/30 rounded-full blur-2xl animate-[float_15s_ease-in-out_infinite_reverse]"></div>

      {/* Pipes */}
      {pipes.map(pipe => (
        <Pipe key={pipe.id} data={pipe} screenHeight={dimensions.height} />
      ))}

      {/* Bird */}
      <Bird y={birdY} velocity={birdVelocity} />

      {/* Ground */}
      <div 
        className="absolute bottom-0 w-full h-12 z-30 border-t-4 border-[#558022]"
        style={{ backgroundColor: COLORS.ground }}
      >
        <div className="flex h-full w-[200%] animate-[moveGround_0.8s_linear_infinite]">
            {[...Array(60)].map((_, i) => (
               <div key={i} className="w-8 h-full border-r border-black/5 skew-x-[-45deg] bg-[#807a3e]/10"></div>
            ))}
        </div>
      </div>

      {/* Score UI */}
      {gameState !== GameState.START && (
        <div className="absolute top-12 left-0 w-full flex flex-col items-center pointer-events-none z-40">
          <span className={`text-5xl text-white font-black drop-shadow-[0_4px_0px_rgba(0,0,0,0.4)] transition-transform duration-100 ${score > 0 ? 'scale-110' : ''}`} key={score}>
            {score}
          </span>
          {gameState === GameState.PLAYING && (
            <span className="text-[10px] text-white/70 uppercase mt-2 tracking-widest">
              Best: {highScore}
            </span>
          )}
        </div>
      )}

      {/* Start UI */}
      {gameState === GameState.START && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 z-40 pointer-events-none">
          <div className="mb-4 p-4 bg-white/20 rounded-2xl backdrop-blur-sm border-2 border-white/30">
            <h1 className="text-4xl text-white mb-2 drop-shadow-lg font-black tracking-tighter">GEMINI BIRD</h1>
            <p className="text-white/80 text-[10px] uppercase tracking-[0.2em]">The smarter flapper</p>
          </div>
          
          <div className="flex flex-col items-center gap-4 mt-8">
             <div className="animate-bounce">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="white" className="drop-shadow-md">
                   <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14h-2v-4H8l4-4 4 4h-3v4z"/>
                </svg>
             </div>
             <p className="text-white text-xs uppercase animate-pulse font-bold bg-black/20 px-4 py-2 rounded-full">Tap to Flap</p>
          </div>
        </div>
      )}

      {/* Death Flash */}
      {isFlashing && (
        <div className="absolute inset-0 bg-white z-[60] pointer-events-none"></div>
      )}

      {/* Game Over UI */}
      {gameState === GameState.GAME_OVER && (
        <GameOverModal 
          score={score} 
          highScore={highScore} 
          onRestart={resetGame} 
        />
      )}

      <style>{`
        @keyframes moveGround {
          from { transform: translateX(0); }
          to { transform: translateX(-32px); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
};

export default App;
