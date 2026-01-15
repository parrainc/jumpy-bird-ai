
import { useState, useEffect, useCallback, useRef } from 'react';
import { GameState, PipeData, GameDimensions } from '../types';
import { 
  GRAVITY, 
  JUMP_STRENGTH, 
  PIPE_SPEED, 
  PIPE_SPAWN_RATE, 
  PIPE_WIDTH, 
  PIPE_GAP, 
  BIRD_SIZE, 
  BIRD_X_POSITION 
} from '../constants';

const TERMINAL_VELOCITY = 4.5; // Lowered to prevent "fast-fall" feeling

export const useGameLogic = (dimensions: GameDimensions) => {
  const [gameState, setGameState] = useState<GameState>(GameState.START);
  const [birdY, setBirdY] = useState(dimensions.height / 2);
  const [birdVelocity, setBirdVelocity] = useState(0);
  const [pipes, setPipes] = useState<PipeData[]>([]);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('gemini-bird-highscore');
    return saved ? parseInt(saved, 10) : 0;
  });

  const requestRef = useRef<number>(0);
  const lastPipeTimeRef = useRef<number>(0);

  const resetGame = useCallback(() => {
    setBirdY(dimensions.height / 2);
    setBirdVelocity(0);
    setPipes([]);
    setScore(0);
    setGameState(GameState.PLAYING);
    lastPipeTimeRef.current = performance.now();
  }, [dimensions]);

  const jump = useCallback(() => {
    if (gameState === GameState.START) {
      resetGame();
    } else if (gameState === GameState.PLAYING) {
      setBirdVelocity(JUMP_STRENGTH);
    } else if (gameState === GameState.GAME_OVER) {
      resetGame();
    }
  }, [gameState, resetGame]);

  const update = useCallback((time: number) => {
    if (gameState !== GameState.PLAYING) return;

    // Bird Physics
    setBirdVelocity(v => Math.min(v + GRAVITY, TERMINAL_VELOCITY));
    setBirdY(y => {
      const nextY = y + birdVelocity;
      // Floor collision
      if (nextY > dimensions.height - BIRD_SIZE - 40) {
        setGameState(GameState.GAME_OVER);
        return dimensions.height - BIRD_SIZE - 40;
      }
      // Ceiling collision
      if (nextY < 0) return 0;
      return nextY;
    });

    // Pipe Management
    if (time - lastPipeTimeRef.current > PIPE_SPAWN_RATE) {
      const minHeight = 80;
      const maxHeight = dimensions.height - PIPE_GAP - minHeight - 60;
      const topHeight = Math.floor(Math.random() * (maxHeight - minHeight + 1)) + minHeight;
      
      setPipes(prev => [
        ...prev, 
        { id: Date.now(), x: dimensions.width, topHeight, passed: false }
      ]);
      lastPipeTimeRef.current = time;
    }

    setPipes(prev => {
      const nextPipes = prev
        .map(pipe => ({ ...pipe, x: pipe.x - PIPE_SPEED }))
        .filter(pipe => pipe.x + PIPE_WIDTH > 0);

      // Collision Detection
      for (const pipe of nextPipes) {
        // Tighter hitbox for better player experience
        const birdPadding = 8;
        const birdLeft = BIRD_X_POSITION + birdPadding;
        const birdRight = BIRD_X_POSITION + BIRD_SIZE - birdPadding;
        const birdTop = birdY + birdPadding;
        const birdBottom = birdY + BIRD_SIZE - birdPadding;

        const pipeLeft = pipe.x;
        const pipeRight = pipe.x + PIPE_WIDTH;

        if (birdRight > pipeLeft && birdLeft < pipeRight) {
          if (birdTop < pipe.topHeight || birdBottom > pipe.topHeight + PIPE_GAP) {
            setGameState(GameState.GAME_OVER);
          }
        }

        // Scoring
        if (!pipe.passed && pipeRight < birdLeft) {
          pipe.passed = true;
          setScore(s => s + 1);
        }
      }

      return nextPipes;
    });

    requestRef.current = requestAnimationFrame(update);
  }, [gameState, birdVelocity, dimensions, birdY]);

  useEffect(() => {
    if (gameState === GameState.PLAYING) {
      requestRef.current = requestAnimationFrame(update);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [gameState, update]);

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('gemini-bird-highscore', score.toString());
    }
  }, [score, highScore]);

  return {
    gameState,
    birdY,
    birdVelocity,
    pipes,
    score,
    highScore,
    jump,
    resetGame
  };
};
