"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

type PlayerType = "musicPlayer" | "headerAudio" | null;

interface AudioContextType {
  activePlayer: PlayerType;
  setActivePlayer: (player: PlayerType) => void;
  stopAllPlayers: () => void;
}

// Criando um valor padrão para o contexto para evitar o erro
const defaultContextValue: AudioContextType = {
  activePlayer: null,
  setActivePlayer: () => {},
  stopAllPlayers: () => {}
};

const AudioContext = createContext<AudioContextType>(defaultContextValue);

// Usando um evento personalizado para comunicação entre componentes
// Isso ajuda quando os componentes estão em ilhas diferentes no Astro
const AUDIO_STOP_EVENT = 'audio-player-stop';
const AUDIO_PLAY_EVENT = 'audio-player-play';

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activePlayer, setActivePlayer] = useState<PlayerType>(null);

  useEffect(() => {
    // Criando manipuladores de eventos para comunicação entre componentes
    const handlePlay = (event: CustomEvent) => {
      const player = event.detail.player as PlayerType;
      if (player !== activePlayer) {
        // Parando o player ativo atual
        window.dispatchEvent(new CustomEvent(AUDIO_STOP_EVENT));
        setActivePlayer(player);
      }
    };

    // Registrando os eventos
    window.addEventListener(AUDIO_PLAY_EVENT, handlePlay as EventListener);

    return () => {
      window.removeEventListener(AUDIO_PLAY_EVENT, handlePlay as EventListener);
    };
  }, [activePlayer]);

  const handleSetActivePlayer = (player: PlayerType) => {
    // Disparando um evento em vez de atualizar diretamente o estado
    window.dispatchEvent(
      new CustomEvent(AUDIO_PLAY_EVENT, { 
        detail: { player } 
      })
    );
  };

  const stopAllPlayers = () => {
    window.dispatchEvent(new CustomEvent(AUDIO_STOP_EVENT));
    setActivePlayer(null);
  };

  return (
    <AudioContext.Provider
      value={{
        activePlayer,
        setActivePlayer: handleSetActivePlayer,
        stopAllPlayers
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  return context;
};

// Hooks para uso direto em componentes sem necessidade do provider
// Isso é útil para componentes que estão em diferentes ilhas Astro
// export const useHeaderAudio = (audioSrc: string) => {
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [progress, setProgress] = useState(0);
//   const audioRef = React.useRef<HTMLAudioElement | null>(null);

//   useEffect(() => {
//     // Inicialização
//     audioRef.current = new Audio(audioSrc);
    
//     const handleStop = () => {
//       if (audioRef.current && !audioRef.current.paused) {
//         audioRef.current.pause();
//         setIsPlaying(false);
//       }
//     };

//     const handlePlay = (event: CustomEvent) => {
//       if (event.detail.player !== 'headerAudio' && isPlaying) {
//         handleStop();
//       }
//     };

//     window.addEventListener(AUDIO_STOP_EVENT, handleStop);
//     window.addEventListener(AUDIO_PLAY_EVENT, handlePlay as EventListener);
    
//     return () => {
//       if (audioRef.current) {
//         audioRef.current.pause();
//         audioRef.current = null;
//       }
//       window.removeEventListener(AUDIO_STOP_EVENT, handleStop);
//       window.removeEventListener(AUDIO_PLAY_EVENT, handlePlay as EventListener);
//     };
//   }, [audioSrc, isPlaying]);

//   const playAudio = () => {
//     if (!audioRef.current) return;
    
//     // Notificar outros componentes
//     window.dispatchEvent(
//       new CustomEvent(AUDIO_PLAY_EVENT, { 
//         detail: { player: 'headerAudio' } 
//       })
//     );
    
//     audioRef.current.play();
//     setIsPlaying(true);
//   };

//   const pauseAudio = () => {
//     if (!audioRef.current) return;
//     audioRef.current.pause();
//     setIsPlaying(false);
//   };

//   // Atualizar progresso
//   useEffect(() => {
//     if (isPlaying && audioRef.current) {
//       const intervalId = setInterval(() => {
//         if (audioRef.current && audioRef.current.duration) {
//           setProgress(
//             (audioRef.current.currentTime / audioRef.current.duration) * 100
//           );
//         }
//       }, 10);

//       const handleEnded = () => {
//         setIsPlaying(false);
//         setProgress(0);
//       };

//       audioRef.current.addEventListener('ended', handleEnded);

//       return () => {
//         clearInterval(intervalId);
//         audioRef.current?.removeEventListener('ended', handleEnded);
//       };
//     }
//   }, [isPlaying]);

//   return {
//     isPlaying,
//     progress,
//     playAudio,
//     pauseAudio,
//     togglePlayPause: () => isPlaying ? pauseAudio() : playAudio(),
//     seekTo: (percent: number) => {
//       if (audioRef.current) {
//         audioRef.current.currentTime = (percent / 100) * audioRef.current.duration;
//         setProgress(percent);
//       }
//     }
//   };
// };

export const useHeaderAudio = (audioSrc: string) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const audioRef = React.useRef<HTMLAudioElement | null>(null);
  
    useEffect(() => {
      // Inicialização: cria a instância do áudio apenas quando audioSrc muda
      audioRef.current = new Audio(audioSrc);
      
      const handleStop = () => {
        if (audioRef.current && !audioRef.current.paused) {
          audioRef.current.pause();
          setIsPlaying(false);
        }
      };
  
      const handlePlay = (event: CustomEvent) => {
        if (event.detail.player !== 'headerAudio' && isPlaying) {
          handleStop();
        }
      };
  
      window.addEventListener(AUDIO_STOP_EVENT, handleStop);
      window.addEventListener(AUDIO_PLAY_EVENT, handlePlay as EventListener);
      
      return () => {
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current = null;
        }
        window.removeEventListener(AUDIO_STOP_EVENT, handleStop);
        window.removeEventListener(AUDIO_PLAY_EVENT, handlePlay as EventListener);
      };
    }, [audioSrc]); // Removido isPlaying daqui
  
    const playAudio = () => {
      if (!audioRef.current) return;
      
      // Notifica outros players
      window.dispatchEvent(
        new CustomEvent(AUDIO_PLAY_EVENT, { 
          detail: { player: 'headerAudio' } 
        })
      );
      
      audioRef.current.play();
      setIsPlaying(true);
    };
  
    const pauseAudio = () => {
      if (!audioRef.current) return;
      audioRef.current.pause();
      setIsPlaying(false);
    };
  
    // Atualizar progresso enquanto o áudio toca
    useEffect(() => {
      if (isPlaying && audioRef.current) {
        const intervalId = setInterval(() => {
          if (audioRef.current && audioRef.current.duration) {
            setProgress(
              (audioRef.current.currentTime / audioRef.current.duration) * 100
            );
          }
        }, 10);
  
        const handleEnded = () => {
          setIsPlaying(false);
          setProgress(0);
        };
  
        audioRef.current.addEventListener('ended', handleEnded);
  
        return () => {
          clearInterval(intervalId);
          audioRef.current?.removeEventListener('ended', handleEnded);
        };
      }
    }, [isPlaying]);
  
    return {
      isPlaying,
      progress,
      playAudio,
      pauseAudio,
      togglePlayPause: () => (isPlaying ? pauseAudio() : playAudio()),
      seekTo: (percent: number) => {
        if (audioRef.current) {
          audioRef.current.currentTime = (percent / 100) * audioRef.current.duration;
          setProgress(percent);
        }
      }
    };
  };

export const useMusicPlayer = () => {
  // Implementação similar ao useHeaderAudio, mas para o MusicPlayer
  // Esta é uma versão simplificada
  const notifyPlay = () => {
    window.dispatchEvent(
      new CustomEvent(AUDIO_PLAY_EVENT, { 
        detail: { player: 'musicPlayer' } 
      })
    );
  };

  const handleStop = (callback: () => void) => {
    const stopHandler = () => {
      callback();
    };
    
    useEffect(() => {
      window.addEventListener(AUDIO_STOP_EVENT, stopHandler);
      return () => {
        window.removeEventListener(AUDIO_STOP_EVENT, stopHandler);
      };
    }, []);
  };

  return {
    notifyPlay,
    handleStop
  };
};